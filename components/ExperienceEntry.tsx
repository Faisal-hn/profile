import type { Experience } from "@/lib/content/experience";
import { panel } from "./ui";

export function ExperienceEntry({ role }: { role: Experience }) {
  return (
    <article className={`${panel} px-[clamp(20px,3.4vw,36px)] py-8`}>
      <div className="flex flex-wrap items-baseline justify-between gap-x-4">
        <h2 className="text-2xl font-semibold tracking-[-0.02em]">{role.company}</h2>
        <span className="text-muted">
          {role.start} to {role.end === "Present" ? "now" : role.end}
        </span>
      </div>
      <p className="text-muted">
        {role.role}, {role.location}
      </p>
      {role.promoted && role.previousRole && (
        <p className="text-[15px] text-faint">
          Promoted from {role.previousRole} in {role.promoted}
        </p>
      )}
      <ul className="mt-5 list-disc space-y-3 pl-5 marker:text-strong">
        {role.bullets.map((bullet) => (
          <li key={bullet}>{bullet}</li>
        ))}
      </ul>
      <p className="mt-6 border-t border-border pt-5 text-[15px] text-faint">
        {role.tech}
      </p>
    </article>
  );
}
