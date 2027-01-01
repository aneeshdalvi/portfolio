// Dev-only debug helper. Production stays quiet; local and `next dev` print
// a tagged line so a broken click, copy, or form submit is easy to find.
export function debug(scope: string, message: string, detail?: unknown) {
  if (process.env.NODE_ENV === "production") return;
  if (detail === undefined) {
    console.debug(`[portfolio:${scope}] ${message}`);
    return;
  }
  console.debug(`[portfolio:${scope}] ${message}`, detail);
}
