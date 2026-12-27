import { ContactForm } from "@/components/contact-form";
import { CopyEmail } from "@/components/copy-email";
import { profile } from "@/lib/content";

// TODO(aneesh): create a form at https://formspree.io and set
// NEXT_PUBLIC_FORMSPREE_ID (e.g. in Vercel project settings). Until then the
// form is left out and visitors get the email address, which always works.
const FORMSPREE_ID = process.env.NEXT_PUBLIC_FORMSPREE_ID;

// Static rather than `new Date().getFullYear()`: Next's Cache Components
// reject non-deterministic reads during prerender. Bump yearly.
const YEAR = 2026;

const link = "py-2 underline-offset-4 hover:underline";

export function Contact() {
  return (
    <footer id="contact" className="contact-band dark bg-background text-foreground">
      <div className="shell pt-16 lg:pt-28">
        {profile.availability && (
          <p className="mb-4 flex items-center gap-2.5 text-lg font-medium">
            <span
              aria-hidden="true"
              className="size-2.5 rounded-full bg-[#3ecf8e]"
            />
            {profile.availability}
          </p>
        )}
        <h2 className="max-w-[30ch] text-xl leading-snug font-medium sm:text-2xl">
          Have a role, project, or question in mind?
        </h2>
        <a
          href={`mailto:${profile.email}`}
          className="contact-expand display mt-6 block w-fit max-w-full text-[clamp(1.25rem,5.6vw,5.25rem)] leading-tight underline decoration-1 underline-offset-[0.18em] hover:decoration-4"
        >
          {profile.email}
        </a>
        <CopyEmail email={profile.email} />

        {FORMSPREE_ID && <ContactForm formId={FORMSPREE_ID} />}

        <div className="mt-20 flex flex-wrap items-center justify-between gap-x-8 gap-y-2 border-t py-6 lg:mt-28">
          <p className="text-muted-foreground">
            © {YEAR} {profile.name}, {profile.location}
          </p>
          <div className="flex gap-6">
            <a
              href={profile.social.github}
              target="_blank"
              rel="noopener noreferrer"
              className={link}
            >
              GitHub
            </a>
            <a
              href={profile.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className={link}
            >
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
