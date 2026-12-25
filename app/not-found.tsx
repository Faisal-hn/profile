import Link from "next/link";
import { getSite } from "@/lib/content/site";

export default function NotFound() {
  const site = getSite();

  return (
    <div className="px-6 py-24 text-center">
      <h1 className="text-4xl font-semibold tracking-[-0.03em]">Page not found</h1>
      <p className="mt-3 text-muted">
        That page does not exist.
      </p>
      <Link
        href="/"
        className="mt-6 inline-block text-accent underline underline-offset-4"
      >
        Back to {site.name}
      </Link>
    </div>
  );
}
