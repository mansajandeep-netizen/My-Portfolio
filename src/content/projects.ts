/**
 * Every project on the site. Descriptions only claim what was verified in the live site or its source code.
 *
 * Status meanings:
 *  - live:      in production for a real business
 *  - preview:   the site is live, but a form or integration isn't connected yet (the site says so itself)
 *  - unreleased: built and public on GitHub, not launched
 *  - coursework: school project
 */
export type ProjectStatus = "live" | "preview" | "unreleased" | "coursework";

export interface Project {
  slug: string;
  name: string;
  /** Short label above the title, e.g. "Client project · Booking system". */
  kind: string;
  status: ProjectStatus;
  statusLabel: string;
  /** Extra context shown next to the status, e.g. what isn't connected yet. */
  statusNote?: string;
  summary: string;
  role: string;
  features: string[];
  stack: string[];
  url?: string;
  repo?: string;
  /** Screenshot base name in /public/images/projects (…-full, -hero, -hero-sm, -mobile). */
  shot?: string;
  /** The client's brand colour, used as a soft tint behind the preview. */
  accent: string;
}

const domain = (url: string) => url.replace(/^https?:\/\//, "").replace(/\/$/, "");
export const displayUrl = domain;

/** Large, alternating showcase rows. */
export const featured: Project[] = [
  {
    slug: "rocky-tech",
    name: "Rocky Tech",
    kind: "My business · Website & lead system",
    status: "live",
    statusLabel: "Live",
    summary:
      "The website for my technology business. Instead of a generic contact form, visitors build a package: they pick their business type from 42 options, describe where they are today, and get tailored recommendations before sending their details.",
    role: "Founder: brand, design, development and deployment",
    features: [
      "Three-step package builder with recommendation logic across 42 business types",
      "Progress mirrored in the URL and saved in the browser, so returning visitors pick up where they left off",
      "Contact API with server-side validation, spam checks and email delivery through Resend",
      "Statically generated service and case-study pages, each with its own SEO metadata",
      "Generated sitemap, Open Graph images, app icons and custom error pages",
    ],
    stack: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS 4", "Motion", "Resend", "Netlify"],
    url: "https://rockytech.ca",
    shot: "rockytech",
    accent: "#3dd6c6",
  },
  {
    slug: "abc-auto",
    name: "ABC Auto Repair, Body & Sales",
    kind: "Client project · Full-stack business system",
    status: "live",
    statusLabel: "Live",
    summary:
      "A website for a Grande Prairie repair shop, body shop and used-vehicle dealer, with a vehicle inventory the staff manage themselves. It runs entirely on Cloudflare: a React front end, a Hono API on Workers, a D1 database and R2 photo storage.",
    role: "Full-stack developer: front end, API, database and deployment",
    features: [
      "Vehicle marketplace backed by a D1 (SQLite) database, browsable by make, type and budget",
      "Staff admin page to add, edit and mark vehicles sold, save listings as drafts, and upload photos to R2",
      "Password sign-in with HMAC-protected session tokens, constant-time checks and rate-limited attempts",
      "Service booking that asks pre-screening questions first, then passes the answers to the booking widget",
      "Reviews page and local search setup: Google Business Profile, Search Console, Google Analytics and Google Ads conversion tracking",
      "Versioned SQL migrations and a dedicated page for every service",
    ],
    stack: ["React 19", "TypeScript", "Vite", "React Router", "Hono", "Cloudflare Workers", "D1", "R2"],
    url: "https://abcautorepair.ca",
    shot: "abc",
    accent: "#fbd40c",
  },
  {
    slug: "true-value-mattress",
    name: "True Value Mattress",
    kind: "Client project · Booking system & admin portal",
    status: "live",
    statusLabel: "Live",
    summary:
      "A calm, by-appointment website for a Grande Prairie mattress boutique. Every sale starts with a consultation, so the core of the build is a booking system the owner runs from a private admin portal.",
    role: "Full-stack developer",
    features: [
      "Three-step booking (details, date and time, sleep preferences) that only offers open time slots",
      "Password-protected admin portal to manage bookings and contact messages",
      "Signed, expiring admin cookies (SameSite=Strict) checked on every admin action",
      "Email confirmations through Resend and a text alert to the owner through Twilio for each new booking",
      "Server-side validation with Zod, with bookings stored in PostgreSQL",
    ],
    stack: ["Next.js 16", "TypeScript", "Tailwind CSS 4", "Framer Motion", "PostgreSQL", "Zod", "Resend", "Twilio"],
    url: "https://tvmba.ca",
    shot: "tvm",
    accent: "#d6b46a",
  },
  {
    slug: "ace-of-war",
    name: "Ace of War",
    kind: "Client project · Booking & operations system",
    status: "live",
    statusLabel: "Live",
    summary:
      "A website and booking system for a tactical laser tag arena in Grande Prairie. Bookings sync with Google Calendar and are managed from a custom admin portal, and party packs, their biggest-ticket offer, now sell online.",
    role: "Designed the website; built the booking system and admin portal",
    features: [
      "Custom booking system built on the Google Calendar API",
      "Admin portal for managing bookings and customer records",
      "Upsell steps in the booking flow and a calendar with day-of-week pricing",
      "Party packs bookable online for the first time",
      "AI email agent that answers availability questions and books or updates events",
    ],
    stack: ["React", "TypeScript", "Tailwind CSS", "Shadcn UI", "PostgreSQL", "Google Calendar API"],
    url: "https://aceofwar.com",
    shot: "aceofwar",
    accent: "#e01b1b",
  },
  {
    slug: "paddle-club",
    name: "The Paddle Club",
    kind: "Website redesign · Front-end build",
    status: "preview",
    statusLabel: "Front-end preview",
    statusNote: "Booking UI is complete and ready to connect to the club's CourtReserve system",
    summary:
      "A redesign for Grande Prairie's indoor social sports club: pickleball, golf simulators, interactive darts and a full kitchen and bar. Every page leads into a guided booking flow, so getting from browsing to a booked court takes a few taps.",
    role: "Designer and front-end developer",
    features: [
      "Four-step booking flow: experience, date and time, details, review",
      "Deep links that open booking with the right experience already selected",
      "Membership tiers with a savings calculator and side-by-side comparison",
      "Live open/closed status worked out from the club's hours",
      "Animated intro and smooth page transitions",
    ],
    stack: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS 4", "Motion"],
    url: "https://thepaddlegp.netlify.app",
    shot: "paddle",
    accent: "#8fdc5a",
  },
];

/** Smaller cards: more websites, client and preview builds. */
export const more: Project[] = [
  {
    slug: "koolios",
    name: "Koolios",
    kind: "Client project · Brand website",
    status: "live",
    statusLabel: "Live",
    summary:
      "A website for a Grande Prairie rolled ice cream shop with a following online, built to feel as playful as the brand.",
    role: "Designer and developer",
    features: [
      "Flip-card flavour boards and a build-your-own guide",
      "Hidden-menu campaign: clues across the site lead to a password that unlocks a secret menu",
      "Pages for catering and the food truck",
    ],
    stack: ["HTML", "CSS", "JavaScript", "Lenis"],
    url: "https://kooliosofficial.com",
    shot: "koolios",
    accent: "#c4544c",
  },
  {
    slug: "riverlot",
    name: "Riverlot Property Management",
    kind: "Property management website",
    status: "preview",
    statusLabel: "Preview",
    statusNote: "Contact form not connected yet",
    summary:
      "A site for an Edmonton property manager that answers a landlord's first question: what could my place rent for?",
    role: "Designer and developer",
    features: [
      "Interactive rent estimator: neighbourhood, home type, bedrooms and extras give a rent range, fee and owner's net",
      "Pricing plans, rental listings and tenant information",
      "Rental-analysis request form",
    ],
    stack: ["HTML", "CSS", "JavaScript"],
    url: "https://riverlotyeg.shop",
    shot: "riverlot",
    accent: "#8fd0c0",
  },
  {
    slug: "wapiti-ridge",
    name: "Wapiti Ridge Contracting",
    kind: "Contractor website",
    status: "preview",
    statusLabel: "Preview",
    statusNote: "Quote form not connected yet",
    summary: "A site for a Peace Region general contractor, built around one goal: getting a site visit booked.",
    role: "Designer and developer",
    features: [
      "Service cards with typical timelines and starting prices",
      "Project job board, four-step process and service-area breakdown",
      "Multi-field quote request form",
    ],
    stack: ["HTML", "CSS", "JavaScript"],
    url: "https://wapitirigde.info",
    shot: "wapiti",
    accent: "#f1c232",
  },
  {
    slug: "eightcount",
    name: "Eightcount Dance + Fitness",
    kind: "Pre-launch website",
    status: "preview",
    statusLabel: "Pre-launch",
    statusNote: "Waitlist form not connected yet",
    summary:
      "A pre-launch site for a Calgary dance and fitness club, designed to fill founding memberships before the doors open.",
    role: "Designer and developer",
    features: [
      "Live countdown to opening day",
      "Founding-membership tiers with a spots-remaining tracker",
      "Class formats, opening timeline, FAQ and waitlist sign-up",
    ],
    stack: ["HTML", "CSS", "JavaScript"],
    url: "https://eighcountyyc.info",
    shot: "eightcount",
    accent: "#4a50ff",
  },
  {
    slug: "blue-sky",
    name: "Blue Sky RV Park",
    kind: "Course project, now a live site",
    status: "live",
    statusLabel: "Live",
    summary:
      "Started as a web development course project and became the live website for an RV park just outside Grande Prairie.",
    role: "Designer and developer",
    features: [
      "Pages for rates, park rules, FAQs, gallery and contact",
      "Daily, weekly and monthly pricing at a glance",
      "Mobile-first, responsive layout",
    ],
    stack: ["Next.js", "React", "Netlify"],
    url: "https://rvgp.netlify.app",
    shot: "bluesky",
    accent: "#5aa7d8",
  },
];

/** Engineering depth: open source and coursework. Computer architecture has its own showcase below. */
export const engineering: Project[] = [
  {
    slug: "salon-booking-platform",
    name: "Barbershop & Salon Booking Platform",
    kind: "Full-stack platform · Open source",
    status: "unreleased",
    statusLabel: "Built, not launched",
    summary:
      "A complete booking platform and staff dashboard for a Grande Prairie barbershop and salon, built on Node's built-in HTTP server and SQLite with zero runtime dependencies.",
    role: "Sole developer",
    features: [
      "Availability-aware booking that prevents double bookings",
      "Email confirmations, .ics calendar files and self-service cancellation links",
      "Dashboard with day and week views, customers, services, stylists, hours and blocked time",
      "Owner and staff roles, scrypt password hashing and CSRF protection",
      "49 unit and API tests",
    ],
    stack: ["Node.js", "SQLite", "JavaScript", "Playwright", "axe-core"],
    repo: "https://github.com/mansajandeep-netizen/Brothers-barber",
    accent: "#3d6dff",
  },
  {
    slug: "ai-search-agents",
    name: "AI Search Agents",
    kind: "AI coursework · Open source",
    status: "coursework",
    statusLabel: "Coursework",
    summary:
      "Pac-Man agents that plan a route through every food dot using A*, IDA* and RBFS, with a Streamlit app that runs them side by side.",
    role: "Coursework (CS3220)",
    features: [
      "Admissible maze-cost heuristic for an uneven step-cost model",
      "Exact costs with Dijkstra and a brute-force optimal order for comparison",
      "Interactive route graphs with pyvis; fixed two bugs in the starter code",
    ],
    stack: ["Python", "Streamlit", "Jupyter", "matplotlib", "pyvis"],
    repo: "https://github.com/mansajandeep-netizen/AI-Projects",
    accent: "#3d6dff",
  },
];

export const liveSiteCount = [...featured, ...more].filter((p) => p.url).length;

/** Computer architecture coursework, shown with the real circuits exported from the lab files. */
export const architecture = {
  name: "Computer Architecture",
  kind: "Diploma coursework",
  summary:
    "Nine labs that build a working computer from logic gates up, in the Digital simulator and on breadboards in Tinkercad. The circuits here are exported straight from my lab files.",
  features: [
    "Comparators and decoders wired from individual gates",
    "Latches, flip-flops, registers and a decoder-addressed memory block",
    "A 32-bit ALU and a single-cycle CPU programmed in RISC-V assembly",
    "A CPU simulator written in Java",
  ],
  stack: ["Digital logic", "RISC-V Assembly", "Java", "Digital simulator", "Tinkercad"],
  labs: [
    {
      id: "comparator",
      lab: "Lab 2",
      name: "Comparator",
      text: "Compares two 2-bit numbers, AB and CD, and signals greater than, equal to or less than.",
    },
    {
      id: "decoder",
      lab: "Lab 5",
      name: "Decoder",
      text: "A gate-level decoder that lights the right segments of a 7-segment display.",
    },
    {
      id: "flip-flop",
      lab: "Lab 7",
      name: "Flip-flop",
      text: "An edge-triggered master-slave flip-flop made from two gated D latches.",
    },
    {
      id: "memory",
      lab: "Lab 8",
      name: "Memory",
      text: "A memory block of four 4-bit registers, with the address chosen through a decoder.",
    },
    {
      id: "alu",
      lab: "Lab 9",
      name: "ALU",
      text: "A 32-bit ALU that combines AND, OR and an adder, with a multiplexer picking the operation.",
    },
    {
      id: "cpu",
      lab: "Lab 9",
      name: "CPU",
      text: "A single-cycle CPU: program counter, instruction ROM, register file, ALU, data RAM and sign extension, with an LED matrix for output.",
    },
  ],
};
