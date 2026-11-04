import type { IconName } from "@/components/ui/Icon";

/** Rocky Tech services, matching what rockytech.ca offers. */
export const rockyTechServices: { icon: IconName; title: string; text: string }[] = [
  { icon: "globe", title: "Website design & development", text: "Fast, responsive business websites that build trust." },
  { icon: "code", title: "Custom business software", text: "Internal tools and web apps built around how you work." },
  { icon: "calendar", title: "Booking & appointment systems", text: "Live availability, confirmations and reminders." },
  { icon: "cart", title: "E-commerce & online payments", text: "Online stores, secure checkout, deposits and invoicing." },
  { icon: "dashboard", title: "Business dashboards", text: "Admin portals and your key numbers in one place." },
  { icon: "sparkles", title: "AI integration & automation", text: "Automations that take repetitive work off your plate." },
  { icon: "gauge", title: "Website maintenance", text: "Updates, monitoring and speed improvements." },
  { icon: "headset", title: "IT support & computer setup", text: "Troubleshooting, setup and support, in person or by phone." },
];

/** Real businesses with live work, as listed on rockytech.ca. */
export const rockyTechClients = ["Ace of War", "ABC Auto", "Koolios", "True Value Mattress"];
