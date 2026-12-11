import { useEffect, useState } from "react";
import { tickers } from "../data/content";

// Skills as a stock ticker. Prices take a small random walk so the tape
// feels live; "bear" tickers (sleep, bugs) only ever trend down.
function step(prev) {
  return prev.map((t) => {
    const drift = (Math.random() - (t.bear ? 0.62 : 0.42)) * 0.9;
    const price = Math.max(0.5, +(t.price + drift).toFixed(2));
    return { ...t, change: +(((price - t.base) / t.base) * 100).toFixed(2), price };
  });
}

export default function Ticker() {
  const [rows, setRows] = useState(() =>
    tickers.map((t) => ({ ...t, price: t.base, change: t.bear ? -1.8 : 1.2 }))
  );

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setRows(step), 2200);
    return () => clearInterval(id);
  }, []);

  const tape = [...rows, ...rows]; // doubled so the marquee loops seamlessly

  return (
    <div className="group relative overflow-hidden border-b border-ink-700 bg-ink-900" aria-label="Skills ticker">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-ink-900 to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-ink-900 to-transparent" />
      <ul className="flex w-max animate-marquee items-center py-2 font-mono text-[12px] group-hover:[animation-play-state:paused]">
        {tape.map((t, i) => {
          const up = t.change >= 0;
          return (
            <li key={i} className="flex items-center gap-2 px-5" aria-hidden={i >= rows.length}>
              <span className="font-semibold text-paper">{t.sym}</span>
              <span className="tabular-nums text-paper-dim">{t.price.toFixed(2)}</span>
              <span className={`tabular-nums ${up ? "text-up" : "text-down"}`}>
                {up ? "▲" : "▼"} {Math.abs(t.change).toFixed(2)}%
              </span>
              <span className="ml-3 text-ink-600" aria-hidden>│</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
