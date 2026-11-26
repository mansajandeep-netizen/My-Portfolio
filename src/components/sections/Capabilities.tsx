import { CodeBlock } from "@/components/hero/CodeLines";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  capabilities,
  capabilityStatusHelp,
  capabilityStatusLabel,
  type CapabilityStatus,
} from "@/content/capabilities";

const SNIPPET = [
  "// Compare hashes in constant time, so a wrong",
  "// guess takes as long as a right one",
  "const [a, b] = await Promise.all(",
  "  [given, password].map((t) => sha256(t)))",
  "return crypto.subtle.timingSafeEqual(a, b)",
];

function StatusMark({ status }: { status: CapabilityStatus }) {
  if (status === "shipped")
    return (
      <span className="grid size-5 shrink-0 place-items-center rounded-full bg-signal text-white" aria-hidden="true">
        <Icon name="check" size={12} strokeWidth={3} />
      </span>
    );
  if (status === "built")
    return (
      <span className="grid size-5 shrink-0 place-items-center rounded-full border-2 border-blue" aria-hidden="true">
        <span className="size-1.5 rounded-full bg-blue" />
      </span>
    );
  return <span className="size-5 shrink-0 rounded-full border-2 border-dashed border-lavender/70" aria-hidden="true" />;
}

export function Capabilities() {
  const legend: CapabilityStatus[] = ["shipped", "built", "offered"];
  return (
    <section id="capabilities" className="page-section section bg-lavender-tint overflow-x-clip">
      <div className="container-x">
        <SectionHeading
          align="split"
          title="Behind the website"
          intro="Booking, sign-in, dashboards and notifications are where a business website earns its keep. Here's what's running in live projects, what's built but not launched yet, and what Rocky Tech offers for new builds."
        />

        <Reveal className="mt-12 flex flex-wrap gap-x-8 gap-y-3">
          {legend.map((s) => (
            <span key={s} className="inline-flex items-center gap-2.5 text-[15px] text-fg-2">
              <StatusMark status={s} />
              <span className="font-semibold text-fg">{capabilityStatusLabel[s]}</span>
              <span className="text-muted">{capabilityStatusHelp[s]}</span>
            </span>
          ))}
        </Reveal>

        <Stagger className="mt-8 grid gap-5 lg:grid-cols-2" stagger={0.07}>
          {capabilities.map((group) => (
            <StaggerItem key={group.id} className="h-full min-w-0">
              <div className="card lift flex h-full flex-col p-6 sm:p-8">
                <h3 className="display text-[1.75rem] leading-tight text-fg">{group.title}</h3>
                <p className="mt-2 max-w-md leading-relaxed text-fg-2">{group.intro}</p>
                <ul className="mt-6 divide-y divide-line border-t border-line">
                  {group.items.map((item) => (
                    <li key={item.label} className="flex items-center gap-3 py-3">
                      <StatusMark status={item.status} />
                      <span className="sr-only">{capabilityStatusLabel[item.status]}:</span>
                      <span className="flex-1 text-[15px] text-fg">{item.label}</span>
                      <span className="hidden text-right text-sm text-muted sm:block">
                        {item.where ?? capabilityStatusLabel[item.status]}
                      </span>
                    </li>
                  ))}
                </ul>
                {group.id === "auth" && (
                  <div className="mt-6 overflow-hidden rounded-md border border-line bg-surface-2">
                    <p className="border-b border-line px-4 py-2 text-sm text-muted">Simplified from ABC Auto&apos;s admin sign-in</p>
                    <CodeBlock lines={SNIPPET} className="px-4 py-3" />
                  </div>
                )}
                {group.id === "payments" && (
                  <p className="mt-auto pt-6 text-[15px] leading-relaxed text-muted">
                    Rocky Tech&apos;s packages include online stores with secure checkout, booking deposits and online
                    invoicing. I&apos;ll add projects here as they ship.
                  </p>
                )}
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
