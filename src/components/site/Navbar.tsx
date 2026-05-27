import { Link } from "@tanstack/react-router";
import { Menu, Search, X } from "lucide-react";
import { useState } from "react";
import { Reveal } from "./Reveal";

const nav = [
  { to: "/", label: "Home" },
  { to: "/catalog", label: "Catalog" },
  { to: "/releases", label: "Releases" },
  { to: "/brands", label: "Brands" },
  { to: "/about", label: "About" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 bg-paper/85 backdrop-blur-md border-b hairline">
      <div className="container-grail flex items-center justify-between h-16">
        <Link to="/" className="font-display text-[28px] leading-none tracking-tight">
          GRAIL<sup className="text-[10px] align-top ml-0.5">®</sup>
        </Link>
        <nav className="hidden md:flex items-center gap-8">
          {nav.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className="label-sm hover:text-acid transition-colors"
              activeProps={{ className: "label-sm text-ink underline underline-offset-8 decoration-2" }}
              activeOptions={{ exact: n.to === "/" }}
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-4">
          <button aria-label="Search" className="hover:text-acid"><Search className="size-5" /></button>
          <button aria-label="Menu" className="md:hidden" onClick={() => setOpen(true)}>
            <Menu className="size-6" />
          </button>
        </div>
      </div>
      {open && (
        <div className="fixed inset-0 z-50 bg-[#111111] text-[#F0F0ED] flex flex-col animate-in fade-in duration-300">
          {/* Mobile Menu Header */}
          <div className="container-grail w-full flex items-center justify-between h-16 border-b border-paper/10">
            <span className="font-display text-[28px] tracking-tight">
              GRAIL<sup className="text-[10px] align-top ml-0.5">®</sup>
            </span>
            <button
              aria-label="Close"
              onClick={() => setOpen(false)}
              className="hover:text-acid transition-colors"
            >
              <X className="size-6" />
            </button>
          </div>

          {/* Mobile Menu Navigation Links Container */}
          <div className="flex-1 flex flex-col justify-center py-6">
            <div className="container-grail w-full">
              <nav className="w-full flex flex-col gap-4 py-8 px-6 bg-[#161616] border border-paper/10 rounded-md">
                {nav.map((n, i) => (
                  <Reveal key={n.to} variant="right" duration={600} delay={i * 80} className="w-full">
                    <Link
                      to={n.to}
                      onClick={() => setOpen(false)}
                      className="group flex items-baseline gap-4 border-b border-paper/5 last:border-0 pb-3 w-full text-paper hover:text-acid transition-colors"
                      activeProps={{ className: "text-acid" }}
                      activeOptions={{ exact: n.to === "/" }}
                    >
                      <span className="font-mono text-xs text-paper/30">0{i + 1}</span>
                      <span className="font-display text-3xl sm:text-4xl uppercase tracking-tight group-hover:text-acid transition-colors">
                        {n.label}
                      </span>
                      <span className="ml-auto text-paper/20 group-hover:text-acid transition-colors font-mono">→</span>
                    </Link>
                  </Reveal>
                ))}
              </nav>
            </div>
          </div>

          {/* Mobile Menu Footer */}
          <div className="container-grail w-full py-6 border-t border-paper/10 flex justify-between items-center text-[10px] text-paper/40 font-mono">
            <span>EST. 2026 — JAKARTA</span>
            <span>© GRAIL® ALL RIGHTS RESERVED</span>
          </div>
        </div>
      )}
    </header>
  );
}
