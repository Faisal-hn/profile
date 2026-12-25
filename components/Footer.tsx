import Link from "next/link";
import { getSite } from "@/lib/content/site";

const linkClass = "py-1.5 transition-colors hover:text-foreground";

export function Footer() {
  const site = getSite();

  return (
    <footer className="mx-auto mt-24 flex max-w-[1140px] flex-wrap justify-between gap-x-8 gap-y-3 border-t border-border px-6 py-8 text-base text-muted">
      <p className="py-1.5">
        © {new Date().getFullYear()} {site.name}
      </p>
      <nav aria-label="Footer" className="flex flex-wrap gap-x-6">
        <Link href="/about" className={linkClass}>
          About
        </Link>
        <Link href="/projects" className={linkClass}>
          Projects
        </Link>
        <Link href={site.links.resume} className={linkClass}>
          Resume
        </Link>
        {(["github", "linkedin", "leetcode"] as const).map((key) => (
          <a
            key={key}
            href={site.links[key]}
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
          >
            {{ github: "GitHub", linkedin: "LinkedIn", leetcode: "LeetCode" }[key]}
          </a>
        ))}
      </nav>
    </footer>
  );
}
