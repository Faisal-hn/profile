import Image from "next/image";
import Link from "next/link";
import { Bot } from "lucide-react";
import { SkillCards } from "@/components/SkillCards";
import { ButtonLink, ChipText, Section, panel, textLink } from "@/components/ui";
import { NextTokenDrawing, ProcessSteps, getVisual } from "@/components/visuals";
import { WorkCard } from "@/components/WorkCard";
import { getEducation } from "@/lib/content/education";
import { getExperience } from "@/lib/content/experience";
import { getLearning } from "@/lib/content/learning";
import { getProjectsBySection, type ProjectSection } from "@/lib/content/projects";
import { getSite } from "@/lib/content/site";
import { getAllPosts, getFeaturedPost } from "@/lib/posts";

/** Column spans on a six-column grid; extra projects fall back to a third. */
const layouts: Partial<Record<ProjectSection, string[]>> = {
  agents: ["lg:col-span-3", "lg:col-span-3", "lg:col-span-6"],
  process: ["lg:col-span-3"],
  backend: ["lg:col-span-3", "lg:col-span-3"],
};

function ProjectCards({ section }: { section: ProjectSection }) {
  return (
    <>
      {getProjectsBySection(section).map((project, i) => (
        <WorkCard
          key={project.name}
          title={project.name}
          description={project.description}
          tech={project.tech}
          href={project.repoUrl}
          visual={getVisual(project.visual)}
          className={layouts[section]?.[i] ?? "lg:col-span-2"}
        />
      ))}
    </>
  );
}

const grid = "grid gap-5 lg:grid-cols-6";
const year = (date: string) => date.match(/\d{4}/)?.[0] ?? date;

export default function HomePage() {
  const site = getSite();
  const roles = getExperience();
  const education = getEducation()[0];
  const earlier = getProjectsBySection("earlier");
  const learning = getLearning();
  const featured = getFeaturedPost();
  const posts = getAllPosts()
    .filter((post) => post.published && post.slug !== featured?.slug)
    .slice(0, 3);

  const overview = [
    ...roles.map((role) => ({
      name: role.company,
      detail: role.role,
      dates:
        role.end === "Present"
          ? `${year(role.start)} to now`
          : year(role.start) === year(role.end)
            ? year(role.start)
            : `${year(role.start)} to ${year(role.end)}`,
    })),
    ...(education
      ? [
          {
            name: education.degree,
            detail: education.school,
            dates: education.end,
          },
        ]
      : []),
  ];

  return (
    <>
      <section className="animate-fade-up mx-auto max-w-[1000px] px-6 pb-[72px] pt-14 text-center sm:pt-20">
        <h1 className="text-balance text-[clamp(38px,6.4vw,74px)] font-semibold leading-[1.4] tracking-[-0.035em]">
          <ChipText
            text={site.headline}
            icon={
              <Bot
                aria-hidden="true"
                strokeWidth={2}
                className="mr-[0.22em] inline-block h-[0.72em] w-[0.72em] align-[-0.04em] text-accent"
              />
            }
          />
        </h1>
        <p className="mx-auto mt-6 max-w-[62ch] text-xl leading-relaxed text-muted">
          {site.intro}
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <ButtonLink href={site.links.resume} primary>
            View resume
          </ButtonLink>
          <ButtonLink href={`mailto:${site.email}`}>Email me</ButtonLink>
        </div>
      </section>

      <section aria-label="Overview" className="mx-auto max-w-[1140px] px-6">
        <ul className={`${panel} grid md:grid-cols-3`}>
          {overview.map((item) => (
            <li
              key={item.name}
              className="border-b border-border px-6 py-5 last:border-0 md:border-b-0 md:border-r"
            >
              <div className="flex justify-between gap-3">
                <span className="font-medium">{item.name}</span>
                <span className="shrink-0 text-[15px] leading-[27px] text-muted">
                  {item.dates}
                </span>
              </div>
              <p className="text-[15px] text-muted">{item.detail}</p>
            </li>
          ))}
        </ul>
      </section>

      <Section
        id="agents"
        title="Working with [AI agents]."
        intro="Secure access, human approval and evaluation."
      >
        <div className={grid}>
          <ProjectCards section="agents" />
        </div>
      </Section>

      <Section
        id="process"
        title="How I build with [coding agents]."
        intro="I own the design and the review. Agents speed up the work in between."
      >
        <div className={grid}>
          <WorkCard
            className="lg:col-span-3"
            title="Spec-driven development"
            description="I use this process with Claude Code on production features at Tracxn and on my own projects."
            visual={<ProcessSteps />}
          />
          <ProjectCards section="process" />
        </div>
      </Section>

      <Section
        id="backend"
        title="Backend systems at [Tracxn]."
        intro="Identity, payments and data infrastructure in production."
      >
        <div className={grid}>
          <ProjectCards section="backend" />
        </div>
        <div className="mx-auto mt-8 max-w-[66ch] space-y-4 text-balance text-center text-muted">
          <p>
            <strong className="font-medium text-foreground">
              Before Tracxn, at Buyume:
            </strong>{" "}
            REST APIs for CRM and mobile products used by millions. I improved
            response times by about 30% and designed engagement scoring that
            raised retention by about 20%.
          </p>
          <p>
            <strong className="font-medium text-foreground">Earlier projects:</strong>{" "}
            {earlier.map((project, i) => (
              <span key={project.name}>
                {i > 0 && ", "}
                {project.repoUrl ? (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={textLink}
                  >
                    {project.name}
                  </a>
                ) : (
                  project.name
                )}
              </span>
            ))}
            . Full-stack apps in React, Node.js, Express and MongoDB.
          </p>
          <p>
            <Link href="/experience" className={textLink}>
              Full experience
            </Link>
          </p>
        </div>
      </Section>

      <Section
        id="stack"
        title="My [tech stack]."
        intro="What I use in production, and what I build AI tools with."
      >
        <SkillCards />
      </Section>

      {learning && (
        <Section id="learning" title={learning.heading} intro={learning.subheading}>
          <article className={`${panel} grid overflow-hidden lg:grid-cols-2`}>
            <div className="flex flex-col justify-center bg-art p-[clamp(20px,3vw,36px)]">
              <NextTokenDrawing />
            </div>
            <div className="p-[clamp(20px,3vw,32px)]">
              <h3 className="mb-1.5 text-xl font-semibold">{learning.title}</h3>
              <p className="mb-4 text-muted">{learning.intro}</p>
              <dl>
                {learning.topics.map((topic) => (
                  <div key={topic.name} className="border-t border-border py-3">
                    <dt className="font-medium">{topic.name}</dt>
                    <dd className="text-base text-muted">{topic.detail}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </article>
        </Section>
      )}

      <Section
        id="writing"
        title="Writing on [AI and databases]."
        intro="Articles on building with agents, scaling and data integrity."
      >
        {featured && (
          <article className={`${panel} mb-9 grid overflow-hidden lg:grid-cols-[1.2fr_1fr]`}>
            {featured.cover && (
              <div className="bg-art p-[clamp(16px,2.4vw,26px)]">
                <Image
                  src={featured.cover.src}
                  alt={featured.cover.alt}
                  width={1280}
                  height={800}
                  sizes="(min-width: 1024px) 560px, 100vw"
                  className="h-auto w-full rounded-lg"
                />
              </div>
            )}
            <div className="flex flex-col justify-center p-[clamp(20px,3vw,32px)]">
              <p className="mb-2.5 text-base text-good">
                {featured.published ? "Latest article" : "New article, coming soon"}
              </p>
              <h3 className="mb-2.5 text-balance text-[clamp(22px,2.4vw,27px)] font-semibold leading-snug tracking-[-0.015em]">
                {featured.title}
              </h3>
              <p className="text-muted">{featured.excerpt}</p>
              {featured.published && (
                <p className="mt-4">
                  <Link href={`/blog/${featured.slug}`} className={textLink}>
                    Read the article
                  </Link>
                </p>
              )}
            </div>
          </article>
        )}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <article key={post.slug}>
              {post.cover && (
                <Image
                  src={post.cover.src}
                  alt=""
                  width={720}
                  height={405}
                  sizes="(min-width: 1024px) 350px, (min-width: 640px) 50vw, 100vw"
                  className="aspect-video w-full rounded-[10px] object-cover"
                />
              )}
              <h3 className="mb-0.5 mt-3.5 text-lg font-medium leading-snug">
                <Link href={`/blog/${post.slug}`} className={textLink}>
                  {post.title}
                </Link>
              </h3>
              <p className="text-base text-muted">{post.excerpt}</p>
            </article>
          ))}
        </div>
        <p className="mt-10 text-center">
          <Link href="/blog" className={textLink}>
            All articles
          </Link>
        </p>
      </Section>

      <section className="mx-auto max-w-[1140px] px-6 pt-20 text-center sm:pt-[104px]">
        <h2 className="text-balance text-[clamp(32px,4.8vw,56px)] font-semibold leading-tight tracking-[-0.03em]">
          Looking for an AI-native engineer?
        </h2>
        <p className="mt-3.5 text-[19px] text-muted">{site.contactBlurb}</p>
        <div className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
          <ButtonLink href={`mailto:${site.email}`} primary>
            Email me
          </ButtonLink>
          <a
            href={site.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className={textLink}
          >
            LinkedIn
          </a>
          <a
            href={site.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className={textLink}
          >
            GitHub
          </a>
        </div>
      </section>
    </>
  );
}
