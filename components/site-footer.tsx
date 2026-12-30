import Link from "next/link";
import { PAGES_STATIC_NOTE, isGithubPages, withBasePath } from "@/lib/hosting";
import { DISCLAIMER_SHORT, HONESTY, SIBLING_TOOLS } from "@/lib/site";

const links = [
  { href: "/", label: "Planner" },
  { href: "/agents", label: "For agents" },
  { href: "/llms.txt", label: "llms.txt" },
  { href: "/legal/disclaimer", label: "Disclaimer" },
];

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 text-sm text-muted">
        <p className="max-w-3xl leading-relaxed">{DISCLAIMER_SHORT}</p>
        <p className="max-w-3xl leading-relaxed">{HONESTY}</p>
        {isGithubPages ? <p>{PAGES_STATIC_NOTE}</p> : null}
        <div className="flex flex-wrap gap-x-5 gap-y-2">
          {links.map((link) =>
            isGithubPages && link.href === "/llms.txt" ? (
              <a key={link.href} href={withBasePath(link.href)} className="hover:text-foreground">
                {link.label}
              </a>
            ) : (
              <Link key={link.href} href={link.href} className="hover:text-foreground">
                {link.label}
              </Link>
            ),
          )}
        </div>
        <div className="flex flex-wrap gap-x-5 gap-y-2">
          <span className="text-muted/80">More free tools:</span>
          {SIBLING_TOOLS.map((tool) => (
            <a
              key={tool.href}
              href={tool.href}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-foreground"
            >
              {tool.label}
            </a>
          ))}
        </div>
        <p className="font-mono text-xs tracking-wide text-muted/80">
          Free · no login · not affiliated with Booking.com, GetYourGuide, or any festival organizer.
        </p>
      </div>
    </footer>
  );
}
