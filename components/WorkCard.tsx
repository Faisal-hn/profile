import type { ReactNode } from "react";
import { textLink } from "./ui";

export function WorkCard({
  title,
  description,
  tech,
  href,
  visual,
  className = "",
}: {
  title: string;
  description: string;
  tech?: string;
  href?: string;
  visual?: ReactNode;
  className?: string;
}) {
  return (
    <article
      className={`flex min-w-0 flex-col overflow-hidden rounded-[18px] border border-border bg-card ${className}`}
    >
      {visual && (
        <div className="flex min-h-[230px] flex-1 flex-col justify-center border-b border-border bg-art p-[clamp(18px,2.6vw,30px)]">
          {visual}
        </div>
      )}
      <div className="px-[clamp(18px,2.6vw,26px)] pb-[26px] pt-[22px]">
        <h3 className="mb-1.5 text-xl font-semibold leading-snug">{title}</h3>
        <p className="text-muted">{description}</p>
        {tech && <p className="mt-2.5 text-[15px] text-faint">{tech}</p>}
        {href && (
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className={`mt-2.5 inline-block text-base ${textLink}`}
          >
            View on GitHub
          </a>
        )}
      </div>
    </article>
  );
}
