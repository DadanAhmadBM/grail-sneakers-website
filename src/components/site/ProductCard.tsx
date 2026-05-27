import { Link } from "@tanstack/react-router";
import { formatIDR, type Product } from "@/data/products";

export function ProductCard({ p }: { p: Product }) {
  const badge = p.tags.includes("collab")
    ? "COLLAB"
    : p.availability === "limited"
    ? "LIMITED"
    : p.isNew
    ? "NEW"
    : null;

  return (
    <Link to="/product/$slug" params={{ slug: p.slug }} className="group block">
      <div className="relative aspect-[4/3] bg-[var(--color-card)] overflow-hidden border hairline">
        {badge && (
          <span className="absolute top-3 left-3 z-10 label-xs bg-ink text-paper px-2 py-1">
            {badge}
          </span>
        )}
        <img
          src={p.image}
          alt={`${p.brand} ${p.model} ${p.colorway}`}
          loading="lazy"
          width={1200}
          height={900}
          className="w-full h-full object-contain p-6 transition-transform duration-300 ease-out group-hover:scale-[1.03]"
        />
      </div>
      <div className="pt-3 flex items-start justify-between gap-3">
        <div>
          <p className="label-xs text-mid">{p.brand}</p>
          <h3 className="font-sans text-[13px] font-medium uppercase tracking-wide mt-1">
            {p.name}
          </h3>
          <p className="text-[11px] text-mid mt-0.5">{p.colorway}</p>
        </div>
        <p className="text-[14px] font-medium font-mono whitespace-nowrap">
          {formatIDR(p.retailPrice)}
        </p>
      </div>
    </Link>
  );
}
