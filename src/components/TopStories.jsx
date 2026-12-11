import { stories } from "../data/content";

function SectionHead({ page, title, note }) {
  return (
    <div className="reveal mb-8 flex flex-wrap items-end justify-between gap-3 border-b-2 border-paper pb-3">
      <h2 className="headline flex items-baseline gap-3 text-4xl font-black sm:text-5xl">
        <span className="font-mono text-xs font-normal tracking-normal text-press">{page}</span>
        {title}
      </h2>
      {note && <p className="section-label">{note}</p>}
    </div>
  );
}
export { SectionHead };

function StoryLink({ story, className = "" }) {
  if (!story.href) {
    return (
      <span className={`font-mono text-[11px] uppercase tracking-[0.14em] text-paper-mute ${className}`}>
        Company product · code is private
      </span>
    );
  }
  return (
    <a
      href={story.href}
      target="_blank"
      rel="noopener noreferrer"
      className={`group inline-flex items-center gap-1.5 text-sm font-semibold text-paper ${className}`}
    >
      <span className="ink-link">{story.cta}</span>
      <span aria-hidden className="text-press transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5">↗</span>
    </a>
  );
}

function Stack({ items }) {
  return (
    <ul className="flex flex-wrap gap-x-3 gap-y-1 font-mono text-[11px] text-paper-mute">
      {items.map((s) => (
        <li key={s}>#{s.replace(/\s+/g, "")}</li>
      ))}
    </ul>
  );
}

export default function TopStories() {
  const [main, second, third, ...briefs] = stories;

  return (
    <section id="work" aria-label="Top stories: work" className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
      <SectionHead page="A2" title="Top Stories" note="Selected work · production first" />

      {/* Main story */}
      <article className="reveal grid grid-cols-1 gap-8 border-b border-ink-700 pb-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="kicker">{main.kicker}</p>
          <h3 className="headline mt-3 text-4xl font-extrabold leading-[1.02] sm:text-5xl">{main.headline}</h3>
          <p className="mt-4 font-mono text-xs uppercase tracking-[0.16em] text-paper-mute">
            {main.title} · {main.when}
          </p>
          <blockquote className="mt-8 border-l-2 border-press pl-5 font-display text-2xl italic leading-snug text-paper-dim">
            “Keep it or pass it. The feed learns from every tap.”
          </blockquote>
        </div>
        <div className="lg:col-span-7">
          <p className="dropcap text-[1.05rem] leading-[1.75] text-paper-dim md:columns-2 md:gap-8">{main.body}</p>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-ink-700 pt-4">
            <Stack items={main.stack} />
            <StoryLink story={main} />
          </div>
        </div>
      </article>

      {/* Two secondary stories */}
      <div className="grid grid-cols-1 border-b border-ink-700 md:grid-cols-2 md:divide-x md:divide-ink-700">
        {[second, third].map((s, i) => (
          <article key={s.id} className="reveal flex flex-col py-10 md:px-8 md:first:pl-0 md:last:pr-0" style={{ "--d": `${i * 120}ms` }}>
            <p className="kicker">{s.kicker}</p>
            <h3 className="headline mt-3 text-3xl font-bold leading-tight">{s.headline}</h3>
            <p className="mt-1 font-mono text-xs uppercase tracking-[0.16em] text-paper-mute">
              {s.title} · {s.when}
            </p>
            <p className="mt-4 leading-relaxed text-paper-dim">{s.body}</p>
            <div className="mt-auto flex flex-wrap items-center justify-between gap-4 pt-6">
              <Stack items={s.stack} />
              <StoryLink story={s} />
            </div>
          </article>
        ))}
      </div>

      {/* Briefs */}
      <div className="pt-8">
        <p className="section-label reveal">In brief</p>
        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-ink-700">
          {briefs.map((s, i) => (
            <article
              key={s.id}
              className="reveal group flex flex-col border-t border-ink-700 py-6 sm:pr-6 lg:border-t-0 lg:px-6 lg:first:pl-0 lg:last:pr-0"
              style={{ "--d": `${i * 90}ms` }}
            >
              <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-paper-mute">
                {s.kicker} · {s.when}
              </p>
              <h3 className="headline mt-2 text-xl font-bold leading-snug transition-colors group-hover:text-press">{s.headline}</h3>
              <p className="mt-1 text-sm font-semibold text-paper">{s.title}</p>
              <p className="mt-2 text-sm leading-relaxed text-paper-dim">{s.body}</p>
              <div className="mt-auto pt-4">
                <StoryLink story={s} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
