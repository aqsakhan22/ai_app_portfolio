"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Github, Linkedin, Mail, Phone } from "lucide-react";
import { site } from "@/lib/data";

export default function Contact() {
  return (
    <section id="contact" className="section-pad border-t border-panel-border">
      <div className="mx-auto max-w-6xl px-6 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6 }}
          className="rounded-3xl border border-panel-border bg-panel px-8 py-14 md:px-16 md:py-20 text-center"
        >
          <p className="eyebrow mb-4">Get in touch</p>
          <h2 className="font-display text-3xl md:text-5xl font-semibold tracking-tight text-balance">
            Have a Flutter app that needs
            <br className="hidden sm:block" /> an AI feature?
          </h2>
          <p className="mt-6 text-text-muted max-w-xl mx-auto">
            {site.availability}. Reach out and tell me what you&rsquo;re building.
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <a
              href={`mailto:${site.email}`}
              className="inline-flex items-center gap-2 rounded-full bg-text px-7 py-3.5 text-sm font-semibold text-ink hover:bg-ai transition-colors"
            >
              <Mail size={16} />
              {site.email}
            </a>
            <a
              href={`tel:${site.phone.replace(/[^0-9+]/g, "")}`}
              className="inline-flex items-center gap-2 rounded-full border border-panel-border px-7 py-3.5 text-sm font-medium text-text hover:border-mobile hover:text-mobile transition-colors"
            >
              <Phone size={16} />
              {site.phone}
            </a>
          </div>

          <div className="mt-10 flex items-center justify-center gap-6 font-mono text-sm text-text-muted">
            <a
              href={site.social.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-text transition-colors"
            >
              <Github size={16} /> GitHub
            </a>
            <a
              href={site.social.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-text transition-colors"
            >
              <Linkedin size={16} /> LinkedIn
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export function ResumeLink() {
  return (
    <a
      href={site.resumeUrl}
      target="_blank"
      rel="noreferrer"
      className="inline-flex items-center gap-1 text-sm text-text-muted hover:text-text"
    >
      Résumé <ArrowUpRight size={14} />
    </a>
  );
}
