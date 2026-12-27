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
        <a href="#top" className="font-semibold tracking-tight">
          {profile.name}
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
