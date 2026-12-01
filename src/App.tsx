/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { DesignCatalogue } from './components/DesignCatalogue';
import { CraftsmanshipSection } from './components/CraftsmanshipSection';
import { ProjectGallery } from './components/ProjectGallery';
import { CostCalculator } from './components/CostCalculator';
import { BookingSection } from './components/BookingSection';
import { OfflineIndicator } from './components/PWAInstallButton';
import {
  CalculatorEstimate,
  DesignItem,
  Language,
  TileSizeKey,
} from './data/showroomData';

export default function App() {
  const [language, setLanguage] = useState<Language>('hinglish');
  const [selectedDesignTitle, setSelectedDesignTitle] = useState<string>('');
  const [suggestedTileSize, setSuggestedTileSize] = useState<TileSizeKey | undefined>(undefined);
  const [attachedEstimate, setAttachedEstimate] = useState<CalculatorEstimate | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 3500);
  };

  const scrollToElement = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectDesign = (design: DesignItem) => {
    const formatted = `${design.title} (${design.size})`;
    setSelectedDesignTitle(formatted);
    setSuggestedTileSize(design.recommendedSizeKey);
    showToast(
      language === 'hinglish'
        ? `"${design.title}" order form mein chuna gaya.`
        : `"${design.titleEn}" selected in booking form.`
    );
    scrollToElement('booking');
  };

  const handleCalculateForDesign = (design: DesignItem) => {
    setSuggestedTileSize(design.recommendedSizeKey);
    setSelectedDesignTitle(`${design.title} (${design.size})`);
    scrollToElement('calculator');
  };

  const handleAttachEstimate = (estimate: CalculatorEstimate) => {
    setAttachedEstimate(estimate);
    showToast(
      language === 'hinglish'
        ? `${estimate.effectiveAreaSqFt} sq.ft ka estimate order form mein jud gaya.`
        : `${estimate.effectiveAreaSqFt} sq.ft estimate attached to your booking.`
    );
    scrollToElement('booking');
  };

  const handleBookSimilarProject = (projectTitle: string) => {
    setSelectedDesignTitle(projectTitle);
    showToast(
      language === 'hinglish'
        ? `"${projectTitle}" order form mein chuna gaya.`
        : `"${projectTitle}" selected in booking form.`
    );
    scrollToElement('booking');
  };

  return (
    <div className="min-h-screen bg-[#FAF8F4] text-[#1C1917] flex flex-col">
      <Navbar language={language} />

      <main className="flex-1">
        <HeroSection language={language} onChangeLanguage={setLanguage} />

        <DesignCatalogue
          language={language}
          selectedDesignTitle={selectedDesignTitle}
          onSelectDesign={handleSelectDesign}
          onCalculateForDesign={handleCalculateForDesign}
        />

        <CraftsmanshipSection language={language} />

        <ProjectGallery
          language={language}
          onBookSimilarProject={handleBookSimilarProject}
        />

        <CostCalculator
          language={language}
          suggestedTileSize={suggestedTileSize}
          onAttachEstimate={handleAttachEstimate}
        />

        <BookingSection
          language={language}
          selectedDesignTitle={selectedDesignTitle}
          onChangeSelectedDesign={setSelectedDesignTitle}
          attachedEstimate={attachedEstimate}
          onClearEstimate={() => setAttachedEstimate(null)}
        />
      </main>

      <OfflineIndicator language={language} />

      {/* Non-intrusive Feedback Toast */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 max-w-sm bg-stone-900 text-white px-4 py-3 rounded-xl shadow-xl border border-stone-700 flex items-center gap-3 text-sm"
        >
          <CheckCircle2 className="w-5 h-5 text-amber-400 shrink-0" aria-hidden="true" />
          <span className="flex-1 font-medium">{toastMessage}</span>
          <button
            type="button"
            onClick={() => setToastMessage(null)}
            aria-label="Dismiss notification"
            className="text-stone-400 hover:text-white p-1"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
}
