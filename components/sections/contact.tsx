"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/section-heading";
import { profile } from "@/lib/content";

// TODO(aneesh): create a form at https://formspree.io and set
// NEXT_PUBLIC_FORMSPREE_ID in the project's env (e.g. Vercel project
// settings) to make this form actually deliver messages.
const FORMSPREE_ID = process.env.NEXT_PUBLIC_FORMSPREE_ID;
const isConfigured = Boolean(FORMSPREE_ID);

type Status = "idle" | "submitting" | "success" | "error";

export function Contact() {
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!isConfigured) return;

    const form = event.currentTarget;
    setStatus("submitting");

    try {
      const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      if (res.ok) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="contact">
      <Reveal className="mx-auto max-w-4xl px-6 py-24">
        <SectionHeading index="03" label="Contact">
          Contact
        </SectionHeading>
        <p className="mt-3 max-w-md text-muted-foreground">
          Have a role, project, or question in mind? Send a message below.
        </p>

        {!isConfigured && (
          <p className="mt-6 max-w-md rounded-lg border border-amber-400/30 bg-amber-400/10 px-4 py-3 text-sm text-amber-200">
            This form isn&apos;t wired up yet — Aneesh needs to create a form
            at{" "}
            <a
              href="https://formspree.io"
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2"
            >
              formspree.io
            </a>{" "}
            and set <code className="font-mono">NEXT_PUBLIC_FORMSPREE_ID</code>{" "}
            in the project&apos;s environment variables.
          </p>
        )}

        <form
          onSubmit={handleSubmit}
          className="mt-8 flex max-w-md flex-col gap-4"
        >
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="name">Name</Label>
            <Input
              id="name"
              name="name"
              required
              disabled={status === "submitting"}
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              name="email"
              type="email"
              required
              disabled={status === "submitting"}
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="message">Message</Label>
            <Textarea
              id="message"
              name="message"
              rows={5}
              required
              disabled={status === "submitting"}
            />
          </div>

          <Button
            type="submit"
            disabled={status === "submitting"}
            className="w-fit"
          >
            {status === "submitting" ? "Sending…" : "Send message"}
          </Button>

          {status === "success" && (
            <p className="text-sm text-emerald-400">
              Thanks — your message is on its way.
            </p>
          )}
          {status === "error" && (
            <p className="text-sm text-destructive">
              Something went wrong. Try emailing{" "}
              <a href={`mailto:${profile.email}`} className="underline">
                {profile.email}
              </a>{" "}
              directly.
            </p>
          )}
        </form>
      </Reveal>
    </section>
  );
}
