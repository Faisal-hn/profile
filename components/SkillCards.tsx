import { getSkillsByArea } from "@/lib/content/skills";
import { panel } from "./ui";

export function SkillCards() {
  return (
    <div className="grid gap-5 lg:grid-cols-[1.45fr_1fr]">
      {getSkillsByArea().map(({ area, groups }) => (
        <article
          key={area}
          className={`${panel} px-[clamp(18px,2.6vw,30px)] py-[26px]`}
        >
          <h3 className="mb-2 text-xl font-semibold text-accent">{area}</h3>
          {groups.map((group) => (
            <div key={group.category} className="py-3">
              <h4 className="mb-2.5 text-base font-medium text-muted">
                {group.category}
              </h4>
              <ul className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-[9px] border border-border bg-background px-3 py-1.5 text-base"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </article>
      ))}
    </div>
  );
}
