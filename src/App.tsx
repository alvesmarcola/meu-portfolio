import "./App.css";

import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { TableOfContents } from "./components/TableOfContents";
import { Projects } from "./components/Projects";
import { About } from "./components/About";
import { Resume } from "./components/Resume";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { InfiniteMarquee } from "./components/Marquee";
import { useLanguage } from "./i18n/useLanguage";
import { ScrollReveal } from "./components/ScrollReveal";
import { EngineeringDossiers } from "./components/EngineeringDossiers";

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
        <ScrollReveal>
          <TableOfContents />
        </ScrollReveal>
        <ScrollReveal>
          <About />
        </ScrollReveal>
        <EngineeringDossiers />
        <Projects />
        <InfiniteMarquee
          items={closingItems}
          direction="left"
          speed={24}
          label={closingLabel}
          separator={separator}
        />
        <Resume />
        <ScrollReveal>
          <Contact />
        </ScrollReveal>
      </main>
      <Footer />
    </>
  );
}

export default App;
