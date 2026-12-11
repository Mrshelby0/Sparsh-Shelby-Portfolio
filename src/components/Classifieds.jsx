import { classifieds, person } from "../data/content";
import { SectionHead } from "./TopStories";
import { RESUME_URL } from "../lib/site";

function Ad({ title, children, featured = false, d = 0 }) {
  return (
    <div
      className={`reveal mb-5 break-inside-avoid border p-5 ${featured ? "border-press bg-press/[0.06]" : "border-ink-700 bg-ink-900/60"}`}
      style={{ "--d": `${d}ms` }}
    >
      <p className={`font-mono text-[11px] font-semibold uppercase tracking-[0.2em] ${featured ? "text-press" : "text-paper-mute"}`}>{title}</p>
      <div className="mt-3">{children}</div>
    </div>
  );
}

export default function Classifieds() {
  const { skills, notices } = classifieds;
  return (
    <section id="classifieds" aria-label="Classifieds: skills and certifications" className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
      <SectionHead page="C1" title="Classifieds" note="Skills, certifications & other notices" />

      <div className="columns-1 gap-5 sm:columns-2 lg:columns-3">
        <Ad title="Situations wanted" featured>
          <p className="headline text-2xl font-bold leading-tight">Full-stack developer seeks hard problems.</p>
          <p className="mt-2 text-sm leading-relaxed text-paper-dim">
            React + Django. Ships features end to end and writes the docs too. Freelance or full-time; remote or {person.location.split(",")[0]}.
          </p>
          <a href="#letters" className="mt-3 inline-block font-mono text-xs uppercase tracking-[0.14em] text-press">
            <span className="ink-link">Reply to box C2 →</span>
          </a>
        </Ad>

        {skills.map((g, i) => (
          <Ad key={g.heading} title={`For hire · ${g.heading}`} d={(i + 1) * 70}>
            <ul className="flex flex-wrap gap-1.5">
              {g.items.map((s) => (
                <li key={s} className="border border-ink-600 px-2 py-0.5 text-[13px] text-paper-dim transition-colors hover:border-paper hover:text-paper">
                  {s}
                </li>
              ))}
            </ul>
          </Ad>
        ))}

        <Ad title="Free to a good home" d={360}>
          <p className="text-sm leading-relaxed text-paper-dim">One résumé, lightly used, single page. Collect any time.</p>
          <a href={RESUME_URL} download className="mt-3 inline-flex items-center gap-2 bg-paper px-3 py-1.5 text-xs font-semibold text-ink-950 transition hover:bg-press">
            Download PDF ↓
          </a>
        </Ad>

        <Ad title="Public notices" d={420}>
          <ul className="divide-y divide-ink-700">
            {notices.map((n) => (
              <li key={n.name} className="py-2.5 first:pt-0 last:pb-0">
                <a href={n.href || n.img} target="_blank" rel="noopener noreferrer" className="group block">
                  <span className="block text-sm font-semibold leading-snug text-paper group-hover:text-press">{n.name}</span>
                  <span className="font-mono text-[11px] text-paper-mute">
                    {n.issuer} · {n.year} · {n.href ? "verify ↗" : "view ↗"}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </Ad>

        <Ad title="Lost & found" d={480}>
          <p className="text-sm italic leading-relaxed text-paper-dim">
            LOST: one semicolon, last seen in production. FOUND: two hundred more in a pull request. Owner please collect.
          </p>
        </Ad>
      </div>
    </section>
  );
}
