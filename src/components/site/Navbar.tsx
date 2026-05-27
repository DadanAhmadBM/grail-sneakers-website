import { Link } from "@tanstack/react-router";
import { Menu, Search, X } from "lucide-react";
import { useState } from "react";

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
        <div className="fixed inset-0 z-50 bg-ink text-paper flex flex-col">
          <div className="container-grail flex items-center justify-between h-16">
            <span className="font-display text-[28px]">GRAIL<sup className="text-[10px] align-top ml-0.5">®</sup></span>
            <button aria-label="Close" onClick={() => setOpen(false)}><X className="size-6" /></button>
          </div>
          <nav className="container-grail flex-1 flex flex-col justify-center gap-8">
            {nav.map((n) => (
              <Link key={n.to} to={n.to} onClick={() => setOpen(false)} className="font-display text-6xl">
                {n.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
