"use client";

import { motion } from "framer-motion";
import { Flame } from "lucide-react";

const EXAMPLES = [
  {
    site: "startup-landing.io",
    score: 3.2,
    roast:
      '"Your hero section says nothing. Literally nothing. It\'s just vibes and a stock photo of people high-fiving. Your CTA says \'Get Started\' — started with WHAT?"',
  },
  {
    site: "my-portfolio.dev",
    score: 5.1,
    roast:
      '"The good news: you have a portfolio. The bad news: it looks like every other developer portfolio from 2019. Dark theme, particle background, \'Hello World\' greeting. You are not a terminal."',
  },
  {
    site: "saas-pricing.com",
    score: 2.8,
    roast:
      '"Three pricing tiers, zero clarity on what any of them actually do. Your \'Enterprise\' plan says \'Contact Us\' which is corporate for \'we\'ll make up a number based on how desperate you look.\'"',
  },
];

export function ExampleRoasts() {
  return (
    <section className="w-full max-w-4xl">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="mb-8 text-center"
      >
        <h3 className="font-[family-name:var(--font-display)] text-2xl tracking-wider text-muted-foreground sm:text-3xl">
          RECENT VICTIMS
        </h3>
      </motion.div>

      <div className="grid gap-4 sm:grid-cols-3">
        {EXAMPLES.map((example, i) => (
          <motion.div
            key={example.site}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.15 }}
            className="group relative rounded-xl border border-border bg-card/30 p-5 transition-all duration-300 hover:border-primary/30 hover:bg-card/60"
          >
            <div className="mb-3 flex items-center justify-between">
              <span className="font-mono text-xs text-muted-foreground/70">
                {example.site}
              </span>
              <span className="flex items-center gap-1 font-[family-name:var(--font-display)] text-lg text-primary">
                <Flame className="h-3 w-3" />
                {example.score}
              </span>
            </div>
            <p className="font-mono text-xs leading-relaxed text-muted-foreground/80 italic">
              {example.roast}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
