"use client";

import { Fragment } from "react";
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
        className="relative mx-auto flex max-w-4xl flex-col gap-6 px-6 py-28 sm:py-36"
      >
        <motion.div
          variants={item}
          className="flex items-center gap-3 font-mono text-sm text-amber-400"
        >
          {profile.roles.map((role, index) => (
            <Fragment key={role}>
              {index > 0 && (
                <span
                  className="h-3 w-px bg-amber-400/40"
                  aria-hidden="true"
                />
              )}
              <span>{role}</span>
            </Fragment>
          ))}
        </motion.div>
        <motion.h1
          variants={item}
          className="max-w-2xl text-4xl font-semibold tracking-tight text-balance sm:text-5xl"
        >
          {profile.name}
        </motion.h1>
        <motion.p variants={item} className="max-w-xl text-lg text-muted-foreground">
          {profile.tagline}
        </motion.p>
        <motion.div variants={item} className="flex flex-wrap gap-3 pt-2">
          <Button render={<a href="#projects">View projects</a>} />
          <Button
            variant="outline"
            render={<a href="#contact">Get in touch</a>}
          />
        </motion.div>
      </motion.div>
    </section>
  );
}
