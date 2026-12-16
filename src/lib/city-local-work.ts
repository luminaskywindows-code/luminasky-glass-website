// Real work per city, written from LuminaSky's own job records (Hub), May to Dec 2026.
// No client names or street addresses. Update when the mix of work changes.

export interface CityLocalWork {
  summary: string;
  jobs: string[];
  photos?: { before: string; after: string; caption: string }[];
  collage?: { src: string; w: number; h: number; caption: string }[];
}

export const CITY_LOCAL_WORK: Record<string, CityLocalWork> = {
  vaughan: {
    summary:
      "Most of our calls in Vaughan are casement windows: cranks that spin without opening the window, and hinges that sag until the sash won't close. Glass comes second, usually foggy units, and often more than one in the same house.",
    jobs: [
      "A Woodbridge home with a sagging hinge and six foggy units in three different sizes. The hinge was fixed on the first visit, and the new glass was made to size and installed in the same frames.",
      "A house in Maple with a broken crank and six worn hinges, all replaced in one visit.",
      "A Woodbridge patio door with foggy glass and worn rollers. New glass in the same panel, new rollers, and the door slides again.",
      "A condo-style crank in a high-rise near the Vaughan Metropolitan Centre, replaced from inside the suite.",
    ],
    photos: [
      {
        before: "/images/services/patio-door-foggy-woodbridge-before.webp",
        after: "/images/services/patio-door-foggy-woodbridge-after.webp",
        caption: "Foggy patio door glass, Woodbridge",
      },
    ],
  },
  thornhill: {
    summary:
      "Thornhill is home base for us, so we are often there the same week you call. Most of the work here is glass: older sealed units that have fogged up, and the odd break that has to be made safe first.",
    jobs: [
      "A house with six panes, four small and two large, measured on one visit and installed together.",
      "Two foggy units replaced in their original frames.",
      "A broken window at a business on Steeles, secured right away and then reglazed.",
      "Two casement windows with sagging hinges, fixed in one visit.",
    ],
    photos: [
      {
        before: "/images/services/office-window-glass-thornhill-before.webp",
        after: "/images/services/office-window-glass-thornhill-after.webp",
        caption: "Cracked office window, Thornhill",
      },
    ],
  },
  mississauga: {
    summary:
      "Mississauga is where we do the most crank and hinge work. When one crank fails in a house full of casement windows, the others are usually close behind, so it's common for us to do the whole house in one visit.",
    jobs: [
      "A home with ten cranks, two locks and two hinges, all replaced in a single visit.",
      "Nine cranks, four hinges and three lock clips in one house.",
      "Six large sealed units replaced in an office building.",
      "Two storm doors replaced on two different homes.",
    ],
  },
  brampton: {
    summary:
      "Brampton calls are a mix: cranks and hinges on casement windows, cracked glass, and a few skylights.",
    jobs: [
      "Three skylights replaced on one house, along with two screens and a trim repair.",
      "A cracked unit with grilles inside the glass, replaced with a new unit in the same grille pattern.",
      "A clouded skylight replaced with a new clear one.",
      "Five cranks and a lock replaced in one visit.",
    ],
    photos: [
      {
        before: "/images/services/cracked-glass-brampton-before.webp",
        after: "/images/services/cracked-glass-brampton-after.webp",
        caption: "Cracked window with grilles, Brampton",
      },
    ],
  },
  "richmond-hill": {
    summary:
      "In Richmond Hill we see a lot of hinge and crank work on casement windows, plus glass, door inserts and skylights.",
    jobs: [
      "Eight hinges and three cranks in one house.",
      "A storefront broken overnight, secured and then fitted with new tempered glass.",
      "A front door glass insert replaced.",
      "A clouded skylight replaced on the roof.",
    ],
    photos: [
      {
        before: "/images/services/hinge-richmond-hill-1-before.webp",
        after: "/images/services/hinge-richmond-hill-1-after.webp",
        caption: "Worn casement hinge, Richmond Hill",
      },
      {
        before: "/images/services/storefront-emergency-richmond-hill-before.webp",
        after: "/images/services/storefront-emergency-richmond-hill-after.webp",
        caption: "Storefront after a break-in, Richmond Hill",
      },
    ],
  },
  markham: {
    summary:
      "Markham jobs are mostly smaller fixes: a single crank, one cracked or foggy unit, or decorative glass in a front door.",
    jobs: [
      "Decorative glass replaced in a front door.",
      "Foggy and cracked units replaced in their original frames.",
      "Single cranks replaced on the first visit, with nothing to order.",
    ],
  },
  "north-york": {
    summary:
      "North York has more variety than anywhere else we work: foggy glass in older homes, skylights, screens, and condo windows.",
    jobs: [
      "Five foggy units and a front door glass insert in one house.",
      "Two skylights, one large and one small, replaced on the same roof.",
      "Four screens repaired and one new screen made with its frame.",
      "A condo crank replaced from inside the unit.",
    ],
    collage: [
      {
        src: "/images/services/skylight-north-york-1.webp",
        w: 1792,
        h: 2400,
        caption: "Broken skylight domes, North York, before and after",
      },
    ],
  },
};
