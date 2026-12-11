import { opinion } from "../data/content";
import { SectionHead } from "./TopStories";
import { LINKS } from "../lib/site";

const fmt = (d) => new Date(d).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });

export default function Opinion() {
  return (
    <section id="opinion" aria-label="Opinion: writing" className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
      <SectionHead page="B4" title="Opinion" note="Columns by Sparsh Sharma, on Medium" />
      <div className="grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-0 md:divide-x md:divide-ink-700">
        {opinion.map((o, i) => (
          <article key={o.href} className="reveal group md:px-7 md:first:pl-0 md:last:pr-0" style={{ "--d": `${i * 110}ms` }}>
            <a href={o.href} target="_blank" rel="noopener noreferrer" className="block">
              <div className="aspect-[16/10] overflow-hidden bg-ink-800">
                <img
                  src={o.img}
                  alt=""
                  loading="lazy"
                  className="h-full w-full object-cover grayscale transition duration-700 group-hover:scale-[1.03] group-hover:grayscale-0"
                />
              </div>
              <p className="mt-4 font-mono text-[10.5px] uppercase tracking-[0.18em] text-paper-mute">
                {fmt(o.date)} · {o.read} read
              </p>
              <h3 className="headline mt-2 text-2xl font-bold leading-snug">
                <span className="ink-link">{o.title}</span>
              </h3>
              <p className="mt-2 font-display italic leading-relaxed text-paper-dim">{o.dek}</p>
            </a>
          </article>
        ))}
      </div>
      <p className="reveal mt-10 text-center text-sm text-paper-dim">
        More columns on{" "}
        <a href={LINKS.medium} target="_blank" rel="noopener noreferrer" className="ink-link font-semibold text-paper">
          Medium ↗
        </a>
      </p>
    </section>
  );
}
