/**
 * Technical expertise, grouped. Only tools used in real projects, coursework or work are listed,
 * and each group names where it was used.
 */
export type ExpertiseIcon = "layout" | "server" | "database" | "cpu" | "briefcase" | "wrench";

export interface ExpertiseGroup {
  id: string;
  title: string;
  icon: ExpertiseIcon;
  blurb: string;
  skills: string[];
  usedIn: string[];
}

export const expertise: ExpertiseGroup[] = [
  {
    id: "frontend",
    title: "Frontend development",
    icon: "layout",
    blurb: "Fast, responsive interfaces that work on the phone in a customer's hand, not just on a desktop.",
    skills: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "TypeScript",
      "React",
      "Next.js (App Router)",
      "Tailwind CSS",
      "Shadcn UI",
      "Motion / Framer Motion",
      "Vite",
      "Responsive & accessible UI",
    ],
    usedIn: ["Rocky Tech", "True Value Mattress", "The Paddle Club", "ABC Auto"],
  },
  {
    id: "backend",
    title: "Backend & APIs",
    icon: "server",
    blurb: "The part customers never see: APIs, sign-in, validation and the integrations that do the work.",
    skills: [
      "Node.js",
      "REST APIs",
      "Next.js route handlers",
      "Hono",
      "Cloudflare Workers",
      "Django",
      "Authentication & sessions",
      "Zod validation",
      "Google Calendar API",
    ],
    usedIn: ["ABC Auto", "True Value Mattress", "Ace of War", "Salon booking platform"],
  },
  {
    id: "data",
    title: "Databases & infrastructure",
    icon: "database",
    blurb: "Data models that hold up, and deployments that stay up, on hosting that fits the budget.",
    skills: [
      "PostgreSQL",
      "SQL",
      "SQLite / Cloudflare D1",
      "Database design",
      "Schema migrations",
      "Cloudflare R2 storage",
      "Netlify",
      "Cloudflare",
      "Custom domains & DNS",
    ],
    usedIn: ["ABC Auto", "True Value Mattress", "Ace of War", "Rocky Tech"],
  },
  {
    id: "cs",
    title: "Programming & computer science",
    icon: "cpu",
    blurb: "The fundamentals from my diploma, from search algorithms down to the logic gate.",
    skills: [
      "Java",
      "Python",
      "C++",
      "RISC-V Assembly",
      "Object-oriented programming",
      "Data structures & algorithms",
      "Search algorithms (A*, IDA*, RBFS)",
      "Digital logic & computer architecture",
    ],
    usedIn: ["AI search agents", "Computer architecture labs", "Java CPU simulator"],
  },
  {
    id: "business",
    title: "Business & web integrations",
    icon: "briefcase",
    blurb: "Features that change how a business runs day to day, not just how it looks online.",
    skills: [
      "Online booking systems",
      "Admin dashboards",
      "Inventory & listings management",
      "Email notifications (Resend)",
      "SMS alerts (Twilio)",
      "Multi-step lead forms",
      "Third-party widget integration",
    ],
    usedIn: ["Ace of War", "True Value Mattress", "ABC Auto", "Rocky Tech"],
  },
  {
    id: "tools",
    title: "Tools & systems",
    icon: "wrench",
    blurb: "The everyday toolkit, plus the IT support side of the job.",
    skills: [
      "Git & GitHub",
      "VS Code / Visual Studio",
      "PowerShell",
      "Windows & Linux",
      "Playwright testing",
      "Hardware & software troubleshooting",
      "Router & Wi-Fi setup",
    ],
    usedIn: ["Elevate GP", "Rocky Tech", "Coursework"],
  },
];
