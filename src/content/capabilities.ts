/**
 * Advanced capabilities, each marked honestly:
 *  - shipped:  running in a live project (named in `where`)
 *  - built:    implemented in a public codebase that hasn't launched yet
 *  - offered:  a Rocky Tech service for new projects, not yet shipped in a project shown here
 */
export type CapabilityStatus = "shipped" | "built" | "offered";

export const capabilityStatusLabel: Record<CapabilityStatus, string> = {
  shipped: "Shipped",
  built: "Built",
  offered: "Via Rocky Tech",
};

export const capabilityStatusHelp: Record<CapabilityStatus, string> = {
  shipped: "Running in a live project",
  built: "Built in a public codebase, not yet launched",
  offered: "Offered for new Rocky Tech projects",
};

export type CapabilityIcon = "card" | "shield" | "dashboard" | "calendar";

export interface CapabilityItem {
  label: string;
  status: CapabilityStatus;
  where?: string;
}

export interface CapabilityGroup {
  id: string;
  title: string;
  icon: CapabilityIcon;
  intro: string;
  items: CapabilityItem[];
}

export const capabilities: CapabilityGroup[] = [
  {
    id: "auth",
    title: "Authentication & security",
    icon: "shield",
    intro: "Admin areas that stay locked: they fail closed until a strong password is set.",
    items: [
      { label: "Password-protected admin routes", status: "shipped", where: "ABC Auto · True Value Mattress" },
      { label: "Signed, expiring session cookies", status: "shipped", where: "ABC Auto · True Value Mattress" },
      { label: "Constant-time password checks", status: "shipped", where: "ABC Auto · True Value Mattress" },
      { label: "Rate-limited sign-in attempts", status: "shipped", where: "ABC Auto" },
      { label: "Server-side input validation", status: "shipped", where: "True Value Mattress · Rocky Tech" },
      { label: "Salted scrypt password hashing", status: "built", where: "Salon booking platform" },
      { label: "Owner and staff roles", status: "built", where: "Salon booking platform" },
      { label: "CSRF protection", status: "built", where: "Salon booking platform" },
    ],
  },
  {
    id: "dashboards",
    title: "Admin dashboards",
    icon: "dashboard",
    intro: "Owners update their own business without calling a developer.",
    items: [
      { label: "Booking management", status: "shipped", where: "Ace of War · True Value Mattress" },
      { label: "Inventory management with drafts and photo uploads", status: "shipped", where: "ABC Auto" },
      { label: "Customer records", status: "shipped", where: "Ace of War" },
      { label: "Contact message inbox", status: "shipped", where: "True Value Mattress" },
      { label: "Services, staff, hours and blocked time", status: "built", where: "Salon booking platform" },
      { label: "Business analytics dashboards", status: "offered" },
    ],
  },
  {
    id: "systems",
    title: "Business systems",
    icon: "calendar",
    intro: "Scheduling and notifications that run on their own once they're set up.",
    items: [
      { label: "Online appointment booking", status: "shipped", where: "True Value Mattress · Ace of War" },
      { label: "Bookings synced with Google Calendar", status: "shipped", where: "Ace of War" },
      { label: "Email confirmations and SMS alerts", status: "shipped", where: "True Value Mattress" },
      { label: "Pre-screening booking questions", status: "shipped", where: "ABC Auto" },
      { label: "Database-driven vehicle listings", status: "shipped", where: "ABC Auto" },
      { label: "Calendar invites and self-service cancellation", status: "built", where: "Salon booking platform" },
    ],
  },
  {
    id: "payments",
    title: "Payment integrations",
    icon: "card",
    intro: "Not yet shipped in a project shown here, and offered for new builds through Rocky Tech.",
    items: [
      { label: "Payment gateway integration", status: "offered" },
      { label: "Secure checkout workflows", status: "offered" },
      { label: "Deposits and prepaid bookings", status: "offered" },
      { label: "Online invoicing and payments", status: "offered" },
    ],
  },
];
