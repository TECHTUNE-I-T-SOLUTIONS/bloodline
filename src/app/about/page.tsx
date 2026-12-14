import Link from "next/link";
export const metadata = {
  title: "About",
  description: "Learn about BLOODLINE, an editorial publication on love, relationships, marriage, heartbreak and healing.",
};

export default function AboutPage() {
  return (
    <main>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border">
        <div className="pointer-events-none absolute -top-32 -right-24 h-96 w-96 rounded-full bg-gold-soft/60 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-40 -left-24 h-[28rem] w-[28rem] rounded-full bg-blood-soft/60 blur-3xl" />
        <div className="relative mx-auto max-w-4xl px-4 py-20 md:px-6 md:py-28">
          <span className="eyebrow">About BLOODLINE</span>
          <h1 className="font-display text-5xl font-bold leading-tight md:text-6xl">
            A publication for every kind of love.
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
            BLOODLINE is an editorial publication devoted to love and
            relationships. We publish thoughtful, practical writing for every
            relationship status — single, dating, committed, married, separated,
            or rebuilding — and for every stage of love: the spark, the
            partnership, the conflict, the healing.
          </p>
        </div>
      </section>

      {/* Mission & approach */}
      <section className="mx-auto max-w-4xl px-4 py-16 md:px-6">
        <div className="grid gap-8 md:grid-cols-2">
          <div className="rounded-xl border border-border bg-card p-8">
            <h2 className="font-display text-2xl font-bold">Our mission</h2>
            <p className="mt-4 text-muted-foreground">
              To publish honest, useful writing that helps readers understand
              themselves and the people they love. We believe clarity is a form
              of care.
            </p>
          </div>
          <div className="rounded-xl border border-border bg-card p-8">
            <h2 className="font-display text-2xl font-bold">Our approach</h2>
            <p className="mt-4 text-muted-foreground">
              We favour substance over noise: well-researched, well-edited
              pieces without gossip, judgement or clickbait. Every article earns
              its place.
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="border-t border-border bg-muted/40">
        <div className="mx-auto max-w-4xl px-4 py-16 md:px-6">
          <h2 className="font-display text-3xl font-bold">Our values</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {[
              { title: "Honest", body: "We write plainly, without hype or hidden agendas." },
              { title: "Useful", body: "Every piece is designed to be applied, not just read." },
              { title: "Human", body: "Real stories, real people, real outcomes." },
            ].map((v) => (
              <div key={v.title} className="rounded-xl border border-border bg-card p-6">
                <h3 className="font-display text-xl font-bold">{v.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{v.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What we cover */}
      <section className="mx-auto max-w-4xl px-4 py-16 md:px-6">
        <h2 className="font-display text-3xl font-bold">What we cover</h2>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2">
          {["Love and relationships", "Dating and marriage", "Relationship advice", "Heartbreak and healing", "Personal stories", "Family and partnership"].map((t) => (
            <li key={t} className="flex items-center gap-3 rounded-lg border border-border bg-card px-4 py-3 text-sm">
              <span className="h-2 w-2 rounded-full bg-blood" />
              {t}
            </li>
          ))}
        </ul>
      </section>

      {/* Editorial standards */}
      <section className="border-t border-border bg-muted/40">
        <div className="mx-auto max-w-4xl px-4 py-16 md:px-6">
          <h2 className="font-display text-2xl font-bold">Editorial standards</h2>
          <p className="mt-4 text-muted-foreground">
            Every article is reviewed for accuracy, tone and usefulness before
            publication. We welcome feedback and corrections from our readers,
            and we hold ourselves to the same standard we ask of the work we
            publish.
          </p>
          <div className="mt-8">
            <Link
              href="/contact"
              className="inline-block rounded-full bg-blood px-6 py-3 font-semibold text-white transition-colors hover:bg-blood-dark"
            >
              Get in touch
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

