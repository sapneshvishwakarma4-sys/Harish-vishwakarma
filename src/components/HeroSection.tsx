import { MapPin, Phone, CalendarCheck, ArrowDownRight, Ruler, Wrench, ShieldCheck, Compass } from 'lucide-react';
import { GENERATED_IMAGES, Language, SHOWROOM_CONTACT } from '../data/showroomData';
import { ResilientImage } from './ResilientImage';
import { PWAInstallControls } from './PWAInstallButton';

interface HeroSectionProps {
  language: Language;
  onChangeLanguage: (lang: Language) => void;
}

export function HeroSection({ language, onChangeLanguage }: HeroSectionProps) {
  const isHi = language === 'hinglish';

  const trustPillars = [
    {
      index: '01',
      icon: Ruler,
      accentBg: 'bg-amber-50 text-amber-800 border-amber-200/80',
      title: isHi ? 'Free Site Visit & Naap' : 'Free Site Visit & Measurement',
      desc: isHi
        ? 'Chhindwara mein ghar aakar sahi naap aur rate batane ki suvidha.'
        : 'On-site room measurement and exact material estimate across Chhindwara.',
    },
    {
      index: '02',
      icon: Wrench,
      accentBg: 'bg-teal-50 text-teal-800 border-teal-200/80',
      title: isHi ? 'Material + Mistri Dono' : 'Material + Skilled Mistri',
      desc: isHi
        ? 'Aap chahein toh tiles aur fitting dono lein, ya sirf fitting service.'
        : 'Choose complete tiles & marble supply with fitting, or book fitting labor only.',
    },
    {
      index: '03',
      icon: Compass,
      accentBg: 'bg-orange-50 text-orange-800 border-orange-200/80',
      title: isHi ? 'Laser Level Finishing' : 'Laser-Level Precision',
      desc: isHi
        ? 'Wet diamond cutting aur leveling clips se bilkul seedhe joints.'
        : 'Wet diamond cutting and leveling clips for zero-lippage, flat floors.',
    },
    {
      index: '04',
      icon: ShieldCheck,
      accentBg: 'bg-stone-100 text-stone-800 border-stone-200',
      title: isHi ? '100% Solid Fitting Guarantee' : 'Zero-Hollow Guarantee',
      desc: isHi
        ? 'Full adhesive/mortar bed aur waterproof epoxy grouting ki mazbooti.'
        : 'Full mortar bedding and stain-proof epoxy grouting built to last decades.',
    },
  ];

  return (
    <section id="home" className="relative bg-[#1C1917] text-stone-100 overflow-hidden">
      {/* Subtle architectural geometric grid sheen */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.07] bg-[radial-gradient(#D49A2A_1px,transparent_1px)] [background-size:28px_28px]"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-12 lg:py-14">
        {/* Local Showroom Identity & Language Toggle Row */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-6 border-b border-stone-800">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs sm:text-sm text-stone-300">
            <span className="font-semibold text-amber-400 tracking-wide">
              {SHOWROOM_CONTACT.subBrand}
            </span>
            <span aria-hidden="true" className="text-stone-600">
              ·
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-amber-400 shrink-0" aria-hidden="true" />
              <span>{SHOWROOM_CONTACT.address}</span>
            </span>
            <span aria-hidden="true" className="hidden sm:inline text-stone-600">
              ·
            </span>
            <a
              href={`tel:+${SHOWROOM_CONTACT.phoneRaw}`}
              className="inline-flex items-center gap-1.5 font-medium text-white hover:text-amber-300 transition-colors tabular-nums"
            >
              <Phone className="w-3.5 h-3.5 text-teal-400 shrink-0" aria-hidden="true" />
              <span>{SHOWROOM_CONTACT.phoneDisplay}</span>
            </a>
          </div>

          {/* App Install, HTML Export & Language Control */}
          <div className="flex flex-wrap items-center gap-3">
            <PWAInstallControls language={language} />
            <div
              role="group"
              aria-label="Language switch"
              className="inline-flex items-center p-1 rounded-lg bg-stone-800/90 border border-stone-700"
            >
              <button
                type="button"
                onClick={() => onChangeLanguage('hinglish')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  isHi
                    ? 'bg-amber-500 text-stone-950 shadow-sm'
                    : 'text-stone-300 hover:text-white'
                }`}
              >
                Hinglish
              </button>
              <button
                type="button"
                onClick={() => onChangeLanguage('en')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  !isHi
                    ? 'bg-amber-500 text-stone-950 shadow-sm'
                    : 'text-stone-300 hover:text-white'
                }`}
              >
                English
              </button>
            </div>
          </div>
        </div>

        {/* 2-Column Hero Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Copy Column */}
          <div className="lg:col-span-6 flex flex-col justify-center py-2">
            <p className="text-xs sm:text-sm font-medium text-amber-400 tracking-wide mb-3">
              {isHi
                ? 'Chhindwara Ki Bharosemand Tiles, Marble & Fitting Service'
                : 'Trusted Tiles, Marble & Precision Fitting in Chhindwara'}
            </p>

            <h1 className="font-display text-[clamp(2.25rem,4vw,3.5rem)] font-bold leading-[1.12] tracking-tight text-white [text-wrap:balance] mb-5">
              {isHi
                ? 'Apne Ghar Ko Banayein Shandaar — Best Tiles, Marble Aur Expert Fitting'
                : 'Crafted Floors & Walls — Premium Tiles, Marble & Master Fitting'}
            </h1>

            <p className="text-stone-300 text-base sm:text-lg leading-relaxed max-w-[56ch] mb-8">
              {isHi
                ? 'Poora ghar ho ya sirf kitchen aur bathroom — hum dete hain best quality tiles, Italian marble, Black Galaxy granite aur anubhavi mistri dwara mazboot fitting. Free site visit ke liye aaj hi order karein.'
                : 'Whether renovating a kitchen or flooring a full home, get showroom-grade vitrified tiles, Italian marble, granite slabs, and laser-leveled mistri installation at honest local rates.'}
            </p>

            {/* Primary CTA + Secondary Route */}
            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#booking"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-sm sm:text-base font-semibold text-stone-950 bg-gradient-to-r from-[#E2A83B] to-[#C88A1E] rounded-lg shadow-lg hover:brightness-105 active:scale-[0.98] transition-all whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
              >
                <CalendarCheck className="w-5 h-5" aria-hidden="true" />
                <span>{isHi ? 'Fitting Ka Order Dein' : 'Book Fitting & Site Visit'}</span>
              </a>

              <a
                href="#designs"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-base font-semibold text-stone-100 border border-stone-600 bg-stone-800/60 rounded-lg hover:bg-stone-800 hover:border-stone-500 transition-colors whitespace-nowrap shrink-0"
              >
                <span>{isHi ? 'Designs & Fitting Dekhein' : 'Explore Designs'}</span>
                <ArrowDownRight className="w-4 h-4 text-amber-400" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Media Column — Live Marble Fitting Craftsmanship */}
          <div className="lg:col-span-6 flex">
            <div className="relative w-full min-h-[280px] sm:min-h-[360px] lg:min-h-full rounded-2xl overflow-hidden border border-stone-700/80 bg-stone-900 shadow-2xl">
              <ResilientImage
                src={GENERATED_IMAGES.heroFitting}
                alt={
                  isHi
                    ? 'Harish Home Flooring mistri laser level aur marble tiles ki safai se fitting karte hue'
                    : 'Flooring craftsman precision-laying Italian veined marble tiles with laser level'
                }
                className="w-full h-full lg:h-full object-cover"
                fallbackGradient="from-stone-800 via-amber-900 to-stone-900"
                fallbackLabel="Italian Marble Laser-Level Fitting"
              />
              {/* Measured Contrast Scrim for Caption */}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent p-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm text-stone-200">
                  <span className="font-semibold text-white">
                    {isHi
                      ? 'Live Site Work: Laser Level & Clip Fitting'
                      : 'On-Site Precision: Laser Level & Clip Spacers'}
                  </span>
                  <span className="text-amber-300 font-medium tabular-nums">
                    {isHi ? 'Zero-Hollow Guarantee' : '100% Solid Mortar Bed'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Full-Width 4-Column Trust Strip Below Hero */}
      <div className="bg-[#FAF8F4] text-stone-900 border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {trustPillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.index}
                  className="bg-white rounded-xl p-5 border border-stone-200/90 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span
                        className={`inline-flex items-center justify-center w-10 h-10 rounded-lg border ${pillar.accentBg}`}
                      >
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </span>
                      <span className="font-mono text-xs font-semibold text-stone-400 tabular-nums">
                        {pillar.index}
                      </span>
                    </div>
                    <h2 className="font-sans text-base font-bold text-stone-900 mb-1.5">
                      {pillar.title}
                    </h2>
                    <p className="text-sm text-stone-600 leading-relaxed">{pillar.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
