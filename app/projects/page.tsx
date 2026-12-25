import type { Metadata } from "next";
import { ProjectEntry } from "@/components/ProjectEntry";
import { Page, PageHeading } from "@/components/ui";
import { getProjectsBySection } from "@/lib/content/projects";
import { getSite } from "@/lib/content/site";

export function generateMetadata(): Metadata {
  const site = getSite();
  return {
    title: "Projects",
    description: `Projects by ${site.name}`,
  };
}

const groups = [
  { title: "AI agents", sections: ["agents", "process"] },
  { title: "Backend systems at Tracxn", sections: ["backend"] },
  { title: "Earlier projects", sections: ["earlier"] },
] as const;

export default function ProjectsPage() {
  return (
    <Page title="Projects" intro="Production work and personal builds.">
      {groups.map((group) => (
        <section key={group.title} className="mb-14">
          <PageHeading>{group.title}</PageHeading>
          {group.sections.flatMap(getProjectsBySection).map((project) => (
            <ProjectEntry key={project.name} project={project} />
          ))}
        </section>
      ))}
    </Page>
  );
}
