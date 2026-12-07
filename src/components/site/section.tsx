import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export function Section({
  id,
  tone = "plain",
  children,
  className,
}: {
  id?: string;
  tone?: "plain" | "tint" | "dark";
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      id={id}
      className={cn("site-section", tone === "tint" && "site-section-tint", tone === "dark" && "site-section-dark", className)}
    >
      <div className="site-container">{children}</div>
    </section>
  );
}

export function SectionHead({
  eyebrow,
  title,
  lead,
  center = false,
}: {
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  center?: boolean;
}) {
  return (
    <div className={cn("section-head reveal", center && "section-head-center")}>
      <span className="eyebrow">{eyebrow}</span>
      <h2 className="h1">{title}</h2>
      {lead ? <p className="lead">{lead}</p> : null}
    </div>
  );
}

export function FeatureList({ items }: { items: { icon: ReactNode; title: string; text: string }[] }) {
  return (
    <ul className="feature-list">
      {items.map((it) => (
        <li key={it.title}>
          <span className="feature-icon" aria-hidden="true">
            {it.icon}
          </span>
          <div>
            <strong>{it.title}</strong>
            <p>{it.text}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
