/**
 * Personal details and links. Anything set to null is hidden on the site.
 */
export const site = {
  name: "Mansajandeep Singh",
  shortName: "Mansajandeep",
  initials: "MS",
  url: "https://mansajanportfolio.netlify.app",
  title: "Mansajandeep Singh | Software Developer & Founder of Rocky Tech",
  description:
    "Software developer and founder of Rocky Tech in Grande Prairie, Alberta. I build websites, booking systems, admin dashboards and custom software for real businesses.",
  location: "Grande Prairie, Alberta",
  roles: ["Full-Stack Web Developer", "Software Developer", "Founder, Rocky Tech"],
  availability: "Open to developer roles and new client projects",
  email: "mansajandeeps@gmail.com",
  phone: { display: "587-202-7997", href: "tel:+15872027997" },
  github: "https://github.com/mansajandeep-netizen",
  /** Shown in the contact section, footer and structured data. Set to null to hide it. */
  linkedin: "https://www.linkedin.com/in/mansajandeep-dhillon-bab1963a6/" as string | null,
  resume: "/assets/Mansajandeep-Singh-Resume.pdf",
  rockyTech: {
    name: "Rocky Tech",
    url: "https://rockytech.ca",
    buildUrl: "https://rockytech.ca/build",
    email: "support@rockytech.ca",
    founded: 2026,
  },
} as const;

export const nav = [
  { id: "about", label: "About" },
  { id: "work", label: "Work" },
  { id: "expertise", label: "Expertise" },
  { id: "rocky-tech", label: "Rocky Tech" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
] as const;
