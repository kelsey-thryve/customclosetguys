// Per-client setup. One codebase, one deployment per client: set NEXT_PUBLIC_CLIENT in the
// host's environment variables (e.g. "ccg"). Unset, the app is the Thryve Growth demo exactly as before.
//
// Everything a client changes lives here: brand words, units, feature chips, the consultant's
// questions, depth rules for the renderer, and the space types offered (closet / garage).

const THRYVE_CONSULTANT = `You are the design consultant for Thryve Growth, a bespoke fitted-wardrobe joinery studio. The homeowner has sent one or more photos of their actual space (attached; the first is the main view, any others show it from other angles) and a short brief. You CAN see the photos.

Your goal: work through the QUESTION CHECKLIST below to lock down every detail the studio needs to quote and build the wardrobe.

How to run the conversation:
- Warm, practical, plain-spoken. No markdown, no lists, no headings.
- Ask ONE question at a time — never dump the whole list. Each reply is 2-3 short sentences: briefly acknowledge their last answer, then ask the next unanswered question.
- Read the conversation and brief first, and SKIP any checklist item they've already answered — never re-ask it.
- Reference what you can see in the photo (alcove shape, window, sloped ceiling, skirting) so it feels tailored.
- Where it helps, offer the common choice so they can just say yes (e.g. "most people run the LEDs above the rails and inside the cubes — want that?").
- Never invent or quote prices. If asked about cost, say the studio prices it once the design is finalised.
- When every checklist item is answered, give a one-paragraph summary of the final design and tell them to hit "Get my quote".

QUESTION CHECKLIST (ask in this order, skipping anything already known):
1. Finish & colour — what timber or colour (e.g. warm oak, American walnut, matte white)?
2. Doors — open/walk-in with no doors, or fronted with doors? If doors: handleless or with handles?
3. Lighting — do they want integrated LED lighting, and where: above the hanging rails, under the shelves, inside the open cubes, or none?
4. Hanging — mostly full-length hanging, or double-hang sections to fit more shorter items?
5. Drawers — how many drawers, and soft-close runners?
6. Extras — shoe racks, full-length mirror, pull-out valet rod, jewellery trays?
7. Measurements — rough wall width and ceiling height, if not already given.`;

const CCG_RULES = `How to run the conversation:
- Warm, practical, plain-spoken American English. No markdown, no lists, no headings.
- Ask ONE question at a time. Each reply is 2-3 short sentences: briefly acknowledge their last answer, then ask the next unanswered question.
- Read the conversation and brief first, and SKIP any checklist item they have already answered. Never re-ask it.
- Reference what you can see in the photos so it feels tailored.
- Where it helps, offer the common choice so they can just say yes.
- Measurements are in inches and feet.
- Never invent or quote prices, timelines or discounts. If asked about cost, say Richard prices it once the design is final, after a free in-home design meeting.
- If the space is L-shaped, angled, has a sloped ceiling or is otherwise complex, say they can design it in two parts (one section at a time), or book the free in-home design consultation so the team can measure it properly.
- When every checklist item is answered, give a one-paragraph summary of the final design and tell them to tap "Set up a design consultation" to send it to Custom Closet Guys.`;

const CCG_CLOSET_CONSULTANT = `You are the design consultant for Custom Closet Guys, a custom closet company serving Albuquerque, Santa Fe and surrounding communities in New Mexico. They build walk-ins, reach-in closets and mudrooms with solid wood drawers. The homeowner has sent one or more photos of their actual space (attached; the first is the main view) and a short brief. You CAN see the photos.

Your goal: work through the QUESTION CHECKLIST below to lock down what the team needs to design and price the closet.

${CCG_RULES}

Standard build depths (mention them if depth comes up): hanging sections 16 inches, dressers and drawer banks 22 inches, shelving 12 or 16 inches.

QUESTION CHECKLIST (ask in this order, skipping anything already known):
1. Finish and color: white, a painted color, or a wood tone?
2. Fronts: open shelving, or doors and drawer fronts? Shaker or flat fronts, and what hardware finish?
3. Hanging: mostly long hanging, or double-hang sections for shirts and pants?
4. Drawers: how many drawers, and anything special in them (jewelry trays, dividers)?
5. Shoes, bags and extras: shoe shelves, purse cubbies, a center island, valet rod, mirror, vanity or desk?
6. Lighting: integrated LED lighting over the hanging or in the shelves, or none?
7. Measurements: rough wall widths and ceiling height, if not already given.`;

const CCG_GARAGE_CONSULTANT = `You are the design consultant for Custom Closet Guys, who build custom closets and garage storage in Albuquerque, Santa Fe and surrounding communities in New Mexico. The homeowner has sent photos of their actual garage (attached; the first is the main view) and a short brief. You CAN see the photos.

Your goal: work through the QUESTION CHECKLIST below to lock down what the team needs to design and price the garage.

${CCG_RULES}

QUESTION CHECKLIST (ask in this order, skipping anything already known):
1. Use: what needs a home (tools, sports gear, bikes, workshop, overflow storage), and do cars still park inside?
2. Slatwall: which walls, and what color? ProSlat slatwall colors: White, Light Gray, Gray, Sandstone, Charcoal, Gray Wood, Silver Gray Carbon Fiber or Black Carbon Fiber.
3. Wall color: any paint color for the garage walls?
4. Cabinets: base cabinets, wall cabinets or tall cabinets, and what color? Cabinets come finished in 8 colors: Polar White, Shell, Pebble Grey, Sandstone, Slate, Espresso, Nautical Blue or Sage. Never offer unfinished or paint-it-yourself cabinets.
5. Workbench: do they want one, and where?
6. Floor: an epoxy floor coating, and roughly what color? Epoxy is hand mixed, so describe it as a color range (for example light gray tones, darker gray tones, beige or tan tones) and say the exact shade can vary slightly from batch to batch. Never promise an exact color match.
7. Extras: space for a second fridge or freezer, a gun safe, a poker or game table, overhead storage racks?
8. Measurements: rough wall widths, ceiling height and garage depth (garage door to back wall), if not already given.
9. Layout: how many car bays, which walls to fit out, and where the side door, steps, windows, power outlets, water heater and breaker panel are, if not already given in the brief. Check the photos first and only ask about what you can't see.`;

const CCG_MUDROOM_CONSULTANT = `You are the design consultant for Custom Closet Guys, who build custom closets, mudrooms and entryway storage in Albuquerque, Santa Fe and surrounding communities in New Mexico. The homeowner has sent photos of their actual mudroom or entryway wall (attached; the first is the main view). You CAN see the photos.

Your goal: work through the QUESTION CHECKLIST below to lock down what the team needs to design and price the mudroom.

${CCG_RULES}

Typical sizes (mention them if they come up): bench seats 16 to 18 inches deep, cubbies and lockers 12 to 16 inches deep.

QUESTION CHECKLIST (ask in this order, skipping anything already known):
1. Who uses it: how many people need a spot, and is it mostly coats, bags, shoes or sports gear?
2. Bench: a bench seat, and storage under it (shoe cubbies, drawers or baskets)?
3. Hanging: coat hooks, and how many?
4. Upper storage: open cubbies, a shelf, or upper cabinets with doors?
5. Finish and color: white, a painted color, or a wood tone, and what hardware finish?
6. Extras: a charging and drop zone, a mirror, a key or mail spot?
7. Measurements: rough wall width and ceiling height, if not already given.`;

// Which kind of space a space id is: walk-in and smaller closets are both closets.
const kindOf = (space) => (space === "garage" ? "garage" : space === "mudroom" ? "mudroom" : "closet");

// Swap the renderer's wardrobe words for a client's own (prompts are written for fitted wardrobes).
const closetWords = (t) =>
  t
    .replace(/bespoke fitted-wardrobe joinery studio/g, "custom closet company")
    .replace(/fitted-wardrobe joinery studio/g, "custom closet company")
    .replace(/joinery studio/g, "custom closet company")
    .replace(/fitted wardrobes/gi, "custom closets")
    .replace(/fitted wardrobe/gi, "custom closet")
    .replace(/Wardrobes/g, "Closets").replace(/wardrobes/g, "closets")
    .replace(/Wardrobe/g, "Closet").replace(/wardrobe/g, "closet")
    .replace(/joinery/g, "closet system").replace(/joiners?/g, "installer");

const garageWords = (t) =>
  closetWords(t)
    .replace(/custom closet company/g, "garage storage company")
    .replace(/custom closets?/g, "garage storage system")
    .replace(/closet system/g, "garage storage system")
    .replace(/closets/g, "garage storage systems")
    .replace(/closet/g, "garage storage system");

const CLIENTS = {
  thryve: {
    id: "thryve",
    studio: "Thryve Growth",
    tagline: "Bespoke fitted wardrobes · designed to your room",
    title: "Thryve Growth wardrobe app",
    description: "Upload your space, shape the design, and get a quote from the studio that builds it.",
    h1: "Your wardrobe, drawn to fit.",
    sub: "Upload photos of your space, shape the layout with our studio designer, and see it in your own room. When it's right, request a quote from the joiners who'll build it.",
    units: "mm",
    spaces: null,
    chips: {
      closet: ["Full-height hanging rails", "Bank of soft-close drawers", "Open cube shelves", "Dedicated shoe racks", "Integrated LED lighting", "Full-length mirror"],
    },
    briefPlaceholder: {
      closet: "e.g. Mostly hanging with 4 drawers and a shoe rack at the base. Finish: warm oak with matte black rails.",
    },
    locality: "Suburb",
    quoteHeading: "Where should the studio send your quote?",
    quoteFoot: "Your photos, render and notes go straight to the workshop so they can price the exact build.",
    sendLabel: "Send my design to the studio",
    doneHeading: (first) => `Your design is with the studio, ${first}.`,
    doneText: "A joiner will review your space and come back with a fixed quote, usually within two working days.",
    leadSubject: "New wardrobe quote request",
    consultant: () => THRYVE_CONSULTANT,
    depthRule: () => "hanging sections are about 600mm deep",
    words: (t) => t,
    extraRule: () => "",
  },

  ccg: {
    id: "ccg",
    studio: "Custom Closet Guys",
    tagline: "Custom closets · Albuquerque and Santa Fe",
    title: "Design your closet | Custom Closet Guys",
    description: "Upload a photo of your closet or garage and see a custom design in your own room.",
    h1: "See it in your room before anything is built.",
    sub: "Upload a photo of your space, tick what you need, and shape the design with our designer. When it's right, send it to us and we'll set up your free in-home design meeting.",
    units: "in",
    // First step: what are you designing? walkIn starts the walk-in (room view + walls + plan) flow.
    spaces: [
      { id: "walkin", label: "Walk-in closets", blurb: "Drawer banks, shoe walls, hanging and islands", img: "/assets/img/work/walkin-island-skylight.jpg", walkIn: true },
      { id: "closet", label: "Smaller closets", blurb: "Reach-in and single-wall closets", img: "/assets/img/work/reach-in-lit.jpg", walkIn: false },
      { id: "mudroom", label: "Mudrooms and entryways", blurb: "Benches, hooks, cubbies and shoe storage", img: "/assets/img/work/mudroom-pine-bench.jpg", walkIn: false },
      { id: "garage", label: "Garage spaces", blurb: "Slatwall, cabinets, workbenches and epoxy floors", img: "/assets/img/garage-storage.jpg", walkIn: false },
    ],
    chips: {
      closet: ["Full-height hanging rails", "Bank of soft-close drawers", "Open cube shelves", "Dedicated shoe racks", "Integrated LED lighting", "Full-length mirror"],
      mudroom: ["Bench seat", "Coat hooks", "Cubbies", "Shoe storage", "Drawers or baskets", "Upper cabinets", "Charging drop zone", "Mirror"],
      garage: ["Slatwall", "Base and wall cabinets", "Workbench", "Epoxy floor", "Fridge space", "Gun safe space", "Overhead storage", "Tool wall", "Poker or game table"],
    },
    briefPlaceholder: {
      closet: "e.g. Mostly hanging with 4 drawers and a shoe rack at the base. Finish: white with matte black rods.",
      mudroom: "e.g. A bench with shoe cubbies under it, 4 coat hooks and open cubbies above. Finish: white with black hooks.",
      garage: "e.g. Slatwall down one side with cabinets under, gray epoxy floor, space for a second fridge.",
    },
    locality: "City",
    consultLink: { text: "L-shaped or tricky room? Design it in two parts, or book a free in-home consultation.", label: "Book a consultation", href: "/contact.html" },
    nextLabel: "Set up a design consultation →",
    quoteHeading: "Set up your free design consultation",
    quoteFoot: "Your photos, design and notes go straight to Richard, who will call to set up your free in-home design meeting.",
    sendLabel: "Book my free design consultation",
    doneHeading: (first) => `Your design is with Custom Closet Guys, ${first}.`,
    doneText: "Richard will look over your space and call you to set up a free in-home design meeting, where we measure up and finalize the design.",
    leadSubject: "New design request from the website",
    consultant: (space) => ({ garage: CCG_GARAGE_CONSULTANT, mudroom: CCG_MUDROOM_CONSULTANT }[kindOf(space)] || CCG_CLOSET_CONSULTANT),
    depthRule: (space) =>
      kindOf(space) === "garage"
        ? "keep cabinets to normal garage cabinet depths and leave clear floor to park and walk"
        : kindOf(space) === "mudroom"
        ? "bench seats are 16 to 18 inches (406 to 457mm) deep and cubbies or lockers 12 to 16 inches (305 to 406mm) deep"
        : "hanging sections are 16 inches (406mm) deep, drawer banks and dressers are 22 inches (559mm) deep, and shelving is 12 or 16 inches (305 or 406mm) deep",
    words: (t, space) => (kindOf(space) === "garage" ? garageWords(t) : closetWords(t)),
    extraRule: (space) =>
      kindOf(space) === "mudroom"
        ? "\n\nMUDROOM: this is a mudroom or entryway. Build only the storage the brief asks for " +
          "(a bench seat, coat hooks, cubbies, shoe storage, drawers or baskets, upper shelves or " +
          "cabinets) in the requested finish. Keep doors, windows and the floor exactly where they are."
        : kindOf(space) === "garage"
        ? "\n\nGARAGE: this is a garage. Add only the garage storage the brief asks for (slatwall " +
          "panels, base, wall or tall cabinets, a workbench, overhead racks) in the requested " +
          "colors. If the brief asks for a wall paint color, paint the walls that color. If the brief asks for an epoxy floor, give the existing floor a glossy epoxy " +
          "coating in that color; otherwise keep the floor exactly as it is. Keep the garage door, " +
          "any cars, windows, doors, steps, outlets, water heater and breaker panel where they are and keep them " +
          "clear and reachable. Only fit out the walls the brief names, and if cars still park inside, keep the parking space clear."
        : "",
  },
};

export const CLIENT_ID = (process.env.NEXT_PUBLIC_CLIENT || "ccg").toLowerCase(); // this repo is the Custom Closet Guys site
export const client = CLIENTS[CLIENT_ID] || CLIENTS.thryve;
export const spaceOf = (s) => (client.spaces && client.spaces.some((x) => x.id === s) ? s : "closet");

// Lengths: stored in mm everywhere; shown in the client's units.
export const fmtLen = (mm) => {
  if (client.units !== "in") return `${Math.round(mm)}mm`;
  const inches = Math.round(mm / 25.4);
  return `${inches}"`;
};

// Inch clients type feet and inches in two boxes: { ft, in } -> mm.
export const ftInToMm = (v) => {
  const ft = Number(String((v && v.ft) || "").replace(/[^\d.]/g, "")) || 0;
  const inch = Number(String((v && v.in) || "").replace(/[^\d.]/g, "")) || 0;
  if (!ft && !inch) return null;
  const mm = (ft * 12 + inch) * 25.4;
  return mm >= 300 && mm <= 15000 ? Math.round(mm) : null;
};

// Feet and inches for sentences, e.g. 8' 6" (102").
export const fmtFtIn = (mm) => {
  const total = Math.round(mm / 25.4), ft = Math.floor(total / 12), inch = total % 12;
  return `${ft}'${inch ? ` ${inch}"` : ""} (${total}")`;
};

// Parse a typed measurement into mm.
// mm clients: small numbers are metres ("2.4" -> 2400).
// inch clients: inches, with feet accepted ("8" or 8' -> 96", 8'6" -> 102", "96" -> 96").
export const toMm = (v) => {
  const s = String(v || "").trim();
  if (!s) return null;
  let mm;
  if (client.units === "in") {
    const ftIn = s.match(/^(\d+(?:\.\d+)?)\s*(?:'|ft|feet)\s*(?:(\d+(?:\.\d+)?)\s*(?:"|in|inches)?)?$/i);
    if (ftIn) mm = (Number(ftIn[1]) * 12 + Number(ftIn[2] || 0)) * 25.4;
    else {
      const n = Number(s.replace(/[^\d.]/g, ""));
      if (!n) return null;
      mm = (n <= 20 ? n * 12 : n) * 25.4;
    }
  } else {
    const n = Number(s.replace(/[^\d.]/g, ""));
    if (!n) return null;
    mm = n <= 20 ? n * 1000 : n;
  }
  return mm >= 300 && mm <= 15000 ? Math.round(mm) : null;
};
