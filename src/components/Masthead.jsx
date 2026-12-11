import { useEffect, useState } from "react";
import useNow from "../hooks/useNow";
import { paper, sections } from "../data/content";

const IST = "Asia/Kolkata";

function toRoman(n) {
  const map = [[10, "X"], [9, "IX"], [5, "V"], [4, "IV"], [1, "I"]];
  let out = "";
  for (const [v, s] of map) while (n >= v) { out += s; n -= v; }
  return out;
}

function dayOfYear(d) {
  const start = Date.UTC(d.getUTCFullYear(), 0, 0);
  return Math.floor((d.getTime() - start) / 86400000);
}

export default function Masthead() {
  const now = useNow(1000);
  const hourIST = Number(new Intl.DateTimeFormat("en-GB", { hour: "numeric", hour12: false, timeZone: IST }).format(now));
  const edition = hourIST < 12 ? "Morning Edition" : hourIST < 18 ? "Afternoon Edition" : "Late Night Edition";
  const date = new Intl.DateTimeFormat("en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: IST }).format(now);
  const time = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", second: "2-digit", timeZone: IST }).format(now);
  const vol = toRoman(now.getFullYear() - paper.founded + 1);

  return (
    <header id="front" className="mx-auto max-w-7xl px-5 pt-5 sm:px-8">
      {/* Edition strip */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-ink-700 pb-3 font-mono text-[10.5px] uppercase tracking-[0.18em] text-paper-mute sm:text-[11px]">
        <span>Vol. {vol} · No. {dayOfYear(now)}</span>
        <span className="hidden md:inline">{edition} · {paper.city}</span>
        <span className="flex items-center gap-2 text-paper-dim">
          <span className="inline-block h-1.5 w-1.5 animate-blink rounded-full bg-press" aria-hidden />
          Live <time dateTime={now.toISOString()} className="tabular-nums">{time} IST</time>
        </span>
      </div>

      {/* Nameplate */}
      <div className="py-6 text-center sm:py-8">
        <h1 className="headline reveal select-none text-[clamp(2.9rem,11.5vw,9.75rem)] font-black leading-[0.86]">
          The Shelby Times
        </h1>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 font-display text-sm italic text-paper-dim sm:mt-9 sm:text-base">
          <span>&ldquo;{paper.motto}&rdquo;</span>
          <span aria-hidden className="hidden text-paper-mute sm:inline">◆</span>
          <span className="not-italic font-mono text-[11px] uppercase tracking-[0.2em] text-paper-mute">{date}</span>
        </div>
      </div>
      <div className="rule-double" />
    </header>
  );
}

// Sticky section bar with a reading-progress line, like turning pages.
export function SectionNav() {
  const [progress, setProgress] = useState(0);
  const [active, setActive] = useState("front");
  const [stuck, setStuck] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      setProgress(max > 0 ? h.scrollTop / max : 0);
      setStuck(h.scrollTop > 260);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  return (
    <nav aria-label="Sections" className="sticky top-0 z-50 border-b border-ink-700 bg-ink-950/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center gap-4 px-5 sm:px-8">
        <a
          href="#front"
          aria-label="Back to the front page"
          className={`headline shrink-0 overflow-hidden text-lg font-black transition-all duration-500 ${stuck ? "max-w-[3rem] opacity-100" : "max-w-0 opacity-0"}`}
        >
          TST
        </a>
        <ul className="no-scrollbar flex flex-1 items-center gap-1 overflow-x-auto py-2.5 sm:justify-center">
          {sections.map((s) => (
            <li key={s.id} className="shrink-0">
              <a
                href={`#${s.id}`}
                aria-current={active === s.id ? "true" : undefined}
                className={`group flex items-baseline gap-1.5 rounded-sm px-2.5 py-1 text-[13px] transition-colors ${active === s.id ? "text-paper" : "text-paper-mute hover:text-paper"}`}
              >
                <span className={`font-mono text-[10px] ${active === s.id ? "text-press" : "text-paper-mute/70"}`}>{s.page}</span>
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div className="absolute bottom-[-1px] left-0 h-px bg-press transition-[width] duration-150" style={{ width: `${progress * 100}%` }} aria-hidden />
    </nav>
  );
}
