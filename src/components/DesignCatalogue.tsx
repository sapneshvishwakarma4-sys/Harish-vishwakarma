import { useState } from 'react';
import { Eye, ArrowRight, X, Check } from 'lucide-react';
import {
  DESIGN_ITEMS,
  DesignCategory,
  DesignItem,
  Language,
  STONE_SWATCHES,
} from '../data/showroomData';
import { ResilientImage } from './ResilientImage';

interface DesignCatalogueProps {
  language: Language;
  selectedDesignTitle: string;
  onSelectDesign: (design: DesignItem) => void;
  onCalculateForDesign: (design: DesignItem) => void;
}

export function DesignCatalogue({
  language,
  selectedDesignTitle,
  onSelectDesign,
  onCalculateForDesign,
}: DesignCatalogueProps) {
  const [activeCategory, setActiveCategory] = useState<DesignCategory>('all');
  const [activeSwatchId, setActiveSwatchId] = useState<string | null>(null);
  const [quickViewItem, setQuickViewItem] = useState<DesignItem | null>(null);
  const isHi = language === 'hinglish';

  const categories: { key: DesignCategory; label: string }[] = [
    { key: 'all', label: isHi ? 'Sabhi Designs' : 'All Designs' },
    { key: 'floor', label: isHi ? 'Floor Tiles' : 'Floor Tiles' },
    { key: 'kitchen-bath', label: isHi ? 'Kitchen & Bath' : 'Kitchen & Bath' },
    { key: 'marble-granite', label: isHi ? 'Marble & Granite' : 'Marble & Granite' },
    { key: 'stairs-porch', label: isHi ? 'Stairs & Porch' : 'Stairs & Porch' },
  ];

  const filteredItems =
    activeCategory === 'all'
      ? DESIGN_ITEMS
      : DESIGN_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <section id="designs" className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Section Header + Category Filter Tabs */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
        <div>
          <p className="text-xs sm:text-sm font-semibold text-teal-700 tracking-wide mb-2">
            {isHi ? 'Showroom Collection & Fitted Work' : 'Showroom Collection & Installed Work'}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-stone-900 [text-wrap:balance]">
            {isHi
              ? 'Hamare Popular Tiles & Marble Designs'
              : 'Popular Tile, Marble & Granite Designs'}
          </h2>
          <p className="text-sm sm:text-base text-stone-600 mt-2 max-w-[60ch]">
            {isHi
              ? 'Design pasand karein aur button dabakar seedha order form mein chunein ya room ke hisab se kharcha calculate karein.'
              : 'Select any fitted design below to pre-fill your booking form or launch the room cost calculator.'}
          </p>
        </div>

        {/* Interactive Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter designs by category"
          className="flex flex-wrap items-center gap-1.5 p-1.5 bg-[#EFEAE0] rounded-xl border border-stone-200/80 self-start"
        >
          {categories.map((cat) => {
            const isActive = activeCategory === cat.key;
            return (
              <button
                key={cat.key}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => {
                  setActiveCategory(cat.key);
                  setActiveSwatchId(null);
                }}
                className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-all whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'bg-stone-900 text-white shadow-sm'
                    : 'text-stone-700 hover:text-stone-950 hover:bg-white/60'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Design Cards Grid (4:3 Imagery + Clean Metadata) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
        {filteredItems.map((item) => {
          const itemName = isHi ? item.title : item.titleEn;
          const isSelected = selectedDesignTitle === `${item.title} (${item.size})`;

          return (
            <article
              key={item.id}
              className={`group bg-white rounded-2xl overflow-hidden border transition-all duration-200 hover:-translate-y-0.5 flex flex-col justify-between ${
                isSelected
                  ? 'border-amber-600 ring-2 ring-amber-500/20 shadow-md'
                  : 'border-stone-200 hover:shadow-lg'
              }`}
            >
              <div>
                {/* 4:3 Image Frame */}
                <div className="relative aspect-[4/3] bg-stone-100 overflow-hidden">
                  <ResilientImage
                    src={item.imageUrl}
                    alt={`${itemName} — ${item.finish}`}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                    fallbackGradient={item.fallbackGradient}
                    fallbackLabel={itemName}
                  />
                  <button
                    type="button"
                    onClick={() => setQuickViewItem(item)}
                    aria-label={`Quick view ${itemName}`}
                    className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-stone-950/80 backdrop-blur-sm text-white text-xs font-medium hover:bg-stone-900 transition-colors"
                  >
                    <Eye className="w-3.5 h-3.5 text-amber-400" aria-hidden="true" />
                    <span>{isHi ? 'Photo Dekhein' : 'Quick View'}</span>
                  </button>
                </div>

                {/* Card Copy */}
                <div className="p-5 sm:p-6">
                  {/* Unboxed Metadata with Dot Separators */}
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-stone-500 mb-2">
                    <span className="text-teal-700 font-semibold">
                      {item.categoryLabel[language]}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{item.size}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.finish}</span>
                  </div>

                  <h3 className="font-display text-xl font-bold text-stone-900 leading-snug">
                    {itemName}
                  </h3>

                  <p className="text-sm text-stone-600 mt-2 leading-relaxed">
                    {item.description[language]}
                  </p>

                  <div className="mt-4 pt-3 border-t border-stone-100 flex items-center justify-between text-sm">
                    <span className="text-stone-500 font-medium">
                      {isHi ? 'Andazan Rate:' : 'Material Range:'}
                    </span>
                    <span className="font-mono font-semibold text-stone-900 tabular-nums">
                      {item.rateRange}
                    </span>
                  </div>
                </div>
              </div>

              {/* Action Row */}
              <div className="px-5 sm:px-6 pb-5 sm:pb-6 flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => onSelectDesign(item)}
                  className={`flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold transition-all whitespace-nowrap ${
                    isSelected
                      ? 'bg-teal-700 text-white'
                      : 'bg-stone-900 text-white hover:bg-amber-600'
                  }`}
                >
                  {isSelected ? (
                    <>
                      <Check className="w-4 h-4" aria-hidden="true" />
                      <span>{isHi ? 'Order Form Mein Chuna Gaya' : 'Selected in Order Form'}</span>
                    </>
                  ) : (
                    <>
                      <span>{isHi ? 'Is Design Ka Order Dein' : 'Order This Design'}</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </>
                  )}
                </button>
              </div>
            </article>
          );
        })}
      </div>

      {/* Colorful Stone & Glaze Shade Strip */}
      <div className="mt-12 bg-[#F2EDE4] rounded-2xl p-6 sm:p-8 border border-stone-200/90">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
          <div>
            <h3 className="font-display text-xl font-bold text-stone-900">
              {isHi
                ? 'Popular Colors & Stone Shades (Click karke Filter Karein)'
                : 'Signature Colors & Stone Finishes (Click to Filter)'}
            </h3>
            <p className="text-xs sm:text-sm text-stone-600 mt-0.5">
              {isHi
                ? 'Royal ivory se lekar peacock emerald aur Jaipur terracotta tak — showroom mein sabhi shade available hain.'
                : 'From warm Carrara ivory to emerald ceramic and Jaipur terracotta — explore live showroom finishes.'}
            </p>
          </div>
          {activeSwatchId && (
            <button
              type="button"
              onClick={() => {
                setActiveSwatchId(null);
                setActiveCategory('all');
              }}
              className="text-xs font-semibold text-amber-800 hover:text-amber-950 underline underline-offset-4 self-start sm:self-auto"
            >
              {isHi ? 'Filter Reset Karein' : 'Reset Shade Filter'}
            </button>
          )}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5">
          {STONE_SWATCHES.map((swatch) => {
            const active = activeSwatchId === swatch.id;
            return (
              <button
                key={swatch.id}
                type="button"
                onClick={() => {
                  setActiveSwatchId(swatch.id);
                  setActiveCategory(swatch.category);
                }}
                className={`text-left bg-white rounded-xl p-3 border transition-all hover:-translate-y-0.5 ${
                  active ? 'border-amber-600 ring-2 ring-amber-500/20' : 'border-stone-200'
                }`}
              >
                <div
                  className="h-12 rounded-lg mb-2.5 border border-black/10 relative overflow-hidden"
                  style={{
                    background: `linear-gradient(135deg, ${swatch.hexPrimary} 0%, ${swatch.hexPrimary} 68%, ${swatch.hexVeins} 100%)`,
                  }}
                />
                <p className="text-xs font-bold text-stone-900 truncate">{swatch.name}</p>
                <p className="text-[11px] text-stone-500 truncate mt-0.5">
                  {swatch.origin} · {swatch.finish}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Quick-View Modal */}
      {quickViewItem && (
        <div
          className="fixed inset-0 z-50 bg-stone-950/70 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="quickview-title"
          onClick={() => setQuickViewItem(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-2xl w-full overflow-hidden shadow-2xl border border-stone-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/10] bg-stone-100">
              <ResilientImage
                src={quickViewItem.imageUrl}
                alt={isHi ? quickViewItem.title : quickViewItem.titleEn}
                className="w-full h-full object-cover"
                fallbackGradient={quickViewItem.fallbackGradient}
              />
              <button
                type="button"
                onClick={() => setQuickViewItem(null)}
                aria-label="Close quick view"
                className="absolute top-3 right-3 w-10 h-10 rounded-full bg-stone-950/80 text-white flex items-center justify-center hover:bg-stone-900 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6">
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-stone-500 mb-1.5">
                <span className="text-teal-700 font-semibold">
                  {quickViewItem.categoryLabel[language]}
                </span>
                <span aria-hidden="true">·</span>
                <span>{quickViewItem.size}</span>
                <span aria-hidden="true">·</span>
                <span>{quickViewItem.finish}</span>
              </div>

              <h3 id="quickview-title" className="font-display text-2xl font-bold text-stone-900">
                {isHi ? quickViewItem.title : quickViewItem.titleEn}
              </h3>

              <p className="text-sm text-stone-600 mt-2 leading-relaxed">
                {quickViewItem.description[language]}
              </p>

              <ul className="mt-4 space-y-1.5 text-sm text-stone-700">
                {quickViewItem.highlights[language].map((pt) => (
                  <li key={pt} className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-teal-700 shrink-0" aria-hidden="true" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 pt-4 border-t border-stone-200 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <span className="block text-xs text-stone-500">
                    {isHi ? 'Material + Fitting Guide' : 'Material Rate Guide'}
                  </span>
                  <span className="font-mono text-base font-semibold text-stone-900 tabular-nums">
                    {quickViewItem.rateRange}
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      onCalculateForDesign(quickViewItem);
                      setQuickViewItem(null);
                    }}
                    className="px-4 py-2.5 rounded-lg border border-stone-300 text-sm font-semibold text-stone-800 hover:bg-stone-100 transition-colors"
                  >
                    {isHi ? 'Area Calculate Karein' : 'Calculate Area'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onSelectDesign(quickViewItem);
                      setQuickViewItem(null);
                    }}
                    className="px-5 py-2.5 rounded-lg bg-amber-600 text-white text-sm font-semibold hover:bg-amber-700 transition-colors"
                  >
                    {isHi ? 'Is Design Ka Order Dein' : 'Order This Design'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
