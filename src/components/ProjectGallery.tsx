import { useCallback, useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, MapPin, Ruler, Sparkles, X, ArrowRight } from 'lucide-react';
import { Language } from '../data/showroomData';
import { ResilientImage } from './ResilientImage';

export type ProjectStoneCategory = 'all' | 'italian-marble' | 'granite';

export interface FinishedProject {
  id: string;
  category: Exclude<ProjectStoneCategory, 'all'>;
  categoryLabel: Record<Language, string>;
  title: Record<Language, string>;
  location: string;
  areaSqFt: number;
  durationDays: number;
  stoneSpec: Record<Language, string>;
  finishDetail: Record<Language, string>;
  summary: Record<Language, string>;
  imageUrl: string;
  fallbackGradient: string;
}

const FINISHED_PROJECTS: FinishedProject[] = [
  {
    id: 'statuario-brass-hall',
    category: 'italian-marble',
    categoryLabel: { hinglish: 'Italian Marble', en: 'Italian Marble' },
    title: {
      hinglish: 'Book-Matched Statuario Hall & Brass Inlay',
      en: 'Book-Matched Statuario Living Hall',
    },
    location: 'Parasia Road, Chhindwara',
    areaSqFt: 1180,
    durationDays: 8,
    stoneSpec: {
      hinglish: 'Italian Statuario Slab (18mm) · Mirror Diamond Polish',
      en: 'Italian Statuario Slabs (18mm) · 7-Step Diamond Polish',
    },
    finishDetail: {
      hinglish: '4mm Brushed Brass Patti Border & Book-Match TV Wall',
      en: 'Brushed Brass Inlay Border & Book-Matched Feature Wall',
    },
    summary: {
      hinglish:
        'Poore drawing room aur TV backdrop par veins ko milakar (book-match) fitting aur epoxy resin filling ke baad mirror polish ki gayi.',
      en: 'Continuous vein-matched Statuario slabs across the main living hall and feature wall, finished with brass inlay strips and resin mirror honing.',
    },
    imageUrl: '/src/assets/images/project_italian_statuario_hall_1796139479097.jpg',
    fallbackGradient: 'from-stone-200 via-amber-100 to-stone-300',
  },
  {
    id: 'crema-marfil-pooja',
    category: 'italian-marble',
    categoryLabel: { hinglish: 'Italian Marble', en: 'Italian Marble' },
    title: {
      hinglish: 'Crema Marfil Foyer & Backlit Onyx Mandir',
      en: 'Crema Marfil Foyer & Backlit Onyx Alcove',
    },
    location: 'Civil Lines, Chhindwara',
    areaSqFt: 640,
    durationDays: 6,
    stoneSpec: {
      hinglish: 'Crema Marfil Beige Marble + Translucent Honey Onyx',
      en: 'Crema Marfil Beige Marble + Translucent Honey Onyx',
    },
    finishDetail: {
      hinglish: 'Black Granite Border Band & Concealed LED Wall Wash',
      en: 'Chamfered Granite Floor Border & Warm Backlit Onyx Panel',
    },
    summary: {
      hinglish:
        'Ghar ke entrance foyer aur pooja mandir mein seamless beige Italian marble cladding aur backlit onyx patthar ki precision fitting.',
      en: 'Seamless Crema Marfil marble wall cladding and floor borders paired with a custom backlit honey onyx sanctuary backdrop.',
    },
    imageUrl: '/src/assets/images/project_granite_pooja_mandap_1796139479158.jpg',
    fallbackGradient: 'from-amber-200 via-stone-200 to-amber-100',
  },
  {
    id: 'tan-brown-waterfall-island',
    category: 'granite',
    categoryLabel: { hinglish: 'Granite Work', en: 'Granite Work' },
    title: {
      hinglish: 'Waterfall Mitered Granite Kitchen Island',
      en: 'Waterfall-Edge Granite Kitchen Island',
    },
    location: 'Pataleshwar Colony, Chhindwara',
    areaSqFt: 320,
    durationDays: 4,
    stoneSpec: {
      hinglish: 'Tan Brown & Desert Gold Indian Granite (20mm)',
      en: 'Tan Brown & Desert Gold Indian Granite (20mm)',
    },
    finishDetail: {
      hinglish: '45° Mitered Waterfall Side & Under-Mount Sink Cutout',
      en: '45° Mitered Waterfall Joint & Undermount Sink Cutout',
    },
    summary: {
      hinglish:
        'Modular kitchen island ke liye 45-degree miter joint waterfall edge aur under-mount double sink ka exact CNC/machine cutout.',
      en: 'Precision 45-degree mitered waterfall island slab with flush induction hob and undermount stainless sink cutouts.',
    },
    imageUrl: '/src/assets/images/project_kitchen_island_granite_1796139479174.jpg',
    fallbackGradient: 'from-amber-900 via-stone-800 to-stone-900',
  },
  {
    id: 'kashmir-gold-lobby',
    category: 'granite',
    categoryLabel: { hinglish: 'Granite Work', en: 'Granite Work' },
    title: {
      hinglish: 'Kashmir Gold Granite Lobby & Black Border',
      en: 'Kashmir Gold Granite Duplex Lobby',
    },
    location: 'Nagpur Road, Chhindwara',
    areaSqFt: 920,
    durationDays: 7,
    stoneSpec: {
      hinglish: 'Kashmir Gold Granite + Black Galaxy Framing Band',
      en: 'Kashmir Gold Granite + Black Galaxy Border Bands',
    },
    finishDetail: {
      hinglish: 'Double-Height Staircase Base & Verandah Continuity',
      en: 'Carpet-Pattern Border Inlay & Glass Railing Threshold',
    },
    summary: {
      hinglish:
        'Duplex lobby aur verandah mein carpet design mein Black Galaxy patti ke saath Kashmir Gold granite ki level fitting.',
      en: 'Grand duplex foyer and verandah floored in warm Kashmir Gold granite framed by double Black Galaxy border bands.',
    },
    imageUrl: '/src/assets/images/project_terrace_granite_lobby_1796139479979.jpg',
    fallbackGradient: 'from-amber-700 via-stone-700 to-stone-900',
  },
  {
    id: 'black-galaxy-counter',
    category: 'granite',
    categoryLabel: { hinglish: 'Granite Work', en: 'Granite Work' },
    title: {
      hinglish: 'Black Galaxy Kitchen Platform & Dado Fitting',
      en: 'Black Galaxy Countertop & Patterned Dado',
    },
    location: 'Gulabra, Chhindwara',
    areaSqFt: 245,
    durationDays: 3,
    stoneSpec: {
      hinglish: 'Ongole Black Galaxy Granite + Moroccan Ceramic Dado',
      en: 'Ongole Black Galaxy Granite + Patterned Ceramic Dado',
    },
    finishDetail: {
      hinglish: 'Double Half-Round Molding & Waterproof Epoxy Joints',
      en: 'Double Bullnose Edge Molding & Waterproof Epoxy Grout',
    },
    summary: {
      hinglish:
        'L-shape modular kitchen par Black Galaxy granite top, double molding kinara aur designer wall tiles ki matching fitting.',
      en: 'Mirror-black golden-flecked Black Galaxy kitchen counter with double bullnose edging and colorful patterned wall dado.',
    },
    imageUrl: '/src/assets/images/design_black_galaxy_granite_1796137462464.jpg',
    fallbackGradient: 'from-stone-900 via-amber-950 to-stone-800',
  },
  {
    id: 'dual-tone-granite-stairs',
    category: 'granite',
    categoryLabel: { hinglish: 'Granite Work', en: 'Granite Work' },
    title: {
      hinglish: 'Dual-Tone Granite Staircase & Porch Finish',
      en: 'Dual-Tone Granite Steps & Terracotta Porch',
    },
    location: 'Khajri Road, Chhindwara',
    areaSqFt: 580,
    durationDays: 5,
    stoneSpec: {
      hinglish: 'Black Pearl + Ivory Granite Treads & Anti-Skid Porch',
      en: 'Black Pearl & Ivory Granite Treads + Anti-Skid Porch',
    },
    finishDetail: {
      hinglish: '3-Line Anti-Slip Step Grooves & Bullnose Polishing',
      en: '3-Line Anti-Slip Safety Grooves & Bullnose Riser Finish',
    },
    summary: {
      hinglish:
        'Seediyon par contrast white-black granite step molding aur porch area mein colorful anti-skid geometric patthar fitting.',
      en: 'Contrast black and ivory granite staircase treads with carved safety grooves leading seamlessly into a terracotta porch.',
    },
    imageUrl: '/src/assets/images/design_staircase_porch_stone_1796137463450.jpg',
    fallbackGradient: 'from-orange-800 via-amber-700 to-stone-800',
  },
];

interface ProjectGalleryProps {
  language: Language;
  onBookSimilarProject: (projectTitle: string) => void;
}

export function ProjectGallery({ language, onBookSimilarProject }: ProjectGalleryProps) {
  const isHi = language === 'hinglish';
  const [activeFilter, setActiveFilter] = useState<ProjectStoneCategory>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visibleProjects =
    activeFilter === 'all'
      ? FINISHED_PROJECTS
      : FINISHED_PROJECTS.filter((p) => p.category === activeFilter);

  const activeProject =
    lightboxIndex !== null && visibleProjects[lightboxIndex]
      ? visibleProjects[lightboxIndex]
      : null;

  const goPrev = useCallback(() => {
    setLightboxIndex((idx) => {
      if (idx === null) return null;
      return (idx - 1 + visibleProjects.length) % visibleProjects.length;
    });
  }, [visibleProjects.length]);

  const goNext = useCallback(() => {
    setLightboxIndex((idx) => {
      if (idx === null) return null;
      return (idx + 1) % visibleProjects.length;
    });
  }, [visibleProjects.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowLeft') goPrev();
      if (e.key === 'ArrowRight') goNext();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, goPrev, goNext]);

  const filterOptions: { key: ProjectStoneCategory; label: string }[] = [
    { key: 'all', label: isHi ? 'Sabhi Projects' : 'All Projects' },
    { key: 'italian-marble', label: 'Italian Marble' },
    { key: 'granite', label: isHi ? 'Granite Work' : 'Granite Work' },
  ];

  return (
    <section
      id="project-gallery"
      className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
    >
      {/* Header & Filter Row */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
        <div>
          <p className="text-xs sm:text-sm font-semibold text-amber-700 tracking-wide mb-2">
            {isHi ? 'Completed Marble & Granite Sites' : 'Completed Marble & Granite Portfolio'}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-stone-900 [text-wrap:balance]">
            {isHi
              ? 'Taiyar Italian Marble Aur Granite Fitting Gallery'
              : 'Finished Italian Marble & Granite Work Gallery'}
          </h2>
          <p className="text-sm sm:text-base text-stone-600 mt-2 max-w-[62ch]">
            {isHi
              ? 'Kisi bhi photo par click karke bade lightbox view mein finishing, patthar ki detail aur project area dekhein.'
              : 'Click any finished installation below to open the detail lightbox and inspect stone specs, edge profiles, and site dimensions.'}
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Filter finished projects"
          className="flex flex-wrap items-center gap-1.5 p-1.5 bg-[#EFEAE0] rounded-xl border border-stone-200/80 self-start"
        >
          {filterOptions.map((opt) => {
            const isActive = activeFilter === opt.key;
            return (
              <button
                key={opt.key}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => {
                  setActiveFilter(opt.key);
                  setLightboxIndex(null);
                }}
                className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'bg-stone-900 text-white shadow-sm'
                    : 'text-stone-700 hover:text-stone-950 hover:bg-white/60'
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Gallery Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
        {visibleProjects.map((project, index) => (
          <button
            key={project.id}
            type="button"
            onClick={() => setLightboxIndex(index)}
            className="group text-left bg-white rounded-2xl overflow-hidden border border-stone-200 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-700"
          >
            <div className="relative aspect-[4/3] bg-stone-100 overflow-hidden">
              <ResilientImage
                src={project.imageUrl}
                alt={project.title[language]}
                className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-300"
                fallbackGradient={project.fallbackGradient}
                fallbackLabel={project.title[language]}
              />
              {/* Subtle Scrim + Lightbox Expand Cue */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent opacity-80 group-hover:opacity-100 transition-opacity" />
              <span className="absolute top-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-stone-950/75 backdrop-blur-sm text-white text-xs font-medium">
                <Expand className="w-3.5 h-3.5 text-amber-400" aria-hidden="true" />
                <span>{isHi ? 'Bada Dekhein' : 'Lightbox'}</span>
              </span>
              <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                <p className="text-xs font-medium text-amber-300 tabular-nums">
                  {project.categoryLabel[language]} · {project.areaSqFt} sq.ft
                </p>
                <h3 className="font-display text-lg font-bold leading-snug mt-0.5">
                  {project.title[language]}
                </h3>
              </div>
            </div>

            <div className="p-4 sm:p-5 flex items-center justify-between gap-3 text-xs text-stone-600">
              <span className="truncate font-medium text-stone-800">{project.location}</span>
              <span className="font-mono text-stone-500 shrink-0 tabular-nums">
                {project.durationDays} {isHi ? 'Din' : 'Days'}
              </span>
            </div>
          </button>
        ))}
      </div>

      {/* Lightbox Modal */}
      {activeProject && lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-stone-950/88 backdrop-blur-md flex items-center justify-center p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-project-title"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="bg-white rounded-2xl sm:rounded-3xl max-w-5xl w-full overflow-hidden shadow-2xl border border-stone-700/30 flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Bar inside Lightbox */}
            <div className="flex items-center justify-between gap-4 px-5 py-3.5 bg-stone-900 text-stone-100 border-b border-stone-800">
              <div className="flex items-center gap-2 text-xs sm:text-sm">
                <span className="font-semibold text-amber-400">
                  {activeProject.categoryLabel[language]}
                </span>
                <span aria-hidden="true" className="text-stone-600">
                  ·
                </span>
                <span className="font-mono text-stone-300 tabular-nums">
                  {lightboxIndex + 1} / {visibleProjects.length}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous project"
                  className="w-9 h-9 rounded-lg bg-stone-800 hover:bg-stone-700 text-white inline-flex items-center justify-center transition-colors"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next project"
                  className="w-9 h-9 rounded-lg bg-stone-800 hover:bg-stone-700 text-white inline-flex items-center justify-center transition-colors"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() => setLightboxIndex(null)}
                  aria-label="Close lightbox"
                  className="w-9 h-9 rounded-lg bg-stone-800 hover:bg-amber-600 text-white inline-flex items-center justify-center transition-colors ml-1"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Lightbox Content Split */}
            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
              <div className="lg:col-span-7 bg-stone-950 relative aspect-[4/3] lg:aspect-auto lg:min-h-[420px]">
                <ResilientImage
                  src={activeProject.imageUrl}
                  alt={activeProject.title[language]}
                  className="w-full h-full object-cover"
                  fallbackGradient={activeProject.fallbackGradient}
                  fallbackLabel={activeProject.title[language]}
                />
              </div>

              <div className="lg:col-span-5 p-6 sm:p-7 flex flex-col justify-between bg-[#FAF8F4]">
                <div>
                  <h3
                    id="lightbox-project-title"
                    className="font-display text-2xl font-bold text-stone-900 leading-snug"
                  >
                    {activeProject.title[language]}
                  </h3>

                  <p className="text-sm text-stone-600 mt-3 leading-relaxed">
                    {activeProject.summary[language]}
                  </p>

                  <dl className="mt-5 pt-5 border-t border-stone-200 space-y-3 text-sm">
                    <div className="flex items-start gap-2.5">
                      <MapPin className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
                      <div>
                        <dt className="text-xs text-stone-500">
                          {isHi ? 'Site Location' : 'Site Location'}
                        </dt>
                        <dd className="font-semibold text-stone-900">{activeProject.location}</dd>
                      </div>
                    </div>

                    <div className="flex items-start gap-2.5">
                      <Sparkles className="w-4 h-4 text-teal-700 shrink-0 mt-0.5" aria-hidden="true" />
                      <div>
                        <dt className="text-xs text-stone-500">
                          {isHi ? 'Patthar & Finish' : 'Stone & Edge Spec'}
                        </dt>
                        <dd className="font-semibold text-stone-900">
                          {activeProject.stoneSpec[language]}
                        </dd>
                        <dd className="text-xs text-stone-600 mt-0.5">
                          {activeProject.finishDetail[language]}
                        </dd>
                      </div>
                    </div>

                    <div className="flex items-start gap-2.5">
                      <Ruler className="w-4 h-4 text-orange-700 shrink-0 mt-0.5" aria-hidden="true" />
                      <div>
                        <dt className="text-xs text-stone-500">
                          {isHi ? 'Area Aur Samay' : 'Coverage & Timeline'}
                        </dt>
                        <dd className="font-mono font-semibold text-stone-900 tabular-nums">
                          {activeProject.areaSqFt} sq.ft · {activeProject.durationDays}{' '}
                          {isHi ? 'Din mein taiyar' : 'Days completed'}
                        </dd>
                      </div>
                    </div>
                  </dl>
                </div>

                <div className="mt-6 pt-4 border-t border-stone-200">
                  <button
                    type="button"
                    onClick={() => {
                      onBookSimilarProject(activeProject.title[language]);
                      setLightboxIndex(null);
                    }}
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-stone-900 text-white text-sm font-semibold hover:bg-amber-600 transition-colors"
                  >
                    <span>
                      {isHi ? 'Is Jaisa Kaam Book Karein' : 'Book Similar Stone Work'}
                    </span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>

            {/* Thumbnail Strip */}
            <div className="px-5 py-3 bg-stone-100 border-t border-stone-200 flex items-center gap-2.5 overflow-x-auto">
              {visibleProjects.map((thumb, idx) => {
                const isSelected = idx === lightboxIndex;
                return (
                  <button
                    key={thumb.id}
                    type="button"
                    onClick={() => setLightboxIndex(idx)}
                    aria-label={`View ${thumb.title[language]}`}
                    className={`relative w-16 h-12 rounded-lg overflow-hidden shrink-0 border-2 transition-all ${
                      isSelected
                        ? 'border-amber-600 ring-2 ring-amber-500/30'
                        : 'border-transparent opacity-65 hover:opacity-100'
                    }`}
                  >
                    <ResilientImage
                      src={thumb.imageUrl}
                      alt={thumb.title[language]}
                      className="w-full h-full object-cover"
                      fallbackGradient={thumb.fallbackGradient}
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
