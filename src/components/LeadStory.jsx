import Sparkline from "./Sparkline";
import { lead, markets, person, sections } from "../data/content";
import { PHOTO_URL, PORTRAIT_URL, RESUME_URL } from "../lib/site";

export default function LeadStory() {
  return (
    <section aria-labelledby="lead-headline" className="mx-auto max-w-7xl px-5 pb-14 pt-8 sm:px-8 sm:pt-10">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-0">
        {/* Lead article */}
        <article className="lg:col-span-8 lg:border-r lg:border-ink-700 lg:pr-10">
          <p className="kicker reveal flex items-center gap-2">
            <span className="inline-block h-2 w-2 animate-blink rounded-full bg-press" aria-hidden />
            {lead.kicker}
          </p>
          <h2 id="lead-headline" className="headline mt-4 text-[clamp(2.5rem,6.3vw,5.4rem)] font-extrabold leading-[0.95]">
            {lead.headline.map((line, i) => (
              <span key={line} className="reveal block" style={{ "--d": `${120 + i * 140}ms` }}>
                {i === 1 ? (
                  <>
                    ships <em className="font-light italic text-press">news &amp; fintech,</em>
                  </>
                ) : (
                  line
                )}
              </span>
            ))}
          </h2>
          <p className="reveal mt-6 max-w-2xl font-display text-xl leading-relaxed text-paper-dim sm:text-[1.35rem]" style={{ "--d": "520ms" }}>
            {lead.dek}
          </p>

          <div className="reveal mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 border-y border-ink-700 py-4" style={{ "--d": "620ms" }}>
            <img src={PHOTO_URL} alt="" width="40" height="40" className="h-10 w-10 rounded-full object-cover grayscale" />
            <div className="min-w-0 text-sm">
              <div>
                By <strong className="font-semibold">{person.name}</strong>
              </div>
              <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-paper-mute">{person.role} · Delhi NCR</div>
            </div>
            <span className="ml-auto inline-flex items-center gap-2 rounded-full border border-up/30 bg-up/10 px-3 py-1 text-xs text-up">
              <span className="h-1.5 w-1.5 rounded-full bg-up" aria-hidden /> {person.available}
            </span>
          </div>

          <div className="reveal mt-7 flex flex-wrap gap-3" style={{ "--d": "720ms" }}>
            <a href="#work" className="group inline-flex items-center gap-2 bg-paper px-5 py-3 text-sm font-semibold text-ink-950 transition hover:bg-press">
              Read the top stories
              <span aria-hidden className="transition-transform group-hover:translate-x-1">→</span>
            </a>
            <a href={RESUME_URL} download className="inline-flex items-center gap-2 border border-ink-600 px-5 py-3 text-sm font-semibold transition hover:border-paper">
              Download résumé <span className="font-mono text-[10px] text-paper-mute">PDF</span>
            </a>
            <a href="#letters" className="inline-flex items-center gap-2 px-2 py-3 text-sm text-paper-dim transition hover:text-paper">
              <span className="ink-link">Write to the editor</span>
            </a>
          </div>
        </article>

        {/* Right rail: photo + index */}
        <aside className="lg:col-span-4 lg:pl-10">
          <figure className="reveal" style={{ "--d": "300ms" }}>
            <div className="halftone aspect-[4/5] overflow-hidden bg-ink-800">
              <img src={PORTRAIT_URL} alt="Sparsh Sharma" width="640" height="800" className="h-full w-full object-cover" />
            </div>
            <figcaption className="mt-2 border-b border-ink-700 pb-3 font-mono text-[10.5px] uppercase leading-relaxed tracking-[0.12em] text-paper-mute">
              {lead.photoCaption} <span className="text-paper-mute/60">Hover for colour.</span>
            </figcaption>
          </figure>

          <div className="reveal mt-6" style={{ "--d": "450ms" }}>
            <p className="section-label">Inside today</p>
            <ol className="mt-3 divide-y divide-ink-700 border-y border-ink-700">
              {sections.slice(1).map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="group flex items-baseline justify-between py-2.5 text-sm">
                    <span className="ink-link">{s.label}</span>
                    <span className="font-mono text-[11px] text-paper-mute group-hover:text-press">{s.page}</span>
                  </a>
                </li>
              ))}
            </ol>
          </div>
        </aside>
      </div>

      {/* Markets strip */}
      <div className="mt-12">
        <div className="flex items-baseline justify-between border-b-2 border-paper pb-2">
          <h3 className="headline text-2xl font-bold">Markets</h3>
          <span className="section-label">Career index · updated live</span>
        </div>
        <dl className="grid grid-cols-1 divide-y divide-ink-700 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {markets.map((m, i) => (
            <div key={m.label} className="reveal flex items-end justify-between gap-4 py-5 sm:px-6 sm:first:pl-0 sm:last:pr-0" style={{ "--d": `${i * 120}ms` }}>
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-paper-mute">{m.label}</dt>
                <dd className="headline mt-1 text-4xl font-extrabold tabular-nums">{m.value}</dd>
                <dd className="mt-1 font-mono text-xs text-up">▲ {m.delta}</dd>
              </div>
              <Sparkline data={m.trend} invert={m.invert} />
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
