import type { Project } from "@/lib/content/projects";
import { textLink } from "./ui";

export function ProjectEntry({ project }: { project: Project }) {
  const links = [
    { label: "View on GitHub", href: project.repoUrl },
    { label: "Open live site", href: project.liveUrl },
  ];

  return (
    <article className="border-t border-border py-6">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4">
        <h3 className="text-xl font-semibold leading-snug">{project.name}</h3>
        <span className="text-[15px] text-muted">{project.year}</span>
      </div>
      <p className="mt-2 text-muted">
        {project.description} {project.outcome}
      </p>
      <p className="mt-2 text-[15px] text-faint">{project.tech}</p>
      {links.map(
        ({ label, href }) =>
          href && (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className={`mr-5 mt-3 inline-block text-base ${textLink}`}
            >
              {label}
            </a>
          ),
      )}
    </article>
  );
}
