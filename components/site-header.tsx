"use client";

import { AboutPanel } from "@/components/about-panel";
import { profile } from "@/lib/content";
import { ArrowDownRight } from "lucide-react";
import { useEffect, useState } from "react";

const navLinks = [
  { href: "#projects", label: "Work" },
  { href: "#career", label: "Career" },
  { href: "#contact", label: "Contact" },
];

const navLink =
  "py-3 text-sm font-medium transition-colors hover:text-primary sm:text-[0.9375rem]";

export function SiteHeader() {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    let frame = 0;
    function update() {
      frame = 0;
      const probe = Math.min(window.innerHeight * 0.4, 480);
      let current: string | null = null;
      for (const { href } of navLinks) {
        const section = document.querySelector<HTMLElement>(href);
        if (!section) continue;
        const box = section.getBoundingClientRect();
        if (box.top <= probe && box.bottom > probe) {
          current = href;
          break;
        }
      }
      // The contact band can be too short to reach the probe line.
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 8;
      if (atBottom) current = "#contact";
      setActive(current);
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return (
    <header className="site-header sticky top-0 z-50 h-(--header-height) border-b bg-background/95 backdrop-blur-md">
      <div className="shell flex h-full items-center justify-between gap-2">
        <a
          href="#top"
          aria-label={`${profile.name}, back to top`}
          className="group py-2 text-lg font-bold tracking-tight sm:text-xl"
        >
          {/* Reads "AD" beside the hero, then the box stretches as each initial
              unfolds into its name once the hero's name has scrolled away. */}
          <span
            aria-hidden="true"
            className="flex rounded-md bg-primary px-2 py-1 leading-snug text-primary-foreground transition-colors group-hover:bg-foreground sm:px-2.5"
          >
            {profile.name.split(" ").map((word) => (
              <span key={word} className="header-word flex">
                {word[0]}
                <span className="header-rest">{word.slice(1)}</span>
              </span>
            ))}
          </span>
        </a>
        <nav className="flex items-center gap-3 min-[360px]:gap-5 sm:gap-8">
          <AboutPanel linkClassName={navLink} />
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              aria-current={active === link.href ? "location" : undefined}
              className={
                link.href === "#contact"
                  ? "inline-flex items-center gap-2 rounded-lg bg-foreground px-3 py-2 text-sm font-medium text-background transition-colors hover:bg-primary aria-[current]:bg-primary sm:px-4"
                  : `${navLink} aria-[current]:text-primary aria-[current]:underline underline-offset-6 decoration-2`
              }
            >
              {link.label}
              {link.href === "#contact" && (
                <ArrowDownRight className="hidden size-4 sm:block" />
              )}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
