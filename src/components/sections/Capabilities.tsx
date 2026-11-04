import { CodeBlock } from "@/components/hero/CodeLines";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { Spotlight } from "@/components/motion/Tilt";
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
      <span className="grid size-5 shrink-0 place-items-center rounded-full bg-signal/15 text-signal" aria-hidden="true">
        <Icon name="check" size={12} strokeWidth={2.8} />
      </span>
    );
  if (status === "built")
    return (
      <span className="grid size-5 shrink-0 place-items-center rounded-full border border-accent/50 text-accent-text" aria-hidden="true">
        <span className="size-1.5 rounded-full bg-current" />
      </span>
    );
  return <span className="size-5 shrink-0 rounded-full border border-dashed border-amber/70" aria-hidden="true" />;
}

export function Capabilities() {
  const legend: CapabilityStatus[] = ["shipped", "built", "offered"];
  return (
    <section id="capabilities" className="section overflow-x-clip">
      <div className="container-x">
        <SectionHeading
          kicker="Beyond the website"
          align="split"
          title={[{ text: "The systems behind" }, { text: "the storefront.", accent: true }]}
          intro="Booking, sign-in, dashboards and notifications are where a business website earns its keep. Here's what I've shipped in live projects, what's built and waiting to launch, and what Rocky Tech offers for new builds."
        />

        <Reveal className="mt-12 flex flex-wrap gap-x-8 gap-y-3 rounded-2xl border border-line bg-surface/50 px-5 py-4">
          {legend.map((s) => (
            <span key={s} className="inline-flex items-center gap-2.5 text-sm text-fg-2">
              <StatusMark status={s} />
              <span className="font-medium text-fg">{capabilityStatusLabel[s]}</span>
              <span className="text-muted">{capabilityStatusHelp[s]}</span>
            </span>
          ))}
        </Reveal>

        <Stagger className="mt-6 grid gap-4 lg:grid-cols-2" stagger={0.08}>
          {capabilities.map((group) => (
            <StaggerItem key={group.id} className="h-full min-w-0">
              <Spotlight className="card h-full p-7 sm:p-9">
                <div className="flex h-full flex-col">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <span className="grid size-12 place-items-center rounded-2xl border border-line bg-accent-soft text-accent-text shadow-[0_0_32px_-8px_var(--accent-glow)]">
                        <Icon name={group.icon} size={21} />
                      </span>
                      <h3 className="mt-6 text-2xl font-semibold text-fg">{group.title}</h3>
                      <p className="mt-2 max-w-md leading-relaxed text-muted">{group.intro}</p>
                    </div>
                  </div>
                  <ul className="mt-7 divide-y divide-line border-t border-line">
                    {group.items.map((item) => (
                      <li key={item.label} className="flex items-center gap-3 py-3.5">
                        <StatusMark status={item.status} />
                        <span className="sr-only">{capabilityStatusLabel[item.status]}:</span>
                        <span className="flex-1 text-[15px] text-fg">{item.label}</span>
                        <span className="hidden text-right font-mono text-[11px] text-muted sm:block">
                          {item.where ?? capabilityStatusLabel[item.status]}
                        </span>
                      </li>
                    ))}
                  </ul>
                  {group.id === "auth" && (
                    <div className="mt-6 overflow-hidden rounded-2xl border border-line bg-bg/60">
                      <p className="border-b border-line px-4 py-2 font-mono text-[11px] text-muted">Simplified from ABC Auto&apos;s admin sign-in</p>
                      <CodeBlock lines={SNIPPET} className="px-4 py-3" />
                    </div>
                  )}
                  {group.id === "payments" && (
                    <p className="mt-auto pt-7 text-sm leading-relaxed text-muted">
                      Rocky Tech&apos;s packages include online stores with secure checkout, booking deposits and online
                      invoicing. I&apos;ll add projects here as they ship.
                    </p>
                  )}
                </div>
              </Spotlight>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
