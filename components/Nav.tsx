"use client";

import { useEffect, useState } from "react";
import { nav, site } from "@/lib/data";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
        scrolled ? "bg-ink/85 backdrop-blur border-b border-panel-border" : "bg-transparent"
      }`}
    >
      <nav className="mx-auto max-w-6xl px-6 md:px-8 h-16 flex items-center justify-between">
        <a href="#top" className="font-display font-semibold text-text tracking-tight">
          {site.name.split(" ")[0]}
          <span className="text-ai">.</span>
        </a>

        <ul className="hidden md:flex items-center gap-8 font-mono text-sm text-text-muted">
          {nav.map((item) => (
            <li key={item.href}>
              <a href={item.href} className="hover:text-text transition-colors">
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#contact"
          className="hidden md:inline-flex items-center gap-2 rounded-full border border-panel-border px-4 py-2 text-sm font-medium text-text hover:border-ai hover:text-ai transition-colors"
        >
          Let&rsquo;s talk
        </a>

        <button
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="md:hidden inline-flex flex-col gap-1.5 p-2"
        >
          <span
            className={`h-px w-6 bg-text transition-transform ${open ? "translate-y-2 rotate-45" : ""}`}
          />
          <span className={`h-px w-6 bg-text transition-opacity ${open ? "opacity-0" : ""}`} />
          <span
            className={`h-px w-6 bg-text transition-transform ${open ? "-translate-y-2 -rotate-45" : ""}`}
          />
        </button>
      </nav>

      {open && (
        <div className="md:hidden border-t border-panel-border bg-ink px-6 py-6 flex flex-col gap-5 font-mono text-sm">
          {nav.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setOpen(false)} className="text-text-muted hover:text-text">
              {item.label}
            </a>
          ))}
          <a href="#contact" onClick={() => setOpen(false)} className="text-ai">
            Let&rsquo;s talk →
          </a>
        </div>
      )}
    </header>
  );
}
