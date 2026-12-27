import { profile } from "@/lib/content";

const navLinks = [
  { href: "#projects", label: "Work" },
  { href: "#career", label: "Career" },
  { href: "#contact", label: "Contact" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b bg-background">
      <div className="shell flex h-14 items-center justify-between gap-4">
        <a
          href="#top"
          aria-label={`${profile.name}, back to top`}
          className="flex items-center gap-3 py-2"
        >
          {/* Same mark as app/icon.svg: one flow splitting into three. */}
          <svg viewBox="0 0 32 32" className="size-8" aria-hidden="true">
            <rect width="32" height="32" rx="6" className="fill-primary" />
            <path
              d="M0 11h7c8 0 9-5 25-5v5c-14 0-14 5-20 5 6 0 6 5 20 5v5c-16 0-17-5-25-5H0z"
              fill="#fff"
            />
          </svg>
          {/* Appears once the hero's name has scrolled away. */}
          <span className="header-name hidden font-semibold min-[360px]:inline tracking-tight whitespace-nowrap">
            {profile.name}
          </span>
        </a>
        <nav className="flex gap-5 sm:gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="py-3 text-[0.9375rem] underline-offset-4 hover:text-primary hover:underline"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
