"use client";

import { motion } from "framer-motion";
import { experience, education } from "@/lib/data";

export default function Experience() {
  return (
    <section id="experience" className="section-pad border-t border-panel-border">
      <div className="mx-auto max-w-6xl px-6 md:px-8">
        <p className="eyebrow mb-4">Track record</p>
        <h2 className="font-display text-3xl md:text-4xl font-semibold tracking-tight mb-12">
          Experience
        </h2>

        <ol className="relative border-l border-panel-border pl-8 space-y-12">
          {experience.map((role, i) => (
            <motion.li
              key={role.org + role.period}
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="relative"
            >
              <span className="absolute -left-[2.35rem] top-1.5 h-2.5 w-2.5 rounded-full bg-ink border-2 border-ai" />
              <p className="font-mono text-xs text-text-muted uppercase tracking-wide mb-2">
                {role.period}
              </p>
              <h3 className="font-display text-lg font-semibold">
                {role.role} <span className="text-text-muted font-normal">· {role.org}</span>
              </h3>
              <p className="mt-2 text-text-muted leading-relaxed max-w-2xl">{role.description}</p>
              <div className="mt-3 flex gap-2">
                {role.tags.map((tag) => (
                  <span
                    key={tag}
                    className={`font-mono text-[11px] uppercase tracking-wide rounded-full px-2.5 py-1 border ${
                      tag === "AI"
                        ? "text-ai border-ai/30 bg-ai/10"
                        : "text-mobile border-mobile/30 bg-mobile/10"
                    }`}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.li>
          ))}
        </ol>

        <div className="mt-16 pt-10 border-t border-panel-border grid sm:grid-cols-2 gap-6">
          <p className="eyebrow sm:col-span-2 -mb-2">Education & certification</p>
          {education.map((item) => (
            <div key={item.degree} className="border-l-2 border-panel-border pl-4">
              <p className="font-display font-semibold">{item.degree}</p>
              <p className="text-sm text-text-muted mt-1">{item.institution}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
