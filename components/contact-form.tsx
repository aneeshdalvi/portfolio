"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { debug } from "@/lib/debug";

type Status = "idle" | "submitting" | "success" | "error";

export function ContactForm({ formId }: { formId: string }) {
  const [status, setStatus] = useState<Status>("idle");
  const submitting = status === "submitting";

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const body = new FormData(form);
    setStatus("submitting");
    debug("contact-form", "submit", { formId });
    try {
      const res = await fetch(`https://formspree.io/f/${formId}`, {
        method: "POST",
        body,
        headers: { Accept: "application/json" },
      });
      if (res.ok) form.reset();
      debug("contact-form", res.ok ? "sent" : "rejected", res.status);
      setStatus(res.ok ? "success" : "error");
    } catch (error) {
      debug("contact-form", "network error", error);
      setStatus("error");
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mt-14 grid max-w-3xl gap-5 sm:grid-cols-2"
    >
      <div className="grid gap-2">
        <Label htmlFor="name">Name</Label>
        <Input
          id="name"
          name="name"
          autoComplete="name"
          required
          disabled={submitting}
          className="h-11 md:text-base"
        />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="email">Email</Label>
        <Input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          required
          disabled={submitting}
          className="h-11 md:text-base"
        />
      </div>
      <div className="grid gap-2 sm:col-span-2">
        <Label htmlFor="message">Message</Label>
        <Textarea
          id="message"
          name="message"
          rows={5}
          required
          disabled={submitting}
          className="md:text-base"
        />
      </div>
      <Button
        type="submit"
        disabled={submitting}
        className="h-11 w-fit px-5 text-base"
      >
        {submitting ? "Sending…" : "Send message"}
      </Button>
      <p role="status" className="sm:col-span-2">
        {status === "success" && "Thanks, your message is on its way."}
        {status === "error" && (
          <span className="text-destructive">
            That didn&apos;t send. Please use the email address above.
          </span>
        )}
      </p>
    </form>
  );
}
