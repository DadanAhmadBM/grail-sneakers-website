import { createFileRoute, Link } from "@tanstack/react-router";
import { Layout } from "@/components/site/Layout";
import { Ticker } from "@/components/site/Ticker";
import { ProductCard } from "@/components/site/ProductCard";
import { Countdown } from "@/components/site/Countdown";
import { products, brands } from "@/data/products";
import hero from "@/assets/hero.jpg";
import ed1 from "@/assets/editorial-1.jpg";
import { Reveal } from "@/components/site/Reveal";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "GRAIL® — Every Sneaker Has Its Story" },
      { name: "description", content: "GRAIL® is Indonesia's curated sneaker culture hub — drops, brands, releases, and the stories behind the silhouettes." },
      { property: "og:title", content: "GRAIL® — Every Sneaker Has Its Story" },
      { property: "og:description", content: "Digital catalog and culture hub for sneakerheads in Indonesia." },
    ],
  }),
  component: Home,
});

function Home() {
  const trending = products.filter((p) => p.isFeatured).slice(0, 3);
  const newArrivals = products.filter((p) => p.isNew);
  const upcoming = products.find((p) => p.releaseDate);

  return (
    <Layout>
      {/* HERO */}
      <section className="relative h-[85vh] md:h-screen w-full overflow-hidden bg-ink text-paper">
        <img
          src={hero}
          alt="Sneaker culture editorial"
          width={1920}
          height={1280}
          className="absolute inset-0 w-full h-full object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/30 to-transparent" />
        <div className="absolute inset-0 container-grail flex flex-col justify-between py-10 md:py-16">
          <div className="flex justify-between items-start">
            <span className="label-sm">EST. 2026 — JAKARTA</span>
            <span className="label-sm hidden md:inline">SS / 26 EDITION 01</span>
          </div>
          <div className="max-w-4xl">
            <Reveal variant="up" duration={1200} delay={200}>
              <p className="label-sm mb-6 text-acid">◆ CURATED FOR THE CULTURE</p>
              <h1 className="font-display text-[18vw] md:text-[10vw] leading-[0.85] tracking-tight">
                EVERY<br />SNEAKER HAS<br />ITS STORY.
              </h1>
              <p className="mt-6 max-w-md text-[14px] text-paper/70">
                Digital catalog & culture hub for sneakerheads in Indonesia. Drop schedules,
                brand breakdowns, and the silhouettes that define right now.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link to="/catalog" className="bg-acid text-ink px-6 py-4 label-sm hover:bg-paper transition-colors">
                  Explore Collection →
                </Link>
                <Link to="/releases" className="border hairline border-paper/30 text-paper px-6 py-4 label-sm hover:bg-paper hover:text-ink transition-colors">
                  Release Calendar
                </Link>
              </div>
            </Reveal>
          </div>
          <div className="flex justify-center label-xs text-paper/60">
            ↓ SCROLL
          </div>
        </div>
      </section>

      <Ticker />

      {/* NEW ARRIVALS */}
      <section className="container-grail py-20 md:py-32">
        <Reveal variant="up" duration={1000}>
          <div className="flex items-end justify-between gap-6 mb-10 md:mb-16">
            <div>
              <p className="label-sm text-mid mb-3">◆ 01 / DROP</p>
              <h2 className="font-display text-6xl md:text-8xl">New<br />Arrivals.</h2>
            </div>
            <Link to="/catalog" className="label-sm underline underline-offset-4">View All →</Link>
          </div>
        </Reveal>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {newArrivals.map((p, idx) => (
            <Reveal key={p.id} variant="up" duration={1000} delay={idx * 150}>
              <ProductCard p={p} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* SPECIAL EDITION — DARK */}
      <section className="bg-ink text-paper">
        <div className="container-grail py-20 md:py-32">
          <Reveal variant="up" duration={1000}>
            <div className="flex items-end justify-between gap-6 mb-10 md:mb-16">
              <div>
                <p className="label-sm text-acid mb-3">◆ 02 / SPECIAL EDITION</p>
                <h2 className="font-display text-6xl md:text-8xl">Hunt The<br />Limited.</h2>
              </div>
            </div>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {trending.map((p, idx) => (
              <Reveal key={p.id} variant="scale" duration={1200} delay={idx * 150}>
                <Link to="/product/$slug" params={{ slug: p.slug }} className="group">
                  <div className="relative aspect-[3/4] bg-[oklch(0.22_0_0)] overflow-hidden">
                    <img src={p.image} alt={p.name} loading="lazy" className="w-full h-full object-contain p-8 group-hover:scale-[1.03] transition-transform duration-300" />
                    <span className="absolute top-4 left-4 label-xs bg-acid text-ink px-2 py-1">
                      {p.availability === "upcoming" ? "UPCOMING" : "LIMITED"}
                    </span>
                    <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-ink to-transparent">
                      <p className="label-xs text-acid">{p.brand}</p>
                      <h3 className="font-display text-3xl mt-1">{p.name}</h3>
                      <p className="text-[11px] text-paper/60 mt-1">{p.colorway} · {p.sku}</p>
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* COUNTDOWN — UPCOMING DROP */}
      {upcoming && (
        <section className="container-grail py-20 md:py-32">
          <Reveal variant="scale" duration={1200}>
            <div className="grid md:grid-cols-2 gap-8 items-center border hairline">
              <div className="aspect-square bg-[var(--color-card)] flex items-center justify-center">
                <img src={upcoming.image} alt={upcoming.name} loading="lazy" className="w-full h-full object-contain p-12" />
              </div>
              <div className="p-8 md:p-12">
                <p className="label-sm text-mid mb-4">◆ NEXT DROP</p>
                <h3 className="font-display text-5xl md:text-7xl leading-[0.9]">{upcoming.name}</h3>
                <p className="text-mid mt-4">{upcoming.colorway} · {upcoming.sku}</p>
                <div className="my-8 border-y hairline py-6">
                  <p className="label-xs text-mid mb-2">RELEASES IN</p>
                  <Countdown iso={upcoming.releaseDate!} />
                </div>
                <Link to="/product/$slug" params={{ slug: upcoming.slug }} className="inline-block bg-ink text-paper px-6 py-4 label-sm hover:bg-acid hover:text-ink transition-colors">
                  See Details →
                </Link>
              </div>
            </div>
          </Reveal>
        </section>
      )}

      {/* BRANDS LIST */}
      <section className="container-grail py-20 md:py-32">
        <Reveal variant="up" duration={1000}>
          <p className="label-sm text-mid mb-3">◆ 03 / BRANDS</p>
          <h2 className="font-display text-6xl md:text-8xl mb-12">Brand<br />Universe.</h2>
        </Reveal>
        <div className="border-t hairline">
          {brands.slice(0, 5).map((b, i) => (
            <Reveal key={b.slug} variant="up" duration={1000} delay={i * 100}>
              <Link
                to="/brands"
                className="group grid grid-cols-[80px_1fr_auto] md:grid-cols-[120px_1fr_1fr_auto] items-center gap-6 py-6 border-b hairline hover:bg-[var(--color-card)] transition-colors"
              >
                <span className="font-mono text-[11px] text-mid">0{i + 1}</span>
                <span className="font-display text-3xl md:text-5xl">{b.name}</span>
                <span className="hidden md:block label-xs text-mid">{b.description}</span>
                <span className="label-sm group-hover:text-acid">→</span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* EDITORIAL */}
      <section className="bg-ink text-paper">
        <div className="container-grail py-20 md:py-32 grid md:grid-cols-2 gap-12 items-center">
          <Reveal variant="left" duration={1200}>
            <div className="aspect-[4/5] overflow-hidden">
              <img src={ed1} alt="Editorial sneaker culture" loading="lazy" className="w-full h-full object-cover grayscale" />
            </div>
          </Reveal>
          <Reveal variant="right" duration={1200} delay={200}>
            <div>
              <p className="label-sm text-acid mb-3">◆ EDITORIAL</p>
              <h2 className="font-display text-5xl md:text-7xl leading-[0.9]">The Hunt<br />Starts Here.</h2>
              <p className="mt-6 text-paper/70 max-w-md text-[15px] leading-relaxed">
                We're not selling shoes. We're documenting a culture — from Jakarta rooftops
                to Bandung backstreets. Every silhouette logged. Every drop tracked.
              </p>
              <Link to="/about" className="mt-8 inline-block label-sm text-acid underline underline-offset-4">
                Read Our Story →
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </Layout>
  );
}
