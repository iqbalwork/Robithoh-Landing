import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { BentoFeatures } from './components/BentoFeatures';
import { AppScreenshotsGallery } from './components/AppScreenshotsGallery';
import { AboutSection } from './components/AboutSection';
import { Footer } from './components/Footer';
import { DownloadCenterModal } from './components/DownloadCenterModal';
import { ReleaseModal } from './components/ReleaseModal';
import { useScrollReveal } from './useScrollReveal';

export function App() {
  const [isDownloadOpen, setIsDownloadOpen] = useState(false);
  const [isReleaseModalOpen, setIsReleaseModalOpen] = useState(false);

  useScrollReveal();

  return (
    <div className="min-h-screen bg-surface text-on-surface font-sans selection:bg-primary selection:text-white">
      {/* Navigation Bar with Release Announcement */}
      <Navbar
        onOpenDownload={() => setIsDownloadOpen(true)}
        onOpenReleaseModal={() => setIsReleaseModalOpen(true)}
      />

      {/* Main Content Sections */}
      <main>
        <HeroSection
          onOpenQrModal={() => setIsDownloadOpen(true)}
        />

        <BentoFeatures />

        {/* Real Screenshots Showcase Gallery */}
        <AppScreenshotsGallery />

        {/* About & Mentors Section */}
        <AboutSection />
      </main>

      {/* Footer */}
      <Footer onOpenReleaseModal={() => setIsReleaseModalOpen(true)} />

      {/* Modals */}
      <ReleaseModal
        isOpen={isReleaseModalOpen}
        onClose={() => setIsReleaseModalOpen(false)}
      />

      <DownloadCenterModal
        isOpen={isDownloadOpen}
        onClose={() => setIsDownloadOpen(false)}
      />
    </div>
  );
}

export default App;
