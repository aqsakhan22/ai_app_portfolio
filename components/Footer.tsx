import { site } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="border-t border-panel-border">
      <div className="mx-auto max-w-6xl px-6 md:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-text-muted font-mono">
        <p>
          © {new Date().getFullYear()} {site.name}. Built with Next.js &amp; Tailwind.
        </p>
        <p>Deployed on Vercel</p>
      </div>
    </footer>
  );
}
