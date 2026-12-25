import type { Metadata } from "next";
import { Page } from "@/components/ui";
import { getSite } from "@/lib/content/site";

export function generateMetadata(): Metadata {
  const site = getSite();
  return {
    title: "Resume",
    description: `Resume — ${site.name}`,
  };
}

export default function ResumePage() {
  const site = getSite();

  return (
    <Page title="Resume" wide>
      <div className="mb-6 flex flex-wrap gap-3">
        <a
          href="/resume.pdf"
          download={`${site.name.replace(/\s+/g, "_")}_Resume.pdf`}
          className="rounded-[10px] border border-foreground bg-foreground px-6 py-3 font-semibold text-background transition-opacity hover:text-background hover:opacity-85"
        >
          Download PDF
        </a>
        <a
          href="/resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-[10px] border border-strong px-6 py-3 font-medium transition-opacity hover:text-foreground hover:opacity-85"
        >
          Open in new tab
        </a>
      </div>
      <iframe
        title={`${site.name} resume`}
        src="/resume.pdf#navpanes=0&view=FitH"
        className="block h-[calc(100vh-8rem)] min-h-[36rem] w-full rounded-[18px] border border-border bg-card"
      />
    </Page>
  );
}
