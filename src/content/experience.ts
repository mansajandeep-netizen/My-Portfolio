/**
 * Experience and education, taken from the resume. Keep non-technical roles described plainly.
 */
export interface Role {
  title: string;
  org: string;
  dates: string;
  location?: string;
  current?: boolean;
  points: string[];
  tags?: string[];
}

export const mainRoles: Role[] = [
  {
    title: "Founder",
    org: "Rocky Tech",
    dates: "Current",
    location: "Grande Prairie, AB",
    current: true,
    points: [
      "Started my own technology business after leaving Elevate GP, offering websites, custom software, AI integration and IT support to local businesses.",
      "Scope, design, build and deploy client projects, then maintain and support them after launch.",
      "Built the company website, including a three-step package builder and a validated, spam-protected contact pipeline.",
    ],
    tags: ["Next.js", "TypeScript", "Client work", "Business operations"],
  },
  {
    title: "Full Stack Developer & IT Support",
    org: "Elevate GP",
    dates: "July 2025 to September 2026",
    location: "Grande Prairie, AB",
    points: [
      "Built, deployed and maintained business systems for clients, including booking systems with admin portals and PostgreSQL databases (aceofwar.com, tvmba.ca).",
      "Built a custom booking system on the Google Calendar API with an admin portal for managing bookings.",
      "Debugged and resolved issues across front-end, back-end and database layers.",
      "Diagnosed hardware and software problems, set up computers, routers and Wi-Fi, and supported clients by phone and in person.",
    ],
    tags: ["Next.js", "TypeScript", "Django", "PostgreSQL", "IT support"],
  },
];

export const otherRoles: Role[] = [
  {
    title: "Reliability Support Worker",
    org: "Weyerhaeuser",
    dates: "Since June 2024",
    current: true,
    points: [
      "General labourer following safety procedures and schedules, and communicating with supervisors and team members to stay on track, in a high-paced industrial sawmill setting.",
    ],
  },
  {
    title: "Parks Labourer (Arborist Support)",
    org: "City of Grande Prairie",
    dates: "Summers 2025 & 2026",
    points: ["Assisted arborists with tree trimming, brush cleanup and equipment operation, and maintained public parks and trails."],
  },
  {
    title: "Sales Associate",
    org: "London Drugs",
    dates: "Feb to Aug 2024",
    points: ["Provided customer service and product information, in person and by phone."],
  },
];

export const education = {
  credential: "Diploma, Computer Systems Technology",
  school: "Northwestern Polytechnic",
  location: "Grande Prairie, AB",
  dates: "Jan 2024 to Dec 2026 (expected)",
  highlights: [
    "Built a computer from logic gates up across nine computer architecture labs, ending with a single-cycle CPU running RISC-V assembly.",
    "Wrote a CPU simulator in Java.",
    "Implemented A*, IDA* and RBFS search agents in Python for AI coursework.",
    "Networking labs, including router and Wi-Fi setup and network cabling.",
    "Took a course project further and launched it as a live website for a local RV park.",
  ],
};
