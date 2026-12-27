"use client";

import { useState } from "react";

export function CopyEmail({ email }: { email: string }) {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
    setTimeout(() => setStatus("idle"), 2000);
  }

  return (
    <button
      type="button"
      onClick={copy}
      className="mt-8 min-h-11 cursor-pointer rounded-md border border-input px-5 font-medium transition-colors hover:bg-foreground hover:text-background"
    >
      <span aria-live="polite">
        {status === "idle" && "Copy email address"}
        {status === "copied" && "Copied"}
        {status === "failed" && "Couldn't copy, select it above"}
      </span>
    </button>
  );
}
