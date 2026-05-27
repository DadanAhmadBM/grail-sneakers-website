import { createFileRoute, Link } from "@tanstack/react-router";
import { Layout } from "@/components/site/Layout";
import { ProductCard } from "@/components/site/ProductCard";
import { products, brands } from "@/data/products";
import { useMemo, useState } from "react";
import { X } from "lucide-react";
import { Reveal } from "@/components/site/Reveal";

export const Route = createFileRoute("/catalog")({
  head: () => ({
    meta: [
      { title: "Catalog — GRAIL®" },
      { name: "description", content: "Browse the GRAIL® sneaker catalog. Filter by brand, category, and release. Curated for the culture." },
    ],
  }),
  validateSearch: (s: Record<string, unknown>) => ({
    brand: typeof s.brand === "string" ? s.brand : undefined,
    sort: typeof s.sort === "string" ? s.sort : "newest",
  }),
  component: Catalog,
});

const categories = ["lifestyle", "basketball", "running", "retro", "collab", "skate"];

function Catalog() {
  const { brand, sort } = Route.useSearch();
  const navigate = Route.useNavigate();
  const [cats, setCats] = useState<string[]>([]);
  const [q, setQ] = useState("");

  const list = useMemo(() => {
    let r = [...products];
    if (brand) r = r.filter((p) => p.brandSlug === brand);
    if (cats.length) r = r.filter((p) => p.category.some((c) => cats.includes(c)));
    if (q.length >= 2) {
      const s = q.toLowerCase();
      r = r.filter((p) => `${p.name} ${p.brand} ${p.colorway} ${p.sku}`.toLowerCase().includes(s));
    }
    if (sort === "price-asc") r.sort((a, b) => a.retailPrice - b.retailPrice);
    else if (sort === "price-desc") r.sort((a, b) => b.retailPrice - a.retailPrice);
    else if (sort === "az") r.sort((a, b) => a.name.localeCompare(b.name));
    return r;
  }, [brand, cats, q, sort]);

  return (
    <Layout>
      <section className="border-b hairline">
        <Reveal variant="up" duration={1000}>
          <div className="container-grail py-12 md:py-20">
            <p className="label-sm text-mid mb-3">◆ CATALOG</p>
            <h1 className="font-display text-6xl md:text-9xl leading-[0.85]">The Index.</h1>
            <p className="mt-4 text-mid max-w-xl">Every sneaker we've logged, filterable. Display-only — pricing reflects retail at release.</p>
          </div>
        </Reveal>
      </section>

      <section className="container-grail py-10 grid lg:grid-cols-[260px_1fr] gap-8">
        {/* FILTERS */}
        <Reveal variant="left" duration={1000}>
          <aside className="space-y-8">
            <div>
              <input
                type="search"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="SEARCH (MIN 2 CHARS)"
                className="w-full bg-transparent border hairline px-4 py-3 label-sm outline-none focus:bg-[var(--color-card)]"
              />
            </div>
            <div>
              <h3 className="label-sm mb-3">Brand</h3>
              <ul className="space-y-2">
                <li>
                  <button
                    className={`label-sm hover:text-acid ${!brand ? "underline underline-offset-4" : "text-mid"}`}
                    onClick={() => navigate({ search: { sort, brand: undefined } })}
                  >All Brands</button>
                </li>
                {brands.map((b) => (
                  <li key={b.slug}>
                    <button
                      className={`label-sm hover:text-acid ${brand === b.slug ? "underline underline-offset-4" : "text-mid"}`}
                      onClick={() => navigate({ search: { sort, brand: b.slug } })}
                    >{b.name}</button>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="label-sm mb-3">Category</h3>
              <ul className="space-y-2">
                {categories.map((c) => (
                  <li key={c}>
                    <label className="flex items-center gap-2 label-sm cursor-pointer text-mid hover:text-ink">
                      <input
                        type="checkbox"
                        checked={cats.includes(c)}
                        onChange={(e) => setCats(e.target.checked ? [...cats, c] : cats.filter((x) => x !== c))}
                        className="accent-ink"
                      />
                      {c}
                    </label>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </Reveal>

        {/* RESULTS */}
        <Reveal variant="up" duration={1000} key={list.length + q + cats.join("-") + (brand || "")}>
          <div>
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <p className="label-sm text-mid">Showing {list.length} of {products.length} results</p>
              <div className="flex items-center gap-3">
                <span className="label-xs text-mid">SORT</span>
                <select
                  value={sort}
                  onChange={(e) => navigate({ search: { brand, sort: e.target.value } })}
                  className="bg-transparent border hairline px-3 py-2 label-sm"
                >
                  <option value="newest">Newest</option>
                  <option value="price-asc">Price ↑</option>
                  <option value="price-desc">Price ↓</option>
                  <option value="az">A–Z</option>
                </select>
              </div>
            </div>

            {(brand || cats.length > 0) && (
              <div className="flex flex-wrap gap-2 mb-6">
                {brand && (
                  <button onClick={() => navigate({ search: { sort, brand: undefined } })}
                    className="inline-flex items-center gap-2 label-xs bg-ink text-paper px-3 py-1">
                    BRAND: {brand} <X className="size-3" />
                  </button>
                )}
                {cats.map((c) => (
                  <button key={c} onClick={() => setCats(cats.filter((x) => x !== c))}
                    className="inline-flex items-center gap-2 label-xs bg-ink text-paper px-3 py-1">
                    {c} <X className="size-3" />
                  </button>
                ))}
              </div>
            )}

            {list.length === 0 ? (
              <div className="border hairline p-16 text-center">
                <h3 className="font-display text-4xl mb-2">No Grail Found.</h3>
                <p className="text-mid mb-6">Clear some filters and hunt again.</p>
                <Link to="/catalog" className="inline-block bg-acid text-ink px-6 py-3 label-sm">Reset</Link>
              </div>
            ) : (
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-6">
                {list.map((p) => <ProductCard key={p.id} p={p} />)}
              </div>
            )}
          </div>
        </Reveal>
      </section>
    </Layout>
  );
}
