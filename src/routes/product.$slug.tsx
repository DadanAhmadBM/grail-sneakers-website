import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Layout } from "@/components/site/Layout";
import { ProductCard } from "@/components/site/ProductCard";
import { Countdown } from "@/components/site/Countdown";
import { formatIDR, getProduct, getRelated } from "@/data/products";
import { useState } from "react";
import { toast } from "sonner";
import { Reveal } from "@/components/site/Reveal";

export const Route = createFileRoute("/product/$slug")({
  loader: ({ params }) => {
    const p = getProduct(params.slug);
    if (!p) throw notFound();
    return { product: p };
  },
  head: ({ loaderData }) => {
    const p = loaderData?.product;
    if (!p) return {};
    return {
      meta: [
        { title: `${p.name} — GRAIL®` },
        { name: "description", content: `${p.brand} ${p.model} in ${p.colorway}. ${p.description.slice(0, 120)}` },
        { property: "og:title", content: `${p.name} — GRAIL®` },
        { property: "og:description", content: p.description },
        { property: "og:image", content: p.image },
      ],
    };
  },
  component: PDP,
  notFoundComponent: () => (
    <Layout>
      <div className="container-grail py-32 text-center">
        <h1 className="font-display text-7xl">No Grail Found.</h1>
        <Link to="/catalog" className="mt-6 inline-block label-sm underline">Back to catalog</Link>
      </div>
    </Layout>
  ),
});

const availBadge: Record<string, { label: string; cls: string }> = {
  available: { label: "IN STOCK", cls: "bg-[oklch(0.72_0.18_145)] text-ink" },
  limited: { label: "LIMITED", cls: "bg-[oklch(0.78_0.16_75)] text-ink" },
  "sold-out": { label: "DEADSTOCK", cls: "bg-[oklch(0.65_0.22_25)] text-paper" },
  upcoming: { label: "UPCOMING", cls: "bg-acid text-ink" },
};

function PDP() {
  const { product } = Route.useLoaderData();
  const related = getRelated(product);
  const [email, setEmail] = useState("");
  const badge = availBadge[product.availability];

  const notify = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return toast.error("Enter a valid email.");
    toast.success(`We'll notify you about ${product.name}.`);
    setEmail("");
  };

  return (
    <Layout>
      {/* Breadcrumb */}
      <div className="container-grail pt-6 label-xs text-mid">
        <Link to="/">HOME</Link> / <Link to="/catalog">CATALOG</Link> / <span className="text-ink">{product.name}</span>
      </div>

      <section className="container-grail py-10 grid lg:grid-cols-2 gap-10">
        {/* Gallery */}
        <Reveal variant="left" duration={1200}>
          <div>
            <div className="aspect-square bg-[var(--color-card)] border hairline relative overflow-hidden">
              <img src={product.image} alt={product.name} className="w-full h-full object-contain p-10" />
              <span className={`absolute top-4 left-4 label-xs px-2 py-1 ${badge.cls}`}>
                {badge.label}
              </span>
            </div>
            <div className="grid grid-cols-4 gap-3 mt-3">
              {[0, 1, 2, 3].map((i) => (
                <div key={i} className="aspect-square bg-[var(--color-card)] border hairline flex items-center justify-center">
                  <img src={product.image} alt="" className="w-full h-full object-contain p-3 opacity-70" />
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Detail */}
        <Reveal variant="right" duration={1200} delay={150}>
          <div>
            <p className="label-sm text-mid">{product.brand}</p>
            <h1 className="font-display text-5xl md:text-7xl leading-[0.9] mt-2">{product.name}</h1>
            <p className="mt-3 text-mid">{product.colorway}</p>

            <div className="mt-6 flex items-end gap-4 border-y hairline py-6">
              <span className="font-mono text-3xl">{formatIDR(product.retailPrice)}</span>
              <span className="label-xs text-mid mb-1">RETAIL</span>
            </div>

            {product.releaseDate && (
              <div className="my-6 border hairline p-4">
                <p className="label-xs text-mid mb-2">DROPS IN</p>
                <Countdown iso={product.releaseDate} />
              </div>
            )}

            <dl className="grid grid-cols-2 gap-y-3 my-6 text-[13px]">
              <dt className="label-xs text-mid">SKU</dt><dd className="font-mono">{product.sku}</dd>
              <dt className="label-xs text-mid">YEAR</dt><dd className="font-mono">{product.releaseYear}</dd>
              <dt className="label-xs text-mid">CATEGORY</dt><dd>{product.category.join(", ")}</dd>
              <dt className="label-xs text-mid">TAGS</dt><dd>{product.tags.join(", ")}</dd>
            </dl>

            <form onSubmit={notify} className="flex border hairline mt-6">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="EMAIL TO BE NOTIFIED"
                className="flex-1 bg-transparent px-4 py-4 label-sm outline-none placeholder:text-mid"
              />
              <button className="bg-ink text-paper px-6 label-sm hover:bg-acid hover:text-ink transition-colors">
                Notify Me →
              </button>
            </form>

            <div className="mt-10">
              <h3 className="label-sm mb-3">Description</h3>
              <p className="text-[15px] leading-relaxed">{product.description}</p>
            </div>
            {product.history && (
              <div className="mt-6">
                <h3 className="label-sm mb-3">History</h3>
                <p className="text-[15px] leading-relaxed text-mid">{product.history}</p>
              </div>
            )}
          </div>
        </Reveal>
      </section>

      {/* Related */}
      <section className="container-grail py-20 border-t hairline">
        <Reveal variant="up" duration={1000}>
          <h2 className="font-display text-4xl md:text-6xl mb-8">Related Grails.</h2>
        </Reveal>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {related.map((p, idx) => (
            <Reveal key={p.id} variant="scale" duration={1000} delay={idx * 100}>
              <ProductCard p={p} />
            </Reveal>
          ))}
        </div>
      </section>
    </Layout>
  );
}
