"use client";

import { motion } from "framer-motion";
import { ArrowDown, ArrowRight } from "lucide-react";
import { hero, site } from "@/lib/data";

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12, delayChildren: 0.1 }
  }
};

const item = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
};

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-32 pb-20 md:pt-40 md:pb-28">
      {/* faint background grid */}
      <div className="pointer-events-none absolute inset-0 bg-grid-fade bg-[size:44px_44px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,black,transparent)]" />

      <div className="relative mx-auto max-w-6xl px-6 md:px-8">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="max-w-3xl"
        >
          <motion.p variants={item} className="eyebrow mb-5">
            {site.availability}
          </motion.p>

          <motion.h1
            variants={item}
            className="font-display text-balance text-4xl sm:text-5xl md:text-6xl font-semibold leading-[1.08] tracking-tight"
          >
            I build the model,{" "}
            <span className="text-ai">then the app</span>{" "}
            it lives in.
          </motion.h1>

          <motion.p variants={item} className="mt-6 max-w-xl text-lg text-text-muted">
            {site.tagline} I&rsquo;m {site.name}, an AI engineer and Flutter developer who
            ships intelligence that fits on a phone.
          </motion.p>

          <motion.div variants={item} className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full bg-text px-6 py-3 text-sm font-semibold text-ink hover:bg-ai transition-colors"
            >
              See the work
              <ArrowRight size={16} />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-panel-border px-6 py-3 text-sm font-medium text-text hover:border-mobile hover:text-mobile transition-colors"
            >
              Get in touch
            </a>
          </motion.div>
        </motion.div>

        {/* Signature visual: training log flowing into a mobile notification */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="relative mt-20 grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] items-center gap-6 md:gap-2"
        >
          {/* AI panel */}
          <div className="rounded-2xl border border-panel-border bg-panel p-5 md:p-6">
            <div className="flex items-center justify-between mb-4">
              <span className="eyebrow text-ai">AI Engineer</span>
              <div className="flex gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-panel-border" />
                <span className="h-2.5 w-2.5 rounded-full bg-panel-border" />
                <span className="h-2.5 w-2.5 rounded-full bg-ai/60" />
              </div>
            </div>
            <div className="font-mono text-[13px] leading-relaxed">
              {hero.aiLine.map((line, i) => (
                <motion.div
                  key={line}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + i * 0.35, duration: 0.3 }}
                  className={
                    line.startsWith("✓")
                      ? "text-mobile"
                      : line.startsWith("$")
                      ? "text-text"
                      : "text-text-muted"
                  }
                >
                  {line}
                </motion.div>
              ))}
              <span className="inline-block h-3.5 w-2 translate-y-0.5 bg-ai/80 animate-blink" />
            </div>
          </div>

          {/* Connector */}
          <div className="hidden md:flex flex-col items-center justify-center w-16 h-full relative">
            <svg width="64" height="120" viewBox="0 0 64 120" fill="none" className="overflow-visible">
              <path
                id="flow-path"
                d="M0 60 C 20 60, 44 60, 64 60"
                stroke="#1E2430"
                strokeWidth="2"
              />
              <circle r="3.5" fill="#7C9EFF">
                <animateMotion dur="2.4s" repeatCount="indefinite" path="M0 60 C 20 60, 44 60, 64 60" />
              </circle>
            </svg>
          </div>
          <div className="md:hidden flex justify-center">
            <ArrowDown size={18} className="text-panel-border" />
          </div>

          {/* Mobile panel */}
          <div className="rounded-2xl border border-panel-border bg-panel p-5 md:p-6">
            <div className="flex items-center justify-between mb-4">
              <span className="eyebrow text-mobile">Flutter Developer</span>
              <span className="font-mono text-[11px] text-text-muted">{hero.mobileLine.appName}</span>
            </div>

            <div className="mx-auto w-40 rounded-[1.4rem] border-2 border-panel-border bg-ink p-2">
              <div className="rounded-[1rem] bg-panel px-3 py-4 min-h-[132px] flex flex-col justify-end gap-2">
                <div className="h-1.5 w-16 rounded-full bg-panel-border" />
                <div className="h-1.5 w-10 rounded-full bg-panel-border" />
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 1.6, duration: 0.4 }}
                  className="mt-2 rounded-lg border border-mobile/40 bg-mobile/10 px-2.5 py-2"
                >
                  <p className="font-mono text-[10px] text-mobile">{hero.mobileLine.screen}</p>
                  <p className="text-[11px] leading-snug text-text mt-0.5">
                    {hero.mobileLine.notification}
                  </p>
                </motion.div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
