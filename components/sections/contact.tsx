import { PageSpotlight } from "@/components/page-spotlight";
import { ContactForm } from "@/components/contact-form";
import { CopyEmail } from "@/components/copy-email";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { profile } from "@/lib/content";

// TODO(aneesh): create a form at https://formspree.io and set
// NEXT_PUBLIC_FORMSPREE_ID (e.g. in Vercel project settings). Until then the
// form is left out and visitors get the email address, which always works.
const FORMSPREE_ID = process.env.NEXT_PUBLIC_FORMSPREE_ID;

// Static rather than `new Date().getFullYear()`: Next's Cache Components
// reject non-deterministic reads during prerender. Bump yearly.
const YEAR = 2027;

const socialLinks = [
  {
    label: "GitHub",
    href: profile.social.github,
    icon: "M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12",
  },
  {
    label: "LinkedIn",
    href: profile.social.linkedin,
    icon: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z",
  },
];

export function Contact() {
  return (
    <footer
      id="contact"
      className="contact-band relative isolate dark bg-background text-foreground"
    >
      <PageSpotlight />
      <div className="shell pt-14 lg:pt-24">
        {profile.availability && (
          <p className="mb-6 flex items-center gap-2.5 font-medium">
            <span
              aria-hidden="true"
              className="size-2.5 rounded-full bg-available"
            />
            {profile.availability}
          </p>
        )}
        <h2 className="contact-expand display text-[clamp(2.6rem,7vw,6.5rem)]">
          Let’s work together.
        </h2>
        <a
          href={`mailto:${profile.email}`}
          className="group mt-5 inline-flex max-w-full items-center gap-2 py-1 text-[clamp(1.125rem,5.15vw,2.5rem)] leading-tight font-medium tracking-tight break-all underline decoration-1 underline-offset-[0.22em] hover:decoration-2"
        >
          {profile.email}{" "}
          <ArrowUpRight className="size-[.9em] shrink-0 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-safe:transition-transform" />
        </a>
        <CopyEmail email={profile.email} />

        {FORMSPREE_ID && <ContactForm formId={FORMSPREE_ID} />}

        <div className="mt-14 flex flex-wrap items-center justify-between gap-x-8 gap-y-2 border-t py-6 lg:mt-20">
          <p className="text-sm text-muted-foreground">
            © {YEAR} {profile.name}, {profile.location}
          </p>
          <div className="flex w-full items-center gap-4 sm:w-auto sm:gap-7">
            {socialLinks.map(({ label, href, icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                title={label}
                className="inline-flex min-h-11 items-center gap-2 text-sm font-medium underline-offset-4 hover:underline"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="size-4"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d={icon} />
                </svg>
                {label}
              </a>
            ))}
            <a
              href="#top"
              aria-label="Back to top"
              className="ml-auto grid size-11 place-items-center rounded-full border border-foreground/30 transition-colors hover:bg-foreground hover:text-background"
            >
              <ArrowUp size={20} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
