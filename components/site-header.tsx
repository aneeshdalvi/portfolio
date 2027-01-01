"use client";

import { profile } from "@/lib/content";
import { debug } from "@/lib/debug";
import { useEffect, useState } from "react";

const navLinks = [
  { href: "#projects", label: "Work" },
  { href: "#about", label: "About" },
  { href: "#career", label: "Career" },
  { href: "#contact", label: "Contact" },
];

const navLink =
  "py-3 text-sm underline-offset-4 hover:text-primary hover:underline sm:text-[0.9375rem]";

export function SiteHeader() {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    let frame = 0;
    function update() {
      frame = 0;
      const probe = window.innerHeight * 0.4;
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
      // The contact band is shorter than the leftover page, so the last
      // screen never puts #contact under the probe. Treat the bottom as Contact.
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
    <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur-sm">
      <div className="shell flex h-14 items-center justify-between gap-4">
        <a
          href="#top"
          aria-label={`${profile.name}, back to top`}
          className="py-2 text-[0.95rem] font-semibold tracking-tight hover:text-primary sm:text-base"
          onClick={() => debug("header", "back to top")}
        >
          {profile.name}
        </a>
        <nav className="flex gap-2.5 sm:gap-7" aria-label="Primary">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              aria-current={active === link.href ? "location" : undefined}
              className={`${navLink} ${
                active === link.href ? "text-primary underline decoration-2" : ""
              }`}
              onClick={() => debug("header", "nav", link.href)}
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
