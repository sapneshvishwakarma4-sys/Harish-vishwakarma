import { Quote } from 'lucide-react';
import {
  CLIENT_STORIES,
  FITTING_STEPS,
  GENERATED_IMAGES,
  Language,
} from '../data/showroomData';
import { ResilientImage } from './ResilientImage';

interface CraftsmanshipSectionProps {
  language: Language;
}

export function CraftsmanshipSection({ language }: CraftsmanshipSectionProps) {
  const isHi = language === 'hinglish';

  return (
    <section
      id="fitting-work"
      className="bg-[#1C1917] text-stone-100 py-16 sm:py-20 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-7xl mx-auto">
        {/* 2-Column Fitting Work & Craftsmanship Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Photo Showcase: Craftsman Cutting & Leveling */}
          <div className="lg:col-span-6 flex">
            <div className="relative w-full min-h-[280px] sm:min-h-[360px] lg:min-h-full rounded-2xl overflow-hidden border border-stone-700/80 bg-stone-900">
              <ResilientImage
                src={GENERATED_IMAGES.craftTeam}
                alt={
                  isHi
                    ? 'Anubhavi mistri wet diamond cutter aur spirit level se tiles ki fitting karte hue'
                    : 'Experienced flooring craftsman cutting and leveling vitrified floor tiles on site'
                }
                className="w-full h-full lg:h-full object-cover"
                fallbackGradient="from-stone-800 via-stone-700 to-amber-950"
                fallbackLabel="Precision Tile & Marble Fitting"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent p-5 sm:p-6">
                <p className="text-xs font-semibold text-amber-400 tracking-wide">
                  {isHi ? 'Live Mistri Kaam — Chhindwara' : 'On-Site Workmanship — Chhindwara'}
                </p>
                <p className="text-sm sm:text-base font-semibold text-white mt-1">
                  {isHi
                    ? 'Wet Diamond Cutter, Spirit Level & Full Adhesive Bed'
                    : 'Wet Diamond Saws, Spirit Levels & Full Adhesive Bedding'}
                </p>
              </div>
            </div>
          </div>

          {/* Right 4-Step Editorial Fitting Process */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-xs sm:text-sm font-semibold text-amber-400 tracking-wide mb-2">
              {isHi ? 'Hamari Fitting Quality' : 'Our Installation Standard'}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white [text-wrap:balance] mb-4">
              {isHi
                ? 'Tails Aur Marble Ki Safai Se Mazboot Fitting Kaise Hoti Hai'
                : 'How We Fit Every Tile & Marble Slab to Last'}
            </h2>
            <p className="text-stone-300 text-sm sm:text-base leading-relaxed mb-7 max-w-[58ch]">
              {isHi
                ? 'Sirf acchi tiles kharidna kaafi nahi — agar mistri fitting sahi na ho toh joints khul jate hain. Hamare trained karigar har corner par machine cutting aur level maintain karte hain.'
                : 'Even premium stone fails without proper bedding and leveling. Our trained fitting crew follows a strict four-stage site checklist across every room.'}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {FITTING_STEPS.map((step) => (
                <div
                  key={step.number}
                  className="bg-stone-900/90 border border-stone-800 rounded-xl p-4 sm:p-5"
                >
                  <span className="font-mono text-xs font-semibold text-amber-400 tabular-nums">
                    {step.number}.
                  </span>
                  <h3 className="font-sans text-base font-bold text-white mt-1">
                    {step.title[language]}
                  </h3>
                  <p className="text-xs sm:text-sm text-stone-300 mt-1.5 leading-relaxed">
                    {step.detail[language]}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Adjacent Client Proof Row (Claim-to-Proof Adjacency) */}
        <div className="mt-14 pt-12 border-t border-stone-800">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs sm:text-sm font-semibold text-teal-400 tracking-wide mb-1">
                {isHi ? 'Chhindwara Ke Khush Grahak' : 'Chhindwara Homeowner Reviews'}
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
                {isHi ? 'Poore Chhindwara Mein Bharosemand Kaam' : 'Completed Homes Across Chhindwara'}
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-stone-400 tabular-nums">
              {isHi
                ? 'Pataleshwar · Parasia Road · Nagpur Road'
                : 'Pataleshwar · Parasia Road · Nagpur Road'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {CLIENT_STORIES.map((story) => (
              <blockquote
                key={story.name}
                className="bg-stone-900/80 border border-stone-800 rounded-2xl p-6 flex flex-col justify-between"
              >
                <div>
                  <Quote className="w-5 h-5 text-amber-400 mb-3" aria-hidden="true" />
                  <p className="text-sm text-stone-200 leading-relaxed">
                    “{story.quote[language]}”
                  </p>
                </div>
                <footer className="mt-5 pt-4 border-t border-stone-800">
                  <p className="text-sm font-bold text-white">{story.name}</p>
                  <p className="text-xs text-stone-400 mt-0.5">
                    {story.locality} · {story.project}
                  </p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
