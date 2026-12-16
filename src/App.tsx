import "./App.css";

import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { Projects } from "./components/Projects";
import { About } from "./components/About";
import { Skills } from "./components/Skills";
import { Resume } from "./components/Resume";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { InfiniteMarquee } from "./components/Marquee";
import { useLanguage } from "./i18n/useLanguage";
import { ScrollReveal } from "./components/ScrollReveal";

function App() {
  const { t } = useLanguage();
  const { heroItems, closingItems, heroLabel, closingLabel, separator } = t.marquees;

  return (
    <>
      <Navbar />
      <main>
        <ScrollReveal>
          <Hero />
        </ScrollReveal>
        <InfiniteMarquee
          items={heroItems}
          direction="right"
          label={heroLabel}
          separator={separator}
        />
        <Projects />
        <ScrollReveal>
          <About />
        </ScrollReveal>
        <Skills />
        <Resume />
        <InfiniteMarquee
          items={closingItems}
          direction="left"
          speed={24}
          label={closingLabel}
          separator={separator}
        />
        <ScrollReveal>
          <Contact />
        </ScrollReveal>
      </main>
      <Footer />
    </>
  );
}

export default App;
