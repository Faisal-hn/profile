import type { Metadata } from "next";
import { Page, textLink } from "@/components/ui";
import { getSite } from "@/lib/content/site";

export function generateMetadata(): Metadata {
  const site = getSite();
  return {
    title: "Contact",
    description: `Contact ${site.name}`,
  };
}

export default function ContactPage() {
  const site = getSite();

  const links = [
    { label: "Email", text: site.email, href: `mailto:${site.email}` },
    { label: "LinkedIn", text: "Connect on LinkedIn", href: site.links.linkedin },
    { label: "GitHub", text: "See my code", href: site.links.github },
  ];

  return (
    <Page title="Contact" intro={site.contactBlurb}>
      <dl>
        {links.map((link) => (
          <div
            key={link.label}
            className="flex flex-wrap gap-x-6 border-t border-border py-5 last:border-b"
          >
            <dt className="w-28 text-muted">{link.label}</dt>
            <dd className="min-w-0">
              <a
                href={link.href}
                className={`break-words ${textLink}`}
                {...(link.href.startsWith("http") && {
                  target: "_blank",
                  rel: "noopener noreferrer",
                })}
              >
                {link.text}
              </a>
            </dd>
          </div>
        ))}
      </dl>
    </Page>
  );
}
