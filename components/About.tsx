"use client";

import { motion } from "framer-motion";
import { about } from "@/lib/data";

export default function About() {
  return (
    <section id="about" className="section-pad border-t border-panel-border">
      <div className="mx-auto max-w-6xl px-6 md:px-8 grid md:grid-cols-[1fr_1.2fr] gap-12 md:gap-16">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6 }}
        >
          <p className="eyebrow mb-4">About</p>
          <h2 className="font-display text-3xl md:text-4xl font-semibold tracking-tight text-balance">
            {about.heading}
          </h2>

          <dl className="mt-10 grid grid-cols-2 gap-6">
            {about.stats.map((stat) => (
              <div key={stat.label} className="border-l-2 border-panel-border pl-4">
                <dt className="text-xs font-mono text-text-muted uppercase tracking-wide">
                  {stat.label}
                </dt>
                <dd className="mt-1 font-display text-2xl font-semibold">{stat.value}</dd>
              </div>
            ))}
          </dl>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="space-y-5 text-text-muted text-[1.05rem] leading-relaxed"
        >
          {about.paragraphs.map((p, i) => (
            <p key={i} className={i === 0 ? "text-text" : ""}>
              {p}
            </p>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
