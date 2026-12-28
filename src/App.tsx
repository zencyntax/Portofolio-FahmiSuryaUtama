import { ThemeProvider } from './theme/ThemeContext';
import { LanguageProvider, useLanguage } from './i18n/LanguageContext';
import { SmoothScroll } from './components/motion/SmoothScroll';
import { ScrollProgressBar } from './components/motion/ScrollProgressBar';
import { DifferenceCursor } from './components/motion/DifferenceCursor';
import { SkipLink } from './components/layout/SkipLink';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { Hero } from './sections/Hero';
import { About } from './sections/About';
import { Projects } from './sections/Projects';
import { Certificates } from './sections/Certificates';
import { Experience } from './sections/Experience';
import { Contact } from './sections/Contact';

function PageShell() {
  const { lang } = useLanguage();

  return (
    <SmoothScroll>
      <ScrollProgressBar />
      <DifferenceCursor />
      <SkipLink />
      <Navbar />
      <main id="main-content" data-lang={lang} className="transition-opacity duration-150">
        <Hero />
        <About />
        <Projects />
        <Certificates />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </SmoothScroll>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <PageShell />
      </LanguageProvider>
    </ThemeProvider>
  );
}
