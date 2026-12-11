/*
  Projects.jsx — WOW-level projects section matching the new Hero style
  - Tailwind-only UI, React state for simple tag filter
  - Injects resume projects with periods, summaries, and tech tags
  - Glass cards, gradient accents, subtle grid background
*/

import { useMemo, useState, useEffect, useRef } from "react";

// Defined at module level so the array (and the filter list built from it)
// isn't recreated on every render.
const PROJECTS = [
  {
    title: "NewsMuncher",
    period: "Present",
    category: "Full-stack",
    summary:
      "Personalized news discovery platform: topic feeds, fine-grained feed filters, keep/pass feedback that tunes the feed, a news map, and grouped events and stories. I build features across the React/TypeScript frontend and the Django + Celery backend, from the feed scrubber and multi-step auth modal to the article summarization pipeline.",
    tags: ["React", "TypeScript", "Django", "Celery", "PostgreSQL"],
    href: "https://newsmuncher.com",
    linkLabel: "Visit site",
    featured: true,
  },
  {
    title: "Snift",
    period: "Present",
    category: "Full-stack",
    summary:
      "Stock-analysis product from the NewsMuncher team. I designed the DVM score (Durability, Valuation, Momentum), a composite stock rating with adaptive weighting for missing data, and built quarterly financials with a two-layer cache, plus on-demand news backfill when you click a date on a stock chart.",
    tags: ["Django REST Framework", "Redis", "React", "MUI", "Finance"],
    href: null,
    featured: true,
  },
  {
    title: "WhatsAssist: Telegram channel",
    period: "Nov 2026",
    category: "Full-stack",
    summary:
      "Brought a WhatsApp-based AI assistant to Telegram: one-time account-linking tokens, a webhook with secret-header verification, Celery workers that call the LLM and reply, and the CI/CD environment changes to ship it.",
    tags: ["Django", "Celery", "Telegram Bot API", "GitHub Actions"],
    href: null,
  },
  {
    title: "Anime Avenue",
    period: "Mar 2025 – Apr 2025",
    category: "Frontend",
    summary:
      "E-commerce store for an anime merchandise business: katanas, figures, posters and collectibles, with a Japanese-inspired layout and smooth browsing on every screen size.",
    tags: ["React", "Tailwind CSS", "FastAPI", "E-commerce"],
    href: "https://mrshelby0.github.io/anime-aveniue/",
    linkLabel: "Live demo",
  },
  {
    title: "Pawzz: NGO website",
    period: "Mar 2025 – Apr 2025",
    category: "Frontend",
    summary:
      "Responsive site for an animal-welfare non-profit, with event listings, donation flow and volunteer sign-up.",
    tags: ["React", "Tailwind CSS", "Non-profit"],
    href: "https://mrshelby0.github.io/Pawzz/",
    linkLabel: "Live demo",
  },
  {
    title: "Video Parser",
    period: "Feb 2025",
    category: "Full-stack",
    summary:
      "Upload a video, extract its subtitles with ccextractor, and search the transcript by keyword. Processing runs as Celery tasks, with DynamoDB for storage and search.",
    tags: ["Django", "Celery", "AWS DynamoDB", "Python"],
    href: "https://github.com/adamofarch/video_parser",
    linkLabel: "Source",
  },
  {
    title: "Valorant Esports Assistant",
    period: "Sep 2024",
    category: "AI",
    summary:
      "Scouting assistant that answers questions about players and teams, built on Amazon Bedrock with data stored in S3.",
    tags: ["AWS Bedrock", "S3", "LLM"],
    href: "https://github.com/Mrshelby0/VALORANT-Esports-Assistant",
    linkLabel: "Source",
  },
];

export default function Projects() {
  const projects = PROJECTS;
  const allTags = useMemo(() => ["All", ...new Set(projects.map((p) => p.category))], [projects]);

  const [active, setActive] = useState("All");
  const sectionRef = useRef(null);
  const [entered, setEntered] = useState(false);
  useEffect(() => {
    const el = sectionRef.current;
    // Immediate visibility on small screens (mobile) for reliability
    const isSmallScreen = typeof window !== 'undefined' && window.matchMedia('(max-width: 768px)').matches;
    if (isSmallScreen) {
      setEntered(true);
      return;
    }
    if (!el) {
      // If ref isn't available, ensure content isn't hidden
      setEntered(true);
      return;
    }
    // Fallback: make section visible after a short delay in case
    // IntersectionObserver doesn't fire on some mobile browsers.
    const fallbackId = setTimeout(() => setEntered(true), 800);
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setEntered(true);
        clearTimeout(fallbackId);
        obs.disconnect();
      }
    }, { rootMargin: '0px', threshold: 0 });
    obs.observe(el);
    return () => {
      clearTimeout(fallbackId);
      obs.disconnect();
    };
  }, []);

  const visible = projects.filter((p) => active === "All" || p.category === active);

  return (
    <section id="projects" ref={sectionRef} className="relative isolate overflow-clip bg-slate-950 py-20 text-slate-100 sm:py-28">
      <BackgroundDecor />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
        {/* Header */}
        <div className={`mx-auto max-w-3xl text-center transition-all duration-700 ease-out ${entered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs text-slate-300 backdrop-blur">
            <span className="inline-block h-2 w-2 rounded-full bg-indigo-400" />
            Projects
          </div>
          <h2 className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
            <span className="bg-gradient-to-r from-white via-white to-slate-300 bg-clip-text text-transparent">
              Selected work
            </span>
          </h2>
          <p className="mt-4 text-pretty text-slate-300">
            Production work at NewsMuncher first, then freelance and personal builds.
          </p>
        </div>

        {/* Filter */}
        <div className={`mt-8 flex flex-wrap items-center justify-center gap-2 transition-all duration-700 ease-out ${entered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'}`} style={{ transitionDelay: '120ms' }}>
          {allTags.map((t) => (
            <button
              key={t}
              onClick={() => setActive(t)}
              className={`rounded-full border px-3 py-1 text-xs transition backdrop-blur ${
                active === t
                  ? "border-fuchsia-400/40 bg-fuchsia-500/10 text-fuchsia-200"
                  : "border-white/10 bg-white/5 text-slate-300 hover:bg-white/10"
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="mt-10 grid grid-flow-dense grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((p, idx) => (
            <ProjectCard key={p.title + idx} project={p} delay={idx * 80 + 160} entered={entered} />
          ))}
        </div>

        {/* CTA */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
          <a
            href="#contact"
            className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-indigo-500 to-fuchsia-500 px-6 py-3 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5"
          >
            Collaborate on a project
            <ArrowIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </a>
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project, delay = 0, entered = false }) {
  const { title, period, summary, tags, href, featured, linkLabel = "View project" } = project;
  return (
    <div
      className={`group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-md transition-all duration-700 ease-out hover:-translate-y-1 ${entered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'} ${
        featured ? 'lg:col-span-2' : ''
      }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className="pointer-events-none absolute inset-0 -z-10 rounded-2xl bg-gradient-to-br from-fuchsia-500/10 via-transparent to-indigo-500/10 opacity-0 blur-xl transition-opacity duration-300 group-hover:opacity-100" />

      <div className="flex items-center justify-between text-xs text-slate-400">
        <span className="inline-flex items-center gap-1"><CalendarIcon className="h-3.5 w-3.5" /> {period}</span>
        {featured ? (
          <span className="inline-flex items-center gap-1 rounded-full border border-amber-400/30 bg-amber-500/10 px-2 py-0.5 text-[10px] text-amber-200">
            <StarIcon className="h-3 w-3" /> Featured
          </span>
        ) : (
          <span className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/5 px-2 py-0.5 text-[10px] text-slate-300">
            <TagIcon className="h-3 w-3" /> Project
          </span>
        )}
      </div>

      <h3 className="mt-3 text-lg font-semibold text-white">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-slate-300">{summary}</p>

      <div className="mt-3 flex flex-wrap gap-2">
        {tags.map((t) => (
          <span key={t} className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] text-slate-300">
            {t}
          </span>
        ))}
      </div>

      <div className="mt-auto flex items-center gap-3 pt-4">
        {href ? (
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="group/btn inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs font-medium text-slate-100 transition hover:bg-white/15"
          >
            {linkLabel} <ExternalIcon className="h-3.5 w-3.5 transition-transform group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5" />
          </a>
        ) : (
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-xs text-slate-400">
            Company project · code is private
          </span>
        )}
      </div>
    </div>
  );
}

function BackgroundDecor() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div className="absolute -top-40 -left-40 h-[26rem] w-[26rem] rounded-full bg-gradient-to-tr from-fuchsia-500/40 to-indigo-500/30 blur-3xl" />
      <div className="absolute -bottom-40 -right-40 h-[28rem] w-[28rem] rounded-full bg-gradient-to-tr from-cyan-400/40 to-teal-400/30 blur-3xl" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.06)_1px,transparent_1px)] [background-size:22px_22px]" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-slate-950/70" />
    </div>
  );
}

// Icons
function ArrowIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden {...props}>
      <path d="M5 12h14" />
      <path d="M12 5l7 7-7 7" />
    </svg>
  );
}
function ExternalIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden {...props}>
      <path d="M18 13v6a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
      <path d="M15 3h6v6" />
      <path d="M10 14 21 3" />
    </svg>
  );
}
function CalendarIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden {...props}>
      <path d="M8 2v3M16 2v3M3 9h18M5 6h14a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2Z" />
    </svg>
  );
}
function TagIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden {...props}>
      <path d="M20.59 13.41 12 22l-8-8 8.59-8.59A2 2 0 0 1 14 5h6v6a2 2 0 0 1-.59 1.41Z" />
      <circle cx="7.5" cy="14.5" r="1.5" />
    </svg>
  );
}
function StarIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="m12 2 2.5 6.8 7 .6-5.3 4.4 1.7 6.7L12 17.7 6 20.5l1.7-6.7L2.3 9.4l7-.6L12 2Z" />
    </svg>
  );
}
