import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";

export function Footer() {
  const [email, setEmail] = useState("");
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
      toast.error("Enter a valid email.");
      return;
    }
    toast.success("You're on the list.");
    setEmail("");
  };
  return (
    <footer className="bg-paper border-t hairline mt-32">
      {/* CTA Banner */}
      <div className="border-b hairline">
        <div className="container-grail py-16 grid md:grid-cols-2 gap-8 items-center">
          <h2 className="font-display text-5xl md:text-7xl leading-[0.9]">Stay In<br />The Loop.</h2>
          <form onSubmit={submit} className="flex border hairline">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="YOUR EMAIL"
              className="flex-1 bg-transparent px-4 py-4 label-sm outline-none placeholder:text-mid"
            />
            <button className="bg-acid text-ink px-6 label-sm hover:bg-ink hover:text-acid transition-colors">
              Subscribe →
            </button>
          </form>
        </div>
      </div>

      {/* Wordmark */}
      <div className="container-grail pt-16 pb-8">
        <h2 className="font-display text-[22vw] leading-[0.8] tracking-tight">
          GRAIL<sup className="text-[20%] align-top">®</sup>
        </h2>
      </div>

      {/* Columns */}
      <div className="container-grail border-t hairline py-12 grid grid-cols-2 md:grid-cols-5 gap-8">
        {[
          { h: "Contact", links: ["hello@grail.id", "Jakarta, ID"] },
          { h: "Discover", links: [["Catalog", "/catalog"], ["Releases", "/releases"], ["Brands", "/brands"]] },
          { h: "Company", links: [["About", "/about"], "Press", "Careers"] },
          { h: "Legal", links: ["Privacy Policy", "Terms of Use"] },
          { h: "Social", links: ["Instagram", "TikTok", "YouTube"] },
        ].map((col) => (
          <div key={col.h}>
            <h4 className="label-sm mb-4">{col.h}</h4>
            <ul className="space-y-2">
              {col.links.map((l, i) => (
                <li key={i} className="text-[13px] text-mid hover:text-ink">
                  {Array.isArray(l) ? <Link to={l[1]}>{l[0]}</Link> : l}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="container-grail border-t hairline py-6 flex flex-wrap gap-4 justify-between label-xs text-mid">
        <span>© GRAIL® 2026 — Every Sneaker Has Its Story.</span>
        <span>Curated for the Culture</span>
      </div>
    </footer>
  );
}
