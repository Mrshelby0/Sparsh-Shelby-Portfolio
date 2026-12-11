import Masthead, { SectionNav } from "./components/Masthead";
import Ticker from "./components/Ticker";
import LeadStory from "./components/LeadStory";
import TopStories from "./components/TopStories";
import TheRecord from "./components/TheRecord";
import Opinion from "./components/Opinion";
import Classifieds from "./components/Classifieds";
import Letters from "./components/Letters";
import Colophon from "./components/Colophon";
import useReveal from "./hooks/useReveal";

export default function App() {
  useReveal();
  return (
    <div className="grain min-h-screen">
      <a href="#work" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:bg-paper focus:px-3 focus:py-2 focus:text-ink-950">
        Skip to content
      </a>
      <Masthead />
      <SectionNav />
      <Ticker />
      <main>
        <LeadStory />
        <TopStories />
        <TheRecord />
        <Opinion />
        <Classifieds />
        <Letters />
      </main>
      <Colophon />
    </div>
  );
}
