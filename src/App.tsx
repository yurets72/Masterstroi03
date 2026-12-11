import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { Projects } from '@/components/Projects';
import { Quiz } from '@/components/Quiz';
import { TechCompare } from '@/components/TechCompare';
import { Gallery } from '@/components/Gallery';
import { Steps } from '@/components/Steps';
import { Faq } from '@/components/Faq';
import { Footer } from '@/components/Footer';
import { LeadModalProvider } from '@/components/LeadModalProvider';

export default function App() {
  return (
    <LeadModalProvider>
      <div className="min-h-screen bg-white font-sans text-graphite-800 antialiased">
        <Header />
        <main>
          <Hero />
          <Projects />
          <Quiz />
          <TechCompare />
          <Gallery />
          <Steps />
          <Faq />
        </main>
        <Footer />
      </div>
    </LeadModalProvider>
  );
}
