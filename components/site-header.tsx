import Link from "next/link";
import { Button } from "@/components/ui/button";
import { profile } from "@/lib/content";

// Contact is deliberately absent here — the "Get in touch" button is the
// single contact affordance, so a nav link to the same anchor would be
// pure duplication.
const navLinks = [
  { href: "#projects", label: "Projects" },
  { href: "#about", label: "About" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-sm">
      <div className="mx-auto flex h-14 max-w-4xl items-center justify-between px-6">
        <Link
          href="#"
          className="font-mono text-sm tracking-tight text-foreground"
        >
          {profile.name}
        </Link>
        <nav className="flex items-center gap-6">
          <div className="hidden items-center gap-6 sm:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative text-sm text-muted-foreground transition-colors after:absolute after:-bottom-0.5 after:left-0 after:h-px after:w-0 after:bg-amber-400 after:transition-all after:duration-200 hover:text-foreground hover:after:w-full motion-reduce:after:transition-none"
              >
                {link.label}
              </a>
            ))}
          </div>
          <Button size="sm" render={<a href="#contact">Get in touch</a>} />
        </nav>
      </div>
    </header>
  );
}
