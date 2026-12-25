import type { Metadata } from "next";
import { SkillCards } from "@/components/SkillCards";
import { Page, PageHeading, panel } from "@/components/ui";
import { getEducation } from "@/lib/content/education";
import { getSite } from "@/lib/content/site";
import { getExploring } from "@/lib/content/skills";

export function generateMetadata(): Metadata {
  const site = getSite();
  return {
    title: "About",
    description: `About ${site.name} — ${site.tagline}`,
  };
}

export default function AboutPage() {
  const site = getSite();
  const exploring = getExploring();
  const education = getEducation();

  return (
    <Page title="About" wide>
      <div className="max-w-[66ch] space-y-4 text-lg">
        {site.bio.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        <p className="text-muted">Based in {site.location}.</p>
        {exploring.length > 0 && (
          <p className="text-muted">Learning now: {exploring.join(", ")}.</p>
        )}
      </div>

      <PageHeading>Tech stack</PageHeading>
      <SkillCards />

      <PageHeading>Education</PageHeading>
      <ul className="space-y-4">
        {education.map((item) => (
          <li key={item.school} className={`${panel} px-6 py-5`}>
            <div className="flex flex-wrap justify-between gap-x-4">
              <h3 className="text-lg font-semibold">{item.degree}</h3>
              <span className="text-muted">
                {item.start} to {item.end}
              </span>
            </div>
            <p className="text-muted">
              {item.school}, {item.location}
            </p>
            {item.detail && <p className="mt-1 text-[15px] text-faint">{item.detail}</p>}
          </li>
        ))}
      </ul>
    </Page>
  );
}
