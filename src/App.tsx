import { AboutSection } from './components/AboutSection';
import { CollectionsSection } from './components/CollectionsSection';
import { ContactSection } from './components/ContactSection';
import { EmbroiderySection } from './components/EmbroiderySection';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ReviewsSection } from './components/ReviewsSection';
import { WhyChooseUsSection } from './components/WhyChooseUsSection';

export function App() {
  return (
    <div className="min-h-screen overflow-x-clip bg-ivory text-cocoa">
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <CollectionsSection />
        <EmbroiderySection />
        <WhyChooseUsSection />
        <ReviewsSection />
        <GallerySection />
        <ContactSection />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}

export default App;
