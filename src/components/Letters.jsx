import { useState } from "react";
import { person } from "../data/content";
import { EMAIL, LINKS } from "../lib/site";
import { SectionHead } from "./TopStories";

// Optional: set VITE_WEB3FORMS_KEY in Vercel (free key from web3forms.com)
// and letters arrive straight in your inbox. Without it, the form opens the
// visitor's mail app instead.
const WEB3FORMS_KEY = import.meta.env.VITE_WEB3FORMS_KEY;

const field =
  "w-full border-0 border-b border-ink-600 bg-transparent px-0 py-2 text-paper placeholder:text-paper-mute/70 focus:border-press focus:outline-none focus:ring-0";

export default function Letters() {
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error

  async function onSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const name = String(fd.get("name") || "");
    const email = String(fd.get("email") || "");
    const message = String(fd.get("message") || "");
    const subject = `Letter to the editor from ${name || "a reader"}`;

    if (!WEB3FORMS_KEY) {
      const body = `Dear Editor,\n\n${message}\n\n— ${name}\n${email}`;
      window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ access_key: WEB3FORMS_KEY, subject, name, email, message, from_name: "The Shelby Times" }),
      });
      const data = await res.json();
      if (!data.success) throw new Error(data.message);
      setStatus("sent");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  const elsewhere = [
    { label: "Email", value: EMAIL, href: `mailto:${EMAIL}` },
    { label: "GitHub", value: "@Mrshelby0", href: LINKS.github },
    { label: "LinkedIn", value: "Sparsh Sharma", href: LINKS.linkedin },
    { label: "HackerRank", value: "sparshsharma1409", href: LINKS.hackerrank },
    { label: "Medium", value: "@sparshsharma1409", href: LINKS.medium },
  ];

  return (
    <section id="letters" aria-label="Letters: contact" className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
      <SectionHead page="C2" title="Letters to the Editor" note="Replies usually within a day" />

      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
        <form onSubmit={onSubmit} className="reveal lg:col-span-7" aria-describedby="letters-status">
          <p className="headline text-3xl italic text-paper-dim">Dear Editor,</p>
          <label htmlFor="l-message" className="sr-only">Your message</label>
          <textarea
            id="l-message"
            name="message"
            required
            rows={6}
            placeholder="I'd like to talk about a project, a role, or a bug you shipped…"
            className={`${field} mt-4 resize-y font-display text-lg leading-relaxed`}
          />
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div>
              <label htmlFor="l-name" className="section-label">Signed</label>
              <input id="l-name" name="name" required autoComplete="name" placeholder="Your name" className={field} />
            </div>
            <div>
              <label htmlFor="l-email" className="section-label">Reply to</label>
              <input id="l-email" name="email" type="email" required autoComplete="email" placeholder="you@example.com" className={field} />
            </div>
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-5">
            <button
              type="submit"
              disabled={status === "sending"}
              className="group inline-flex items-center gap-2 bg-press px-6 py-3 text-sm font-semibold text-ink-950 transition hover:bg-paper disabled:opacity-60"
            >
              {status === "sending" ? "Sending to press…" : "Send to press"}
              <span aria-hidden className="transition-transform group-hover:translate-x-1">→</span>
            </button>
            <p id="letters-status" role="status" aria-live="polite" className="text-sm">
              {status === "sent" && <span className="text-up">Received. Your letter is on the editor's desk.</span>}
              {status === "error" && <span className="text-down">The press jammed. Please email {EMAIL} instead.</span>}
            </p>
          </div>
        </form>

        <aside className="reveal lg:col-span-5 lg:border-l lg:border-ink-700 lg:pl-10" style={{ "--d": "150ms" }}>
          <p className="section-label">Other ways to reach the newsroom</p>
          <ul className="mt-3 divide-y divide-ink-700 border-y border-ink-700">
            {elsewhere.map((l) => (
              <li key={l.label}>
                <a
                  href={l.href}
                  target={l.href.startsWith("http") ? "_blank" : undefined}
                  rel={l.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="group flex items-baseline justify-between gap-4 py-3"
                >
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-paper-mute">{l.label}</span>
                  <span className="truncate text-sm text-paper group-hover:text-press">{l.value} ↗</span>
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-6 font-display italic text-paper-dim">{person.available}.</p>
        </aside>
      </div>
    </section>
  );
}
