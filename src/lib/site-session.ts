/**
 * One anonymous record per website visit, for the Website Funnel page in the Hub:
 * the pages opened (with seconds on each), and whether the visitor reached the contact page,
 * started the form, sent it, clicked to call or opened WhatsApp.
 * No names, no form contents. Our own visits are skipped: open any page once with ?internal=1.
 */
import { getSourceData, hasGoogleAdClick } from "@/lib/source-tracking";

const KEY = "ls_session";
const GAP_MS = 30 * 60 * 1000;

interface Session {
  session_id: string;
  visitor_id: string;
  started_at: string;
  last: number;
  visit_no: number;
  source: string;
  device: string;
  path: { p: string; s: number }[];
  saw_contact: boolean;
  form_started: boolean;
  form_sent: boolean;
  phone_click: boolean;
  whatsapp_click: boolean;
  nudge_shown?: boolean;
  nudge_clicked?: boolean;
  /** the visitor scrolled, clicked, touched or typed at least once */
  interacted?: boolean;
  /** came from a Google ad click (gclid, gbraid or wbraid) */
  ad_click?: boolean;
}

let visibleSince: number | null = null;

/** Bots are not reported at all. */
function skip(): boolean {
  try {
    return !!navigator.webdriver;
  } catch {
    return true;
  }
}

/** Our own visits (opened once with ?internal=1): still shown in Live now as "You", never counted in the stats. */
function isInternal(): boolean {
  try {
    if (new URLSearchParams(location.search).get("internal") === "1") localStorage.setItem("ls_internal", "1");
    return localStorage.getItem("ls_internal") === "1";
  } catch {
    return false;
  }
}

function id() {
  try {
    return crypto.randomUUID();
  } catch {
    return Math.random().toString(36).slice(2) + Date.now().toString(36);
  }
}

function load(): Session | null {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as Session) : null;
  } catch {
    return null;
  }
}

function save(s: Session) {
  try {
    localStorage.setItem(KEY, JSON.stringify(s));
  } catch {
    /* storage blocked */
  }
}

function visitorId(): string {
  try {
    const j = JSON.parse(localStorage.getItem("ls_journey") || "null");
    if (j?.id) return j.id;
    let v = localStorage.getItem("ls_vid");
    if (!v) {
      v = id();
      localStorage.setItem("ls_vid", v);
    }
    return v;
  } catch {
    return "";
  }
}

function current(): Session | null {
  if (typeof window === "undefined" || skip()) return null;
  const now = Date.now();
  const s = load();
  if (s && now - s.last < GAP_MS) return s;
  let sd: ReturnType<typeof getSourceData> | null = null;
  try { sd = getSourceData(); } catch { sd = null; }
  const fresh: Session = {
    session_id: id(),
    visitor_id: visitorId(),
    started_at: new Date(now).toISOString(),
    last: now,
    visit_no: (s?.visit_no || 0) + 1,
    source: sd?.source || "Direct",
    device: window.matchMedia("(max-width: 768px)").matches ? "mobile" : "desktop",
    path: [],
    saw_contact: false,
    form_started: false,
    form_sent: false,
    phone_click: false,
    whatsapp_click: false,
    interacted: false,
    ad_click: sd ? hasGoogleAdClick(sd) : false,
  };
  save(fresh);
  return fresh;
}

function addTime(s: Session) {
  if (visibleSince != null && s.path.length) {
    const last = s.path[s.path.length - 1];
    last.s = Math.min(last.s + Math.max(0, Math.round((Date.now() - visibleSince) / 1000)), 3600);
  }
  visibleSince = document.visibilityState === "visible" ? Date.now() : null;
}

/** Sends the visit as it stands now. The Hub keeps the latest copy of each visit.
 * active = the visitor is still on the page (live pulse); false when they leave or hide the tab. */
export function sendSession(active = false) {
  const s = load();
  if (!s || !s.path.length || skip()) return;
  addTime(s);
  s.last = Date.now();
  save(s);
  const { last: _last, ...rest } = s;
  void _last;
  const payload = { ...rest, interacted: !!rest.interacted, ad_click: !!rest.ad_click, active, internal: isInternal() };
  try {
    const body = new Blob([JSON.stringify(payload)], { type: "application/json" });
    if (!navigator.sendBeacon?.("/api/track", body)) {
      fetch("/api/track", { method: "POST", body, keepalive: true }).catch(() => {});
    }
  } catch {
    /* never break the page */
  }
}

export function sessionPage(pathname: string) {
  const s = current();
  if (!s) return;
  addTime(s);
  s.path.push({ p: pathname.slice(0, 200), s: 0 });
  if (s.path.length > 40) s.path = s.path.slice(-40);
  if (/^\/contact/.test(pathname)) s.saw_contact = true;
  s.last = Date.now();
  save(s);
  visibleSince = document.visibilityState === "visible" ? Date.now() : null;
}

export function sessionMark(flag: "saw_contact" | "form_started" | "form_sent" | "phone_click" | "whatsapp_click" | "nudge_shown" | "nudge_clicked", sendNow = false) {
  const s = current();
  if (!s || s[flag]) return;
  s[flag] = true;
  s.last = Date.now();
  save(s);
  if (sendNow) sendSession();
}

/** First scroll, click, touch or key press of this visit. Saved now, sent with the next report. */
export function sessionInteracted() {
  try {
    const s = current();
    if (!s || s.interacted) return;
    s.interacted = true;
    save(s);
  } catch {
    /* never break the page */
  }
}

/** Live pulse: while the page is open and visible, report every 20 seconds so the Hub can show who is on the site now. */
export function startPulse(): () => void {
  if (typeof window === "undefined") return () => {};
  const beat = () => { if (document.visibilityState === "visible") sendSession(true); };
  const first = setTimeout(beat, 3000);
  const t = setInterval(beat, 20000);
  return () => { clearTimeout(first); clearInterval(t); };
}

export function sessionVisibility() {
  if (document.visibilityState === "hidden") sendSession();
  else visibleSince = Date.now();
}
