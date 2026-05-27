import { createFileRoute, Link } from "@tanstack/react-router";
import { Layout } from "@/components/site/Layout";
import ed2 from "@/assets/editorial-2.jpg";
import ed1 from "@/assets/editorial-1.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "Our Story — GRAIL®" },
      { name: "description", content: "GRAIL® is a curator and gatekeeper of sneaker culture in Indonesia. Built for the hunt." },
      { property: "og:title", content: "Our Story — GRAIL®" },
      { property: "og:description", content: "Built for sneakerheads. Every drop tracked. Every silhouette documented." },
    ],
  }),
  component: About,
});

function About() {
  return (
    <Layout>
      <section className="container-grail py-16 md:py-32 grid md:grid-cols-[1fr_1.2fr] gap-12 items-end">
        <div>
          <p className="label-sm text-mid mb-3">◆ OUR STORY</p>
          <h1 className="font-display text-6xl md:text-[8vw] leading-[0.85]">
            Built<br />For The<br />Hunt.
          </h1>
        </div>
        <p className="text-lg md:text-xl leading-relaxed max-w-xl">
          GRAIL® is a digital catalog and culture hub for sneakerheads in Indonesia.
          We don't sell shoes. We document a culture — every drop, every silhouette,
          every story behind the seams.
        </p>
      </section>

      <section className="aspect-[21/9] overflow-hidden">
        <img src={ed1} alt="Sneaker outsole detail on concrete" loading="lazy" className="w-full h-full object-cover grayscale" />
      </section>

      <section className="container-grail py-20 md:py-32 grid md:grid-cols-3 gap-12">
        {[
          { n: "01", h: "Curator", t: "We're collectors first. Every product on GRAIL® was chosen because someone on our team wanted it." },
          { n: "02", h: "Gatekeeper", t: "We don't hype what doesn't deserve it. Quiet drops over loud noise." },
          { n: "03", h: "Documentarian", t: "From the 1984 originals to the capsule released last week. The archive lives here." },
        ].map((b) => (
          <div key={b.n} className="border-t hairline pt-6">
            <span className="font-mono text-[11px] text-mid">{b.n}</span>
            <h3 className="font-display text-4xl mt-3">{b.h}</h3>
            <p className="mt-4 text-mid">{b.t}</p>
          </div>
        ))}
      </section>

      <section className="bg-ink text-paper">
        <div className="container-grail py-20 md:py-32 grid md:grid-cols-2 gap-12 items-center">
          <div className="aspect-[4/5] overflow-hidden">
            <img src={ed2} alt="Hands lacing a sneaker" loading="lazy" className="w-full h-full object-cover" />
          </div>
          <div>
            <p className="label-sm text-acid mb-3">◆ MANIFESTO</p>
            <h2 className="font-display text-5xl md:text-7xl leading-[0.9]">
              Every Sneaker<br />Has Its Story.
            </h2>
            <p className="mt-6 text-paper/70 leading-relaxed">
              The grail isn't the shoe. It's the moment you finally hold it. The years of looking.
              The trips to other cities. The DMs to a kid in Bandung who said his uncle still had
              a deadstock pair in the box. That moment. That's what we're here for.
            </p>
            <p className="mt-6 text-paper/70 leading-relaxed">
              GRAIL® is for the people who already get it. And for the ones who are about to.
            </p>
            <Link to="/catalog" className="mt-10 inline-block bg-acid text-ink px-6 py-4 label-sm hover:bg-paper transition-colors">
              Start The Hunt →
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
