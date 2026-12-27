"use client";

import Image from "next/image";
import { motion, type Variants } from "motion/react";
import { Button } from "@/components/ui/button";
import { Spotlight } from "@/components/ui/spotlight";
import { profile } from "@/lib/content";

const container: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 14 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-border/60">
      <div className="bg-dot-grid absolute inset-0" aria-hidden="true" />
      <Spotlight className="-top-20 left-0" fill="white" />
      <motion.div
        initial="hidden"
        animate="visible"
        variants={container}
        className="relative mx-auto flex max-w-4xl flex-col gap-10 px-6 py-28 sm:flex-row sm:items-center sm:gap-12 sm:py-36"
      >
        {/* Portrait sits above the text on mobile, to the right of it on
            desktop — which also fills what was dead space in the hero. */}
        <motion.div variants={item} className="shrink-0 sm:order-2">
          <Image
            src="/aneesh.jpg"
            alt={`${profile.name}, ${profile.roles[0]}`}
            width={786}
            height={1000}
            priority
            className="h-40 w-32 rounded-2xl object-cover ring-1 ring-border sm:h-64 sm:w-52"
          />
        </motion.div>

        <div className="flex flex-col sm:order-1">
          <motion.div
            variants={item}
            className="flex flex-wrap items-center gap-x-3 gap-y-1.5 font-mono text-sm text-amber-400"
          >
            {/* Divider is grouped with its label so the two wrap together —
                otherwise a stranded "|" is left at the end of a line. */}
            {profile.roles.map((role, index) => (
              <span key={role} className="inline-flex items-center gap-3">
                {index > 0 && (
                  <span className="h-3 w-px bg-amber-400/40" aria-hidden="true" />
                )}
                {role}
              </span>
            ))}
          </motion.div>
          <motion.h1
            variants={item}
            className="mt-6 text-5xl font-semibold tracking-tight text-balance sm:text-6xl"
          >
            {profile.name}
          </motion.h1>
          <motion.p
            variants={item}
            className="mt-4 max-w-xl text-lg text-muted-foreground"
          >
            {profile.tagline}
          </motion.p>
          <motion.div variants={item} className="mt-8 flex flex-wrap gap-3">
            <Button render={<a href="#projects">View projects</a>} />
            <Button
              variant="outline"
              render={<a href="#contact">Get in touch</a>}
            />
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
