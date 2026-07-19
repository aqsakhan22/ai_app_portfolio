"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { projects, type Project } from "@/lib/data";

type Filter = "All" | "AI" | "Mobile";
const filters: Filter[] = ["All", "AI", "Mobile"];

function TagPill({ tag }: { tag: "AI" | "Mobile" }) {
  return (
    <span
      className={`font-mono text-[11px] uppercase tracking-wide rounded-full px-2.5 py-1 border ${
        tag === "AI"
          ? "text-ai border-ai/30 bg-ai/10"
          : "text-mobile border-mobile/30 bg-mobile/10"
      }`}
    >
      {tag}
    </span>
  );
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <motion.a
      layout
      href={project.href ?? "#"}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.35 }}
      className="group block rounded-2xl border border-panel-border bg-panel p-6 hover:border-text/30 transition-colors"
    >
      <div className="flex items-start justify-between gap-4">
        <h3 className="font-display text-xl font-semibold">{project.name}</h3>
        <ArrowUpRight
          size={18}
          className="shrink-0 text-text-muted group-hover:text-text group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
        />
      </div>

      <div className="mt-3 flex gap-2">
        {project.tags.map((tag) => (
          <TagPill key={tag} tag={tag} />
        ))}
      </div>

      <p className="mt-4 text-sm text-text-muted leading-relaxed">{project.summary}</p>

      <div className="mt-5 flex flex-wrap gap-x-3 gap-y-1 font-mono text-xs text-text-muted">
        {project.stack.map((s, i) => (
          <span key={s}>
            {s}
            {i < project.stack.length - 1 && <span className="text-panel-border ml-3">/</span>}
          </span>
        ))}
      </div>

      <p className="mt-5 text-sm font-medium text-text">{project.metric}</p>
    </motion.a>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState<Filter>("All");

  const visible = useMemo(() => {
    if (filter === "All") return projects;
    return projects.filter((p) => p.tags.includes(filter));
  }, [filter]);

  return (
    <section id="projects" className="section-pad border-t border-panel-border">
      <div className="mx-auto max-w-6xl px-6 md:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6 mb-10">
          <div>
            <p className="eyebrow mb-4">Selected work</p>
            <h2 className="font-display text-3xl md:text-4xl font-semibold tracking-tight">
              Projects
            </h2>
          </div>

          <div className="flex gap-2 font-mono text-sm">
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`rounded-full px-4 py-2 border transition-colors ${
                  filter === f
                    ? "border-text bg-text text-ink"
                    : "border-panel-border text-text-muted hover:text-text"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <motion.div layout className="grid sm:grid-cols-2 gap-6">
          <AnimatePresence mode="popLayout">
            {visible.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </AnimatePresence>
        </motion.div>
{/* 
        {filter === "All" && (
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <span className="eyebrow shrink-0">Also published</span>
            {otherApps.map((app) => (
              <span
                key={app.name}
                className="font-mono text-xs text-text-muted border border-panel-border rounded-full px-3 py-1.5"
              >
                {app.name} <span className="text-panel-border">·</span> {app.platforms}
              </span>
            ))}
          </div>
        )} */}
      </div>
    </section>
  );
}
