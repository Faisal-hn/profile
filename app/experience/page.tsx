import type { Metadata } from "next";
import { ExperienceEntry } from "@/components/ExperienceEntry";
import { Page } from "@/components/ui";
import { getExperience } from "@/lib/content/experience";
import { getSite } from "@/lib/content/site";

export function generateMetadata(): Metadata {
  const site = getSite();
  return {
    title: "Experience",
    description: `Work experience — ${site.name}`,
  };
}

export default function ExperiencePage() {
  const experience = getExperience();

  return (
    <Page
      title="Experience"
      intro="Identity, payments, data infrastructure and AI integrations."
    >
      <div className="space-y-5">
        {experience.map((role) => (
          <ExperienceEntry key={`${role.company}-${role.role}`} role={role} />
        ))}
      </div>
    </Page>
  );
}
