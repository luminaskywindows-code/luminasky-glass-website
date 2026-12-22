export type ProjectCategory = "all" | "doors" | "windows" | "hardware" | "skylights";

export interface Project {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, "all">;
  /** Two-photo before/after layout */
  beforeImage?: { src: string; alt: string };
  afterImage?: { src: string; alt: string };
  /** Single showcase image (e.g. multi-panel strip) */
  showcaseImage?: { src: string; alt: string };
  /** Media type for before/after, defaults to "image" */
  mediaType?: "image" | "video" | "single-video" | "single-image" | "youtube-short" | "multi-image" | "before-after-slider";
  /** Single video with click-to-play (used with mediaType "single-video") */
  video?: { src: string; poster: string; alt: string };
  /** Single hero image (used with mediaType "single-image") */
  image?: { src: string; alt: string };
  /** YouTube video ID (used with mediaType "youtube-short") */
  youtubeId?: string;
  /** Multiple images stacked vertically (used with mediaType "multi-image") */
  images?: { src: string; alt: string }[];
  description: string;
  location?: string;
  serviceType: string;
  emergency?: boolean;
  tags?: string[];
}

export const PROJECTS: Project[] = [
  {
    id: "office-window-glass-thornhill",
    title: "Cracked Office Window Glass Replacement",
    category: "windows",
    mediaType: "before-after-slider",
    beforeImage: {
      src: "/images/services/office-window-glass-thornhill-before.webp",
      alt: "Large ground-floor office window in Thornhill with long cracks running across the glass",
    },
    afterImage: {
      src: "/images/services/office-window-glass-thornhill-after.webp",
      alt: "Same Thornhill office window with a new glass pane installed in the existing opening",
    },
    description:
      "This tall office window in Thornhill had cracks running through the whole pane. We measured the opening, ordered a new glass panel and installed it in the existing frame, so the office kept its window without any construction work.",
    location: "Thornhill",
    serviceType: "Glass Replacement",
  },
  {
    id: "emergency-storefront-glass-richmond-hill",
    title: "Emergency Storefront Glass Replacement",
    category: "windows",
    mediaType: "before-after-slider",
    beforeImage: {
      src: "/images/services/storefront-emergency-richmond-hill-before.webp",
      alt: "Shattered storefront glass on a ground-floor office in Richmond Hill, with cracks spreading across the whole pane",
    },
    afterImage: {
      src: "/images/services/storefront-emergency-richmond-hill-after.webp",
      alt: "Same Richmond Hill office storefront with a new clear glass pane installed in the existing frame",
    },
    description:
      "The front glass of this ground-floor office in Richmond Hill was shattered and left the waiting room open to the street. We cleared the broken glass, measured the opening and installed a new pane in the existing frame. The office was sealed, secure and ready to open again.",
    location: "Richmond Hill",
    serviceType: "Glass Replacement",
    emergency: true,
    tags: ["Emergency Service"],
  },
  {
    id: "foggy-patio-door-glass-woodbridge",
    title: "Foggy Patio Door Glass Replacement",
    category: "doors",
    mediaType: "before-after-slider",
    beforeImage: {
      src: "/images/services/patio-door-foggy-woodbridge-before.webp",
      alt: "Sliding patio door in a Woodbridge home with moisture streaks trapped inside the sealed glass unit",
    },
    afterImage: {
      src: "/images/services/patio-door-foggy-woodbridge-after.webp",
      alt: "Same Woodbridge patio door with a new clear sealed glass unit installed in the original frame",
    },
    description:
      "The seal on this sliding patio door had failed, so moisture got between the panes and left streaks across the glass. We replaced only the sealed glass unit and kept the existing door frame and track. The view to the backyard is clear again.",
    location: "Woodbridge",
    serviceType: "Glass Replacement",
    tags: [],
  },
  {
    id: "cracked-glass-replacement-brampton",
    title: "Cracked Window Glass Replacement",
    category: "windows",
    mediaType: "before-after-slider",
    beforeImage: {
      src: "/images/services/cracked-glass-brampton-before.webp",
      alt: "Casement window in a Brampton home with a long crack running across the sealed glass unit",
    },
    afterImage: {
      src: "/images/services/cracked-glass-brampton-after.webp",
      alt: "Same Brampton casement window with a new clear sealed glass unit installed in the original frame",
    },
    description:
      "A long crack ran across the sealed glass in this 23 x 43 inch casement window in Brampton. We measured the unit, had a new sealed glass unit made to size with matching grilles, and replaced the cracked unit in the existing frame. The frame and trim stayed in place.",
    location: "Brampton",
    serviceType: "Glass Replacement",
    tags: [],
  },
  {
    id: "crank-handle-replacement-highrise",
    title: "Window Crank Handle Replacement",
    category: "hardware",
    mediaType: "before-after-slider",
    beforeImage: {
      src: "/images/services/crank-handle-before.webp",
      alt: "Casement window crank with missing handle, only the operator base and scissor arms visible",
    },
    afterImage: {
      src: "/images/services/crank-handle-after.webp",
      alt: "New crank handle installed on the casement window operator, smooth operation restored",
    },
    description:
      "The crank handle on this casement window had broken off, leaving just the bare operator base. We matched the correct replacement handle and installed it on the spot. Smooth open-and-close operation restored on the first visit.",
    location: "Toronto",
    serviceType: "Hardware",
    tags: ["Same-Day Service"],
  },
  {
    id: "rusted-casement-hinge-richmond-hill-1",
    title: "Rusted Casement Hinge Replacement",
    category: "hardware",
    mediaType: "before-after-slider",
    beforeImage: {
      src: "/images/services/hinge-richmond-hill-1-before.webp",
      alt: "Casement window in a Richmond Hill home with a rusted, crumbling hinge arm and rust stains running across the frame",
    },
    afterImage: {
      src: "/images/services/hinge-richmond-hill-1-after.webp",
      alt: "Same Richmond Hill casement window with a new stainless steel hinge and arm installed on the sill",
    },
    description:
      "The hinges on this casement window had rusted through. The arm was falling apart, rust was running onto the frame and the sash no longer closed tight. We took out the old hardware and installed a new stainless steel hinge and arm. The sash opens smoothly again and closes flush against the seal.",
    location: "Richmond Hill",
    serviceType: "Hardware",
    tags: [],
  },
  {
    id: "rusted-casement-hinge-richmond-hill-2",
    title: "Casement Hinge Replacement, Second Window",
    category: "hardware",
    beforeImage: {
      src: "/images/services/hinge-richmond-hill-2-before.webp",
      alt: "Second casement window in the same Richmond Hill home with a rusted hinge track and debris under the sash",
    },
    afterImage: {
      src: "/images/services/hinge-richmond-hill-2-after.webp",
      alt: "Second Richmond Hill casement window with new stainless steel hinges installed along the frame",
    },
    description:
      "A second window in the same home had the same problem, with rusted hinges and dirt packed into the track. We replaced them with new stainless steel hardware in the same visit, so both windows now open and close the way they should.",
    location: "Richmond Hill",
    serviceType: "Hardware",
    tags: [],
  },
  {
    id: "glass-replacement-toronto-casement",
    title: "Casement Window Glass Replacement",
    category: "windows",
    showcaseImage: {
      src: "/images/projects/glass-replacement-toronto-before-after.webp",
      alt: "Casement window glass replacement in Toronto: cracked pane taped up on the left, new sealed glass unit installed on the right",
    },
    description:
      "Replaced a cracked sealed glass unit in a casement window at a Toronto home. The old pane had a visible crack running across the lower half, temporarily held with tape. We measured, custom-ordered the replacement unit, and installed it, restoring a clear view of the backyard.",
    location: "Toronto",
    serviceType: "Glass Replacement",
    tags: [],
  },
  {
    id: "skylight-replacement-brampton",
    title: "Skylight Dome Replacement",
    category: "skylights",
    mediaType: "multi-image",
    images: [
      {
        src: "/images/services/skylight-brampton.webp",
        alt: "Skylight dome replacement at a Brampton home: deteriorated old dome removed and new clear acrylic dome installed with fresh sealing",
      },
    ],
    description:
      "Replaced an aged acrylic skylight dome at a Brampton home. The old skylight had deteriorated over years of sun and weather exposure. We removed the damaged unit, prepped the frame and curb, and installed a new clear dome with fresh sealing. Natural light fully restored.",
    location: "Brampton",
    serviceType: "Skylight Replacement",
    tags: [],
  },
  {
    id: "dual-skylight-replacement-north-york",
    title: "Dual Skylight Dome Replacement",
    category: "skylights",
    mediaType: "multi-image",
    images: [
      {
        src: "/images/services/skylight-north-york-1.webp",
        alt: "First skylight dome replacement at a North York property: cracked dome with blue tape, close-up of damage, and brand new clear dome installed",
      },
      {
        src: "/images/services/skylight-north-york-2.webp",
        alt: "Second skylight dome replacement at the same North York property: shattered dome removed, interior view of clear sky through new dome, and finished install on the roof",
      },
    ],
    description:
      "Replaced two damaged acrylic skylight domes at a North York property in a single visit. Both original domes had cracked and were letting in water and losing insulation. We removed both damaged units, prepped the frames and curbs, and installed brand new clear domes with fresh sealing. Natural light fully restored to both rooms below.",
    location: "North York",
    serviceType: "Skylight Replacement",
    tags: [],
  },
  {
    id: "woodbridge-glass-replacement-video",
    title: "Woodbridge Glass Replacement",
    category: "windows",
    mediaType: "youtube-short",
    youtubeId: "eEkE5wwXZnQ",
    description:
      "A broken window pane in a Woodbridge home. We removed the damaged glass, installed a new sealed unit in the same frame, and cleaned up. No new window needed.",
    location: "Woodbridge",
    serviceType: "Windows",
    tags: ["Video", "Glass Replacement"],
  },
  {
    id: "front-door-glass-replacement-video",
    title: "Front Door Glass Replacement Walkthrough",
    category: "doors",
    mediaType: "youtube-short",
    youtubeId: "zjcjoSpsz3A",
    description:
      "Watch a complete front door glass insert replacement from start to finish. Removal of the old glass, prep, install of the new sealed unit, and final cleanup, in one visit.",
    location: "Toronto",
    serviceType: "Front Doors",
    tags: ["Video"],
  },
  {
    id: "full-window-replacement-video",
    title: "Full Window Replacement Walkthrough",
    category: "windows",
    mediaType: "youtube-short",
    youtubeId: "3d920rntHYw",
    description:
      "A full window replacement from removal of the old window to install of the new one. Clean install, no mess, same-day completion.",
    location: "Toronto",
    serviceType: "Windows",
    tags: ["Video"],
  },
  {
    id: "skylight-replacement-richmond-hill",
    title: "Skylight Dome Replacement",
    category: "skylights",
    beforeImage: {
      src: "/images/services/skylight-richmond-hill-before.webp",
      alt: "Old foggy acrylic skylight dome on a Richmond Hill roof before replacement",
    },
    afterImage: {
      src: "/images/services/skylight-richmond-hill-after.webp",
      alt: "New clear acrylic skylight dome installed on a Richmond Hill roof",
    },
    description:
      "An older acrylic skylight dome in Richmond Hill had become cloudy, scratched and foggy after years of UV exposure. We removed the discoloured dome and installed a new clear dome with fresh sealing, restoring full natural light to the room below. The frame and curb stayed in place, saving the homeowner the cost of a full skylight replacement.",
    location: "Richmond Hill",
    serviceType: "Skylight Replacement",
    tags: [],
  },
  {
    id: "foggy-glass-1",
    title: "Foggy Glass Repair",
    category: "windows",
    mediaType: "video",
    beforeImage: {
      src: "/videos/foggy-glass-before.mp4",
      alt: "Foggy double-pane window with condensation trapped between the glass",
    },
    afterImage: {
      src: "/videos/foggy-glass-after.mp4",
      alt: "Restored clear glass after sealed unit replacement by LuminaSky Glass Services",
    },
    description:
      "Sealed glass unit replacement - cleared trapped condensation and restored a crystal-clear view without replacing the frame.",
    location: "Toronto",
    serviceType: "Windows",
    tags: ["Foggy Glass"],
  },
  {
    id: "front-door-scarborough",
    title: "Front Door Replacement in Scarborough",
    category: "doors",
    beforeImage: {
      src: "/images/services/front-door-scarborough-before.webp",
      alt: "Dated cream double front doors with small decorative glass panels before replacement in Scarborough",
    },
    afterImage: {
      src: "/images/services/front-door-scarborough-after.webp",
      alt: "New modern white front door with large decorative leaded glass insert after LuminaSky replacement in Scarborough",
    },
    description:
      "Full front door replacement in Scarborough. Swapped outdated double doors for a modern single door with a custom decorative leaded glass insert. Refreshed the entire entrance and boosted curb appeal without touching the frame.",
    location: "Scarborough",
    serviceType: "Front Doors",
    tags: ["Glass Replacement"],
  },
  {
    id: "frosted-glass-orangeville",
    title: "Frosted Glass Replacement in Orangeville",
    category: "windows",
    beforeImage: {
      src: "/images/services/frosted-glass-orangeville-before.webp",
      alt: "Damaged frosted glass sliding window with visible mark on bottom pane before replacement in Orangeville",
    },
    afterImage: {
      src: "/images/services/frosted-glass-orangeville-after.webp",
      alt: "New clean frosted glass sliding window after LuminaSky replacement in Orangeville",
    },
    description:
      "Damaged frosted glass sliding window in Orangeville. Replaced only the failed glass pane while keeping the existing frame and hardware. A fraction of the cost of full window replacement.",
    location: "Orangeville",
    serviceType: "Glass Replacement",
    tags: [],
  },
  {
    id: "sunroom-caledon",
    title: "Full Sunroom Glass Replacement - Caledon",
    category: "windows",
    mediaType: "single-image",
    image: {
      src: "/images/services/sunroom-caledon.webp",
      alt: "Caledon sunroom after full glass replacement, crystal-clear view of the garden and pool through four newly installed sealed glass units",
    },
    description:
      "The customer reached out with foggy glass in all four windows of their sunroom. Heavy condensation had built up between the panes, obscuring the beautiful view of the garden and pool. Our team replaced all four sealed units, restoring crystal-clear visibility without touching the original wood framing. The customer was delighted with the transformation.",
    location: "Caledon",
    serviceType: "Glass Replacement",
    tags: ["Foggy Glass"],
  },
  {
    id: "glass-replacement-ajax",
    title: "Glass Replacement - Ajax",
    category: "windows",
    mediaType: "single-video",
    video: {
      src: "/videos/glass-replacement-ajax.mp4",
      poster: "/images/glass-replacement-ajax-poster.webp",
      alt: "Glass replacement project in Ajax, walkthrough of completed installation",
    },
    description:
      "Full glass panel replacement, Ajax residence. Fresh install with a clean, precise finish.",
    location: "Ajax",
    serviceType: "Glass Replacement",
    tags: [],
  },
  {
    id: "front-door-glass-1",
    title: "Custom Front Door Glass Replacement",
    category: "doors",
    beforeImage: {
      src: "/images/services/front-door-glass-before.webp",
      alt: "Double front entry doors with traditional leaded glass inserts before replacement",
    },
    afterImage: {
      src: "/images/services/front-door-glass-after.webp",
      alt: "Same front doors after upgrade to modern geometric iron glass inserts with frosted privacy glass",
    },
    description:
      "Front door glass insert replacement: swapped dated leaded glass for a modern wrought iron geometric design with frosted privacy glass. Refreshed the entire entrance without replacing the doors.",
    location: "Toronto",
    serviceType: "Doors",
    tags: ["Door Glass", "Glass Replacement"],
  },
  {
    id: "emergency-door-1",
    title: "Emergency Commercial Door Repair",
    category: "doors",
    // Note: file names were swapped at copy-time; src values below reflect actual contents
    beforeImage: {
      src: "/images/services/door-after-repaired.webp",
      alt: "Shattered commercial door glass after break-in - nighttime emergency",
    },
    afterImage: {
      src: "/images/services/door-before-broken.webp",
      alt: "Fully restored commercial door with new tempered glass installed by LuminaSky Glass Services",
    },
    description:
      "Emergency commercial door glass replacement after break-in. Fast board-up, completed next day.",
    location: "Toronto",
    serviceType: "Front Doors",
    emergency: true,
    tags: ["Emergency Service"],
  },
  {
    id: "window-crank-1",
    title: "Casement Window Crank Repair",
    category: "hardware",
    beforeImage: {
      src: "/images/services/crank-before.webp",
      alt: "Old worn-out window crank mechanism - rusted and broken",
    },
    afterImage: {
      src: "/images/services/crank-after.webp",
      alt: "New AmesburyTruth window crank handle installed - smooth operation restored",
    },
    description:
      "Replaced worn-out crank mechanism with authentic AmesburyTruth hardware. Smooth, effortless operation restored same-day.",
    location: "North York",
    serviceType: "Hardware",
    tags: ["Same-Day Service"],
  },
  {
    id: "window-cleaning-1",
    title: "Residential High-Rise Glass Cleaning",
    category: "windows",
    beforeImage: {
      src: "/images/services/window-cleaning-before.webp",
      alt: "Dirty high-rise window with heavy streaks and grime obscuring the view",
    },
    afterImage: {
      src: "/images/services/window-cleaning-after.webp",
      alt: "Spotless high-rise window with a crystal-clear view of the city skyline",
    },
    description:
      "Interior glass restoration: removing built-up streaks and grime for a crystal-clear view of the city.",
    location: "Toronto",
    serviceType: "Windows",
    tags: ["Interior Cleaning"],
  },
  {
    id: "skylight-1",
    title: "Skylight Glass Restoration",
    category: "skylights",
    showcaseImage: {
      src: "/images/skylight-before-after.webp",
      alt: "Skylight restoration - before, during, and after glass replacement by LuminaSky Glass Services",
    },
    description:
      "Complete skylight glass restoration - from dirty and damaged to crystal clear. Full panel replacement without a complete tearout.",
    location: "Vaughan",
    serviceType: "Skylights",
  },
  {
    id: "toronto-door-insert-replacement",
    title: "Front Door Glass Insert Replacement in Toronto",
    category: "doors",
    beforeImage: {
      src: "/images/services/toronto-door-insert-replacement-before.webp",
      alt: "Cracked front door glass insert held together with tape in a Toronto home",
    },
    afterImage: {
      src: "/images/services/toronto-door-insert-replacement-after.webp",
      alt: "New frosted glass insert installed in a Toronto front door",
    },
    description:
      "The glass insert in this Toronto front door cracked and was taped up to hold it together. We replaced the insert with new frosted glass, so the entry gets light and privacy again. The door stayed on its hinges and only the glass was changed.",
    location: "Toronto",
    serviceType: "Front Door Glass",
  },
  {
    id: "toronto-foggy-kitchen-window",
    title: "Foggy Kitchen Window Glass Replacement in Toronto",
    category: "windows",
    beforeImage: {
      src: "/images/services/toronto-foggy-glass-replacement-before.webp",
      alt: "Foggy kitchen window with a failed seal in Toronto",
    },
    afterImage: {
      src: "/images/services/toronto-foggy-glass-replacement-after.webp",
      alt: "Clear kitchen window after sealed glass unit replacement in Toronto",
    },
    description:
      "The seal on this kitchen window failed and moisture got between the panes, so the glass turned cloudy and the view outside was almost gone. We replaced only the sealed glass unit and kept the existing frame. Now the window is clear again.",
    location: "Toronto",
    serviceType: "Foggy Glass",
  },
];

export const PROJECT_CATEGORIES: { value: ProjectCategory; label: string }[] = [
  { value: "all", label: "All Projects" },
  { value: "doors", label: "Front Doors" },
  { value: "windows", label: "Windows" },
  { value: "hardware", label: "Hardware" },
  { value: "skylights", label: "Skylights" },
];
