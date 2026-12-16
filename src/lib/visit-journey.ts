/**
 * Which pages a visitor read before contacting us, and for how long.
 * Kept only in the visitor's own browser (localStorage, 90 days) and sent to the Hub
 * together with the lead, so the office knows what the person was looking at before calling back.
 */
const KEY = "ls_journey";
const EXPIRY_DAYS = 90;
const MAX_PAGES = 40;
const NEW_VISIT_GAP_MS = 30 * 60 * 1000; // 30 minutes away = a new visit

export interface JourneyPage {
  path: string;
  title: string;
  at: string; // ISO time the page was opened
  secs: number; // seconds the tab was visible on this page
}

interface Stored {
  id: string;
  visits: number;
  last_seen: number;
  pages: JourneyPage[];
  expires: number;
}

let current: { idx: number; visibleSince: number | null } | null = null;

function load(): Stored | null {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;
    const s: Stored = JSON.parse(raw);
    return s.expires > Date.now() ? s : null;
  } catch {
    return null;
  }
}

function save(s: Stored) {
  try {
    localStorage.setItem(KEY, JSON.stringify(s));
  } catch {
    // storage full or blocked: tracking just stops
  }
}

function newId() {
  try {
    return crypto.randomUUID();
  } catch {
    return Math.random().toString(36).slice(2) + Date.now().toString(36);
  }
}

function cleanTitle(t: string) {
  return (t || "").split("|")[0].split(" - LuminaSky")[0].trim().slice(0, 80);
}

/** Adds the time since the page became visible to the current page. */
export function flushTime() {
  if (!current || current.visibleSince == null) return;
  const s = load();
  if (!s || !s.pages[current.idx]) return;
  const add = Math.round((Date.now() - current.visibleSince) / 1000);
  s.pages[current.idx].secs = Math.min(s.pages[current.idx].secs + Math.max(0, add), 3600);
  s.last_seen = Date.now();
  save(s);
  current.visibleSince = document.visibilityState === "visible" ? Date.now() : null;
}

/** Call on every page view. */
export function recordPage(path: string) {
  if (typeof window === "undefined") return;
  flushTime();
  const now = Date.now();
  let s = load();
  if (!s) s = { id: newId(), visits: 1, last_seen: now, pages: [], expires: now + EXPIRY_DAYS * 86400_000 };
  else if (now - s.last_seen > NEW_VISIT_GAP_MS) s.visits += 1;
  s.pages.push({ path: path.slice(0, 200), title: cleanTitle(document.title), at: new Date(now).toISOString(), secs: 0 });
  if (s.pages.length > MAX_PAGES) s.pages = s.pages.slice(-MAX_PAGES);
  s.last_seen = now;
  save(s);
  current = { idx: s.pages.length - 1, visibleSince: document.visibilityState === "visible" ? now : null };
  // the title is often set a moment after navigation
  setTimeout(() => {
    const s2 = load();
    if (s2 && current && s2.pages[current.idx] && s2.pages[current.idx].path === path.slice(0, 200)) {
      s2.pages[current.idx].title = cleanTitle(document.title);
      save(s2);
    }
  }, 1500);
  // lets the office find this visitor's recordings in Microsoft Clarity
  try {
    (window as unknown as { clarity?: (...a: string[]) => void }).clarity?.("set", "ls_vid", s.id);
  } catch {
    /* clarity not loaded yet */
  }
}

export function onVisibilityChange() {
  if (!current) return;
  if (document.visibilityState === "visible") current.visibleSince = Date.now();
  else flushTime();
}

/** What goes to the Hub with the lead. */
export function getJourney(): { visitor_id: string; visits: number; total_secs: number; pages: JourneyPage[] } | null {
  if (typeof window === "undefined") return null;
  flushTime();
  const s = load();
  if (!s || !s.pages.length) return null;
  return {
    visitor_id: s.id,
    visits: s.visits,
    total_secs: s.pages.reduce((a, p) => a + p.secs, 0),
    pages: s.pages,
  };
}
