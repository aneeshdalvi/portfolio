import { Button } from "@/components/ui/button";
import { profile } from "@/lib/content";

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-border/60">
      <div className="bg-dot-grid absolute inset-0" aria-hidden="true" />
      <div className="relative mx-auto flex max-w-4xl flex-col gap-6 px-6 py-28 sm:py-36">
        <p className="font-mono text-sm text-amber-400">{profile.role}</p>
        <h1 className="max-w-2xl text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
          {profile.name}
        </h1>
        <p className="max-w-xl text-lg text-muted-foreground">
          {profile.tagline}
        </p>
        <div className="flex flex-wrap gap-3 pt-2">
          <Button render={<a href="#projects">View projects</a>} />
          <Button
            variant="outline"
            render={<a href="#contact">Get in touch</a>}
          />
        </div>
      </div>
    </section>
  );
}
