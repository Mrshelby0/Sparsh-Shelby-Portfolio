// Every piece of text on the site lives here, so updating the portfolio
// never means digging through layout code.
import grafanaImg from "../assets/Grafana.webp";
import debuggingImg from "../assets/5stage.webp";
import fvsbImg from "../assets/fvsb.webp";
import HackerRankImg from "../assets/Certi/HackerRank.webp";
import JavaDSAImg from "../assets/Certi/JavaDSA.webp";
import Neo4jGDSImg from "../assets/Certi/Neo4jGDS.webp";
import Neo4jCPImg from "../assets/Certi/Neo4jCP.webp";
import ReactNativeImg from "../assets/Certi/ReactNative.webp";

export const paper = {
  name: "The Shelby Times",
  motto: "All the code that's fit to ship.",
  city: "Delhi NCR",
  founded: 2023,
};

export const person = {
  name: "Sparsh Sharma",
  alias: "Shelby",
  role: "Full-Stack Developer",
  location: "Delhi NCR, India",
  email: "sparshsharma1409@gmail.com",
  available: "Open to freelance & full-time roles",
};

export const sections = [
  { id: "front", label: "Front Page", page: "A1" },
  { id: "work", label: "Top Stories", page: "A2" },
  { id: "record", label: "The Record", page: "B1" },
  { id: "opinion", label: "Opinion", page: "B4" },
  { id: "classifieds", label: "Classifieds", page: "C1" },
  { id: "letters", label: "Letters", page: "C2" },
];

// The ticker tape. "base" is the starting price; the UI drifts it a little.
export const tickers = [
  { sym: "REACT", base: 98.4 },
  { sym: "TS", base: 87.1 },
  { sym: "DJANGO", base: 91.2 },
  { sym: "POSTGRES", base: 76.5 },
  { sym: "CELERY", base: 64.8 },
  { sym: "REDIS", base: 58.3 },
  { sym: "TAILWIND", base: 95.0 },
  { sym: "DOCKER", base: 61.7 },
  { sym: "PYTHON", base: 89.9 },
  { sym: "COFFEE", base: 120.0 },
  { sym: "SLEEP", base: 12.0, bear: true },
  { sym: "BUGS", base: 3.1, bear: true },
];

export const lead = {
  kicker: "Breaking",
  headline: ["Delhi developer", "ships news & fintech,", "end to end"],
  dek: "Sparsh Sharma started on the frontend. Now he builds the whole thing: React and TypeScript interfaces on top of Django, PostgreSQL and Celery, for a news platform and a stock-analysis product used every day.",
  photoCaption: "PICTURED: Sparsh Sharma, full-stack developer, between deploys.",
};

export const markets = [
  { label: "Projects shipped", value: "10+", delta: "+3 this year", trend: [2, 3, 3, 5, 6, 8, 10] },
  { label: "Traffic via SEO", value: "+200%", delta: "client site", trend: [10, 12, 15, 19, 24, 27, 30] },
  { label: "Course ranking", value: "Top 5%", delta: "of 150", trend: [40, 34, 28, 22, 15, 9, 5], invert: true },
];

export const stories = [
  {
    id: "newsmuncher",
    kicker: "Full-stack · Production",
    title: "NewsMuncher",
    headline: "A news reader that learns what you actually want to read",
    body: "Personalized news discovery with topic feeds, fine-grained filters, keep/pass feedback that tunes the feed, a news map, and stories grouped into events. Sparsh builds across the React/TypeScript frontend and the Django + Celery backend, from the feed scrubber and the multi-step sign-in flow to the article-summarization pipeline.",
    stack: ["React", "TypeScript", "Django", "Celery", "PostgreSQL"],
    href: "https://newsmuncher.com",
    cta: "Visit newsmuncher.com",
    when: "Present",
  },
  {
    id: "snift",
    kicker: "Fintech · Production",
    title: "Snift",
    headline: "One number for a stock's health",
    body: "Designed the DVM score (Durability, Valuation, Momentum): a composite rating with adaptive weighting when data is missing and concurrent scoring of top picks. Also shipped quarterly financials behind a two-layer cache, and news that backfills itself when you click a date on a stock chart.",
    stack: ["Django REST", "Redis", "React", "MUI"],
    href: null,
    when: "Present",
  },
  {
    id: "whatsassist",
    kicker: "AI · Messaging",
    title: "WhatsAssist",
    headline: "An AI assistant learns to speak Telegram",
    body: "Account linking with one-time tokens, a webhook that verifies a secret header, and Celery workers that call the LLM and reply, plus the CI/CD changes to ship it.",
    stack: ["Django", "Celery", "Telegram API", "GitHub Actions"],
    href: null,
    when: "Nov 2026",
  },
  {
    id: "anime-avenue",
    kicker: "E-commerce",
    title: "Anime Avenue",
    headline: "Katanas, figures and posters, one tap away",
    body: "Storefront for an anime merchandise business with a Japanese-inspired layout that holds up on every screen.",
    stack: ["React", "Tailwind", "FastAPI"],
    href: "https://mrshelby0.github.io/anime-aveniue/",
    cta: "Live demo",
    when: "Spring 2025",
  },
  {
    id: "video-parser",
    kicker: "Backend",
    title: "Video Parser",
    headline: "Search inside a video by what was said",
    body: "Uploads are split into subtitles with ccextractor and indexed for keyword search, with processing on Celery and storage in DynamoDB.",
    stack: ["Django", "Celery", "DynamoDB"],
    href: "https://github.com/adamofarch/video_parser",
    cta: "Source",
    when: "Feb 2025",
  },
  {
    id: "pawzz",
    kicker: "Non-profit",
    title: "Pawzz",
    headline: "A home on the web for an animal-welfare NGO",
    body: "Events, donations and volunteer sign-ups in one responsive site.",
    stack: ["React", "Tailwind"],
    href: "https://mrshelby0.github.io/Pawzz/",
    cta: "Live demo",
    when: "Spring 2025",
  },
  {
    id: "valorant",
    kicker: "AI",
    title: "Valorant Esports Assistant",
    headline: "A scout that answers questions about players",
    body: "Built on Amazon Bedrock with team and player data in S3.",
    stack: ["AWS Bedrock", "S3"],
    href: "https://github.com/Mrshelby0/VALORANT-Esports-Assistant",
    cta: "Source",
    when: "Sep 2024",
  },
];

export const record = [
  {
    when: "Present",
    org: "NewsMuncher",
    role: "Full-Stack Developer",
    note: "Features end to end for NewsMuncher and Snift: DVM stock scoring, quarterly financials, Celery news pipelines, TextRank summaries, and a Telegram channel for the team's AI assistant.",
  },
  {
    when: "Oct 2023 – Present",
    org: "Freelance · Upwork",
    role: "Frontend Developer",
    note: "Responsive React + Tailwind sites for small businesses: layout, copy, SEO basics and deployment.",
  },
  {
    when: "Aug – Oct 2025",
    org: "Collegehai",
    role: "Junior Content Writer",
    note: "SEO blogs, news stories and web content for a student audience.",
  },
  {
    when: "Jun – Aug 2025",
    org: "Foodsure · Legal4sure",
    role: "Content Writer & Social Media",
    note: "LinkedIn content strategy across three brands; SEO blog content that grew a client site's traffic 200%.",
  },
  {
    when: "Nov – Dec 2024",
    org: "Neo4j",
    role: "Software Development Intern",
    note: "React + Tailwind resume generator with Neo4j as the data store, including auth and profiles.",
  },
  {
    when: "Apr 2023 – Present",
    org: "Django India · PyDelhi · AWS Cloud Clubs",
    role: "Open-Source Contributor & Volunteer",
    note: "Bug fixes, features and docs; helps run meetups. Invited by Microsoft to cover Grafana & Friends in Noida.",
  },
];

export const opinion = [
  {
    title: "From Kubernetes to career advice: a day of Grafana, gyan and giggles at Microsoft Noida",
    dek: "Grafana & Friends was less about plugins and more about coding habits, career pivots and the mentorship everyone wishes they had.",
    date: "2025-05-29",
    read: "3 min",
    img: grafanaImg,
    href: "https://medium.com/@sparshsharma1409/from-kubernetes-to-career-advice-a-day-of-grafana-gyan-and-giggles-at-microsoft-noida-f80423665e04",
  },
  {
    title: "Backend dev vs. frontend dev: who's really suffering more?",
    dek: "A humorous look at the daily struggles on both sides of the API.",
    date: "2025-05-28",
    read: "5 min",
    img: fvsbImg,
    href: "https://medium.com/@sparshsharma1409/backend-dev-vs-frontend-dev-whos-really-suffering-more-ba1d57cce554",
  },
  {
    title: "The five stages of debugging",
    dek: "Denial, anger, bargaining, console.log, acceptance.",
    date: "2025-05-27",
    read: "2 min",
    img: debuggingImg,
    href: "https://medium.com/@sparshsharma1409/the-five-stages-of-debugging-a-developers-emotional-breakdown-8704e06a516f",
  },
];

export const classifieds = {
  skills: [
    { heading: "Frontend", items: ["React", "TypeScript", "Tailwind CSS", "Material UI", "Vite", "HTML/CSS"] },
    { heading: "Backend", items: ["Python", "Django", "DRF", "Celery", "FastAPI", "Node.js", "Java"] },
    { heading: "Data & Ops", items: ["PostgreSQL", "Redis", "Neo4j", "Docker", "GitHub Actions", "Linux/WSL"] },
    { heading: "Words", items: ["Technical writing", "SEO", "UX microcopy"] },
  ],
  notices: [
    { name: "Neo4j Certified Professional", issuer: "Neo4j", year: "2024", img: Neo4jCPImg, href: "https://graphacademy.neo4j.com/c/a2085f63-04f0-4d54-998d-037657a13d46/" },
    { name: "Neo4j Graph Data Science", issuer: "Neo4j", year: "2024", img: Neo4jGDSImg, href: "https://graphacademy.neo4j.com/c/df3c47c0-c871-4cc1-9c05-99b0c311dd12/" },
    { name: "Software Engineer", issuer: "HackerRank", year: "2024", img: HackerRankImg, href: "https://www.hackerrank.com/certificates/599ab21852ab" },
    { name: "DSA with Java", issuer: "Apna College", year: "2024", img: JavaDSAImg, href: "https://www.linkedin.com/in/sparsh-sharma-2805bb291/details/certifications/" },
    { name: "React Native, Advanced", issuer: "Cutshort", year: "2025", img: ReactNativeImg, href: null },
  ],
};
