"use client";

import { motion } from "framer-motion";
import { skills } from "@/lib/data";

function StackColumn({
  label,
  items,
  accent
}: {
  label: string;
  items: string[];
  accent: "ai" | "mobile" | "neutral";
}) {
  const accentText = accent === "ai" ? "text-ai" : accent === "mobile" ? "text-mobile" : "text-text-muted";
  const accentBorder =
    accent === "ai" ? "hover:border-ai" : accent === "mobile" ? "hover:border-mobile" : "hover:border-text/40";

  return (
    <div className="rounded-2xl border border-panel-border bg-panel p-6 md:p-8">
      <p className={`eyebrow ${accentText} mb-6`}>{label}</p>
      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-3">
        {items.map((skill) => (
          <li
            key={skill}
            className={`font-mono text-sm text-text-muted border border-panel-border rounded-lg px-3 py-2 transition-colors ${accentBorder} hover:text-text`}
          >
            {skill}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="section-pad border-t border-panel-border">
      <div className="mx-auto max-w-6xl px-6 md:px-8">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="eyebrow mb-4"
        >
          Toolkit
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.05 }}
          className="font-display text-3xl md:text-4xl font-semibold tracking-tight mb-12 text-balance"
        >
          One stack for training,
          <br className="hidden sm:block" /> one for shipping.
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5 }}
          >
            <StackColumn label={skills.ai.label} items={skills.ai.items} accent="ai" />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <StackColumn label={skills.mobile.label} items={skills.mobile.items} accent="mobile" />
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="mt-6"
        >
          <StackColumn label={skills.tools.label} items={skills.tools.items} accent="neutral" />
        </motion.div>
      </div>
    </section>
  );
}
