import { createFileRoute, Link } from "@tanstack/react-router";
import { Layout } from "@/components/site/Layout";
import { Countdown } from "@/components/site/Countdown";
import { products, formatIDR } from "@/data/products";
import { Reveal } from "@/components/site/Reveal";

export const Route = createFileRoute("/releases")({
  head: () => ({
    meta: [
      { title: "Release Calendar — GRAIL®" },
      { name: "description", content: "Upcoming sneaker drops, raffles, and release dates. Real-time countdown to every confirmed release." },
    ],
  }),
  component: Releases,
});

function Releases() {
  const upcoming = products.filter((p) => p.releaseDate).sort((a, b) =>
    new Date(a.releaseDate!).getTime() - new Date(b.releaseDate!).getTime()
  );

  const methods = ["RAFFLE", "FCFS", "RAFFLE"];

  return (
    <Layout>
      <section className="bg-ink text-paper">
        <Reveal variant="up" duration={1000}>
          <div className="container-grail py-16 md:py-24">
            <p className="label-sm text-acid mb-3">◆ RELEASES</p>
            <h1 className="font-display text-6xl md:text-9xl leading-[0.85]">The Drop<br />Schedule.</h1>
            <p className="mt-4 text-paper/60 max-w-xl">Every confirmed release. Real-time countdown. Don't miss a grail.</p>
          </div>
        </Reveal>
      </section>

      <section className="container-grail py-10">
        <div className="border-y hairline">
          {upcoming.map((p, i) => (
            <Reveal key={p.id} variant="up" duration={1000} delay={i * 100}>
              <div className="grid md:grid-cols-[180px_180px_1fr_auto] gap-6 items-center py-8 border-b hairline last:border-b-0">
                <div className="aspect-square bg-[var(--color-card)] border hairline">
                  <img src={p.image} alt={p.name} loading="lazy" className="w-full h-full object-contain p-4" />
                </div>
                <div>
                  <p className="label-xs text-mid mb-2">COUNTDOWN</p>
                  <Countdown iso={p.releaseDate!} />
                </div>
                <div>
                  <p className="label-xs text-mid">{p.brand}</p>
                  <h3 className="font-display text-3xl md:text-4xl mt-1">{p.name}</h3>
                  <p className="text-mid text-sm mt-1">{p.colorway} · {p.sku}</p>
                  <p className="mt-3 font-mono">{formatIDR(p.retailPrice)}</p>
                  <span className="inline-block mt-3 label-xs bg-acid text-ink px-2 py-1">{methods[i % methods.length]}</span>
                </div>
                <div className="flex flex-col gap-2 items-end">
                  <Link to="/product/$slug" params={{ slug: p.slug }} className="bg-ink text-paper px-5 py-3 label-sm hover:bg-acid hover:text-ink">
                    Remind Me →
                  </Link>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Past / recent */}
        <Reveal variant="up" duration={1000}>
          <h2 className="font-display text-4xl md:text-6xl mt-20 mb-8">Recently Dropped.</h2>
        </Reveal>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {products.filter((p) => !p.releaseDate).slice(0, 4).map((p, idx) => (
            <Reveal key={p.id} variant="scale" duration={1000} delay={idx * 100}>
              <Link to="/product/$slug" params={{ slug: p.slug }} className="group">
                <div className="aspect-square bg-[var(--color-card)] border hairline">
                  <img src={p.image} alt={p.name} loading="lazy" className="w-full h-full object-contain p-6 group-hover:scale-[1.03] transition-transform" />
                </div>
                <p className="label-xs text-mid mt-3">{p.brand}</p>
                <p className="text-[13px] uppercase font-medium">{p.name}</p>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </Layout>
  );
}
