import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ClinicalPillars } from './components/ClinicalPillars';
import { AboutTimeline } from './components/AboutTimeline';
import { BookEditorial } from './components/BookEditorial';
import { ResearchAreas } from './components/ResearchAreas';
import { GallerySection } from './components/GallerySection';
import { FaqSection } from './components/FaqSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { WhatsAppFloat } from './components/WhatsAppFloat';

export function App() {
  return (
    <div className="min-h-screen flex flex-col bg-organic text-ink">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <ClinicalPillars />
        <AboutTimeline />
        <BookEditorial />
        <ResearchAreas />
        <GallerySection />
        <FaqSection />
        <ContactSection />
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}

export default App;
