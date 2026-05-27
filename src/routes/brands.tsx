import { createFileRoute, Link } from "@tanstack/react-router";
import { Layout } from "@/components/site/Layout";
import { brands, getByBrand, getProduct } from "@/data/products";
import { Reveal } from "@/components/site/Reveal";

export const Route = createFileRoute("/brands")({
  head: () => ({
    meta: [
      { title: "Brands — GRAIL®" },
      { name: "description", content: "Every brand in the GRAIL® universe. From court heritage to Tokyo capsules." },
    ],
  }),
  component: Brands,
});

function Brands() {
  return (
    <Layout>
      <section className="container-grail py-16 md:py-24">
        <Reveal variant="up" duration={1000}>
          <p className="label-sm text-mid mb-3">◆ BRANDS</p>
          <h1 className="font-display text-6xl md:text-9xl leading-[0.85]">Brand<br />Universe.</h1>
          <p className="mt-4 text-mid max-w-xl">The roster. Click through to see every silhouette we've catalogued from each house.</p>
        </Reveal>
      </section>

      <section className="border-t hairline">
        {brands.map((b, i) => {
          const feat = getProduct(getByBrand(b.slug)[0]?.slug ?? "");
          return (
            <Reveal key={b.slug} variant="up" duration={1000} delay={i * 100}>
              <Link
                to="/catalog"
                search={{ brand: b.slug, sort: "newest" }}
                className="group block border-b hairline hover:bg-[var(--color-card)]"
              >
                <div className="container-grail grid md:grid-cols-[80px_240px_1fr_auto] gap-8 items-center py-8 md:py-12 relative">
                  <span className="font-mono text-[11px] text-mid">{(i + 1).toString().padStart(2, "0")}</span>
                  {feat && (
                    <div className="h-32 md:h-40">
                      <img src={feat.image} alt={feat.name} loading="lazy" className="h-full object-contain group-hover:scale-[1.05] transition-transform" />
                    </div>
                  )}
                  <div>
                    <h2 className="font-display text-5xl md:text-7xl leading-none">{b.name}</h2>
                    <p className="text-mid mt-3 max-w-md">{b.description}</p>
                    <p className="label-xs text-mid mt-2">{getByBrand(b.slug).length} PRODUCTS IN COLLECTION</p>
                  </div>
                  <span className="label-sm group-hover:text-acid hidden md:block">VIEW COLLECTION →</span>
                </div>
              </Link>
            </Reveal>
          );
        })}
      </section>
    </Layout>
  );
}
