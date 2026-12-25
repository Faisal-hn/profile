import Link from "next/link";
import { getSite } from "@/lib/content/site";
import { ThemeToggle } from "./ThemeToggle";

const nav = [
  { href: "/#agents", label: "AI agents" },
  { href: "/#backend", label: "Backend" },
  { href: "/#stack", label: "Stack" },
  { href: "/#learning", label: "Learning" },
  { href: "/experience", label: "Experience" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  return (
    <header className="mx-auto grid max-w-[1140px] grid-cols-[1fr_auto] items-center gap-x-6 px-6 py-5 lg:grid-cols-[1fr_auto_auto]">
      <Link
        href="/"
        className="justify-self-start py-2.5 text-[19px] font-semibold hover:text-foreground"
      >
        {getSite().name}
      </Link>
      <nav
        aria-label="Main"
        className="order-last col-span-2 flex flex-wrap gap-x-6 text-muted lg:order-none lg:col-span-1"
      >
        {nav.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="py-2 transition-colors hover:text-foreground"
          >
            {item.label}
          </Link>
        ))}
      </nav>
      <ThemeToggle />
    </header>
  );
}
