import Link from "next/link";
import type { ReactNode } from "react";

/** Renders "[words]" inside a heading as a highlighted chip. */
export function ChipText({ text, icon }: { text: string; icon?: ReactNode }) {
  const parts = text.split(/(\[[^\]]+\][.,?]?)/);
  return (
    <>
      {parts.map((part, i) => {
        const match = part.match(/^\[([^\]]+)\]([.,?]?)$/);
        if (!match) return part;
        return (
          <span key={i} className="whitespace-nowrap">
            <span className="inline-block rounded-[0.24em] border border-border bg-chip px-[0.24em] pb-[0.06em] leading-[1.2]">
              {icon}
              {match[1]}
            </span>
            {match[2]}
          </span>
        );
      })}
    </>
  );
}

export function Section({
  id,
  title,
  intro,
  children,
}: {
  id: string;
  title: string;
  intro: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="mx-auto max-w-[1140px] px-6 pt-20 sm:pt-[104px]">
      <h2 className="text-balance text-center text-[clamp(32px,4.4vw,50px)] font-semibold leading-tight tracking-[-0.03em]">
        <ChipText text={title} />
      </h2>
      <p className="mx-auto mb-11 mt-3.5 max-w-[56ch] text-balance text-center text-[19px] text-muted">
        {intro}
      </p>
      {children}
    </section>
  );
}

export function ButtonLink({
  href,
  primary = false,
  children,
}: {
  href: string;
  primary?: boolean;
  children: ReactNode;
}) {
  const className = `rounded-[10px] border px-6 py-3 transition-opacity hover:opacity-85 ${
    primary
      ? "border-foreground bg-foreground font-semibold text-background hover:text-background"
      : "border-strong font-medium text-foreground hover:text-foreground"
  }`;
  return href.startsWith("/") ? (
    <Link href={href} className={className}>
      {children}
    </Link>
  ) : (
    <a href={href} className={className}>
      {children}
    </a>
  );
}

export const textLink =
  "text-accent underline decoration-1 underline-offset-4 transition-colors hover:text-foreground";

/** Narrow page body with a title, used by every page except the homepage. */
export function Page({
  title,
  intro,
  wide = false,
  children,
}: {
  title: string;
  intro?: string;
  wide?: boolean;
  children: ReactNode;
}) {
  return (
    <div
      className={`animate-fade-up mx-auto px-6 pt-12 sm:pt-16 ${wide ? "max-w-[1140px]" : "max-w-[820px]"}`}
    >
      <h1 className="text-balance text-[clamp(34px,5vw,50px)] font-semibold leading-tight tracking-[-0.03em]">
        {title}
      </h1>
      {intro && <p className="mt-3 max-w-[60ch] text-[19px] text-muted">{intro}</p>}
      <div className="mt-10">{children}</div>
    </div>
  );
}

export function PageHeading({ children }: { children: ReactNode }) {
  return (
    <h2 className="mb-4 mt-14 text-2xl font-semibold tracking-[-0.02em] first:mt-0">
      {children}
    </h2>
  );
}

export const panel = "rounded-[18px] border border-border bg-card";

export function formatDate(date: string, month: "short" | "long" = "short") {
  return new Date(date + "T00:00:00").toLocaleDateString("en-US", {
    year: "numeric",
    month,
    day: "numeric",
  });
}
