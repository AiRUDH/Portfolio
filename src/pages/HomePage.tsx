import { Hero } from '../components/Hero';
import { StoryChips } from '../components/StoryChips';
import { Marquee } from '../components/Marquee';
import { About } from '../components/About';
import { Brand } from '../components/Brand';
import { SelectedWork } from '../components/SelectedWork';
import { Process } from '../components/Process';
import { Impact } from '../components/Impact';
import { CtaSection } from '../components/CtaSection';
import { Footer } from '../components/Footer';
import { HOME_MARQUEE_1, HOME_MARQUEE_2 } from '../data/siteData';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { useReveal } from '../hooks/useReveal';

interface HomePageProps {
  loaderDone: boolean;
}

export default function HomePage({ loaderDone }: HomePageProps) {
  useDocumentMeta({
    title: 'Anirudh Jindal — AiRUDH™ | Project Manager, AI Strategist & Business Leader',
    description:
      'Anirudh Jindal (AiRUDH™) — Elite Project Manager, Business Strategist & AI Builder from Baraut, India. HPE CodeWar 2024 Winner. Smart India Hackathon 2024 Qualifier. Creator of AlTron AI. Available for consulting, strategy advisory, and AI projects worldwide.',
    canonicalPath: '/',
  });
  useReveal('home');

  return (
    <main>
      <StoryChips />
      <Hero ready={loaderDone} />
      <Marquee items={HOME_MARQUEE_1} />
      <About />
      <div className="divider" />
      <Brand />
      <div className="divider" />
      <SelectedWork />
      <Marquee items={HOME_MARQUEE_2} reverse />
      <Process />
      <div className="divider" />
      <Impact />
      <CtaSection />
      <Footer variant="home" />
    </main>
  );
}
