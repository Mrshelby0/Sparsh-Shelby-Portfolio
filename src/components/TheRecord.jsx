import { record } from "../data/content";
import { SectionHead } from "./TopStories";

export default function TheRecord() {
  return (
    <section id="record" aria-label="The record: experience" className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
      <SectionHead page="B1" title="The Record" note="Experience, most recent first" />
      <ol className="border-t border-ink-700">
        {record.map((r, i) => (
          <li
            key={r.org + r.when}
            className="reveal group relative grid grid-cols-1 gap-2 border-b border-ink-700 py-6 transition-colors hover:bg-ink-900 sm:grid-cols-12 sm:gap-6 sm:px-3"
            style={{ "--d": `${i * 70}ms` }}
          >
            <span aria-hidden className="absolute left-0 top-0 h-full w-0.5 origin-top scale-y-0 bg-press transition-transform duration-300 group-hover:scale-y-100" />
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-paper-mute sm:col-span-2 sm:pt-1.5">{r.when}</p>
            <div className="sm:col-span-4">
              <h3 className="headline text-2xl font-bold leading-tight">{r.role}</h3>
              <p className="mt-0.5 text-sm text-press">{r.org}</p>
            </div>
            <p className="leading-relaxed text-paper-dim sm:col-span-6 sm:pt-1">{r.note}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
