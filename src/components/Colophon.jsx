import { paper, person } from "../data/content";

export default function Colophon() {
  const year = new Date().getFullYear();
  return (
    <footer className="mx-auto max-w-7xl px-5 pb-10 pt-6 sm:px-8">
      <div className="rule-double" />
      <div className="flex flex-col items-center gap-3 pt-8 text-center">
        <p className="headline text-4xl font-black sm:text-5xl">{paper.name}</p>
        <p className="max-w-md font-display text-sm italic text-paper-dim">
          Written, designed and printed by {person.name} in {paper.city}, with React, Tailwind and too much chai.
        </p>
        <p className="mt-2 font-mono text-[10.5px] uppercase tracking-[0.2em] text-paper-mute">
          © {paper.founded}–{year} {person.name} · All rights reserved ·{" "}
          <a href="#front" className="ink-link text-paper-dim">Back to A1 ↑</a>
        </p>
      </div>
    </footer>
  );
}
