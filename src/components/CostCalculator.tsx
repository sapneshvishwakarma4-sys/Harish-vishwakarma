import { useEffect, useMemo, useState } from 'react';
import { Calculator, ArrowRight, RotateCcw } from 'lucide-react';
import {
  CalculatorEstimate,
  Language,
  ServiceMode,
  TILE_SIZE_SPECS,
  TileSizeKey,
} from '../data/showroomData';

interface CostCalculatorProps {
  language: Language;
  suggestedTileSize?: TileSizeKey;
  onAttachEstimate: (estimate: CalculatorEstimate) => void;
}

const ROOM_PRESETS = [
  { labelHi: '12×15 Hall', labelEn: '12×15 Hall', l: '15', w: '12' },
  { labelHi: '10×12 Room', labelEn: '10×12 Bedroom', l: '12', w: '10' },
  { labelHi: '8×10 Kitchen', labelEn: '8×10 Kitchen', l: '10', w: '8' },
  { labelHi: '6×8 Bath', labelEn: '6×8 Bathroom', l: '8', w: '6' },
];

function formatInr(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function CostCalculator({
  language,
  suggestedTileSize,
  onAttachEstimate,
}: CostCalculatorProps) {
  const isHi = language === 'hinglish';

  const [lengthInput, setLengthInput] = useState<string>('12');
  const [widthInput, setWidthInput] = useState<string>('10');
  const [tileSizeKey, setTileSizeKey] = useState<TileSizeKey>('2x4');
  const [wastagePct, setWastagePct] = useState<number>(10);
  const [serviceMode, setServiceMode] = useState<ServiceMode>('tiles-and-fitting');

  useEffect(() => {
    if (suggestedTileSize) {
      setTileSizeKey(suggestedTileSize);
      if (suggestedTileSize === 'slab') {
        setServiceMode('marble-and-fitting');
      }
    }
  }, [suggestedTileSize]);

  const parsedLength = Math.max(0, Number.parseFloat(lengthInput) || 0);
  const parsedWidth = Math.max(0, Number.parseFloat(widthInput) || 0);
  const isValidDimensions = parsedLength > 0 && parsedWidth > 0;

  const estimate: CalculatorEstimate | null = useMemo(() => {
    if (!isValidDimensions) return null;

    const spec = TILE_SIZE_SPECS[tileSizeKey];
    const netAreaSqFt = Math.round(parsedLength * parsedWidth * 10) / 10;
    const effectiveAreaSqFt = Math.ceil(netAreaSqFt * (1 + wastagePct / 100));
    const unitsNeeded = Math.max(1, Math.ceil(effectiveAreaSqFt / spec.coveragePerBoxSqFt));

    const fittingCostMin = effectiveAreaSqFt * spec.fittingRateMin;
    const fittingCostMax = effectiveAreaSqFt * spec.fittingRateMax;

    let materialCostMin = 0;
    let materialCostMax = 0;

    if (serviceMode === 'tiles-and-fitting') {
      materialCostMin = effectiveAreaSqFt * spec.materialRateMin;
      materialCostMax = effectiveAreaSqFt * spec.materialRateMax;
    } else if (serviceMode === 'marble-and-fitting') {
      const slabSpec = TILE_SIZE_SPECS.slab;
      materialCostMin = effectiveAreaSqFt * slabSpec.materialRateMin;
      materialCostMax = effectiveAreaSqFt * slabSpec.materialRateMax;
    }

    return {
      lengthFt: parsedLength,
      widthFt: parsedWidth,
      netAreaSqFt,
      wastagePct,
      effectiveAreaSqFt,
      tileSizeKey,
      unitsNeeded,
      unitLabel: spec.unitLabel[language],
      serviceMode,
      fittingCostMin,
      fittingCostMax,
      materialCostMin,
      materialCostMax,
      totalMin: fittingCostMin + materialCostMin,
      totalMax: fittingCostMax + materialCostMax,
    };
  }, [isValidDimensions, parsedLength, parsedWidth, tileSizeKey, wastagePct, serviceMode, language]);

  return (
    <section
      id="calculator"
      className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
    >
      <div className="bg-white rounded-3xl border border-stone-200 shadow-sm overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left Controls Panel */}
          <div className="lg:col-span-7 p-6 sm:p-10">
            <div className="flex items-center justify-between gap-4 mb-2">
              <p className="text-xs sm:text-sm font-semibold text-amber-700 tracking-wide">
                {isHi ? 'Instant Room Naap & Budget' : 'Instant Room & Cost Estimator'}
              </p>
              <button
                type="button"
                onClick={() => {
                  setLengthInput('12');
                  setWidthInput('10');
                  setTileSizeKey('2x4');
                  setWastagePct(10);
                  setServiceMode('tiles-and-fitting');
                }}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-stone-500 hover:text-stone-900 transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{isHi ? 'Reset' : 'Reset'}</span>
              </button>
            </div>

            <h2 className="font-display text-2xl sm:text-3xl font-bold text-stone-900 [text-wrap:balance]">
              {isHi
                ? 'Area Aur Fitting Kharcha Calculator'
                : 'Room Area, Tile Box & Fitting Calculator'}
            </h2>
            <p className="text-sm text-stone-600 mt-1.5 mb-6">
              {isHi
                ? 'Apne kamre ki lambai aur chaudai (Feet mein) daal kar turant tiles ke box aur fitting ka andazan kharcha dekhein.'
                : 'Enter room length and width in feet to see exact sq.ft coverage, boxes needed, and estimated fitting cost.'}
            </p>

            {/* Quick Room Presets */}
            <div className="mb-6">
              <span className="block text-xs font-semibold text-stone-500 mb-2">
                {isHi ? 'Jhatpat Room Size Chunein:' : 'Quick Room Presets:'}
              </span>
              <div className="flex flex-wrap gap-2">
                {ROOM_PRESETS.map((preset) => {
                  const isCurrent = lengthInput === preset.l && widthInput === preset.w;
                  return (
                    <button
                      key={preset.labelEn}
                      type="button"
                      onClick={() => {
                        setLengthInput(preset.l);
                        setWidthInput(preset.w);
                      }}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                        isCurrent
                          ? 'bg-teal-700 text-white border-teal-700'
                          : 'bg-[#FAF8F4] text-stone-700 border-stone-200 hover:border-stone-400'
                      }`}
                    >
                      {isHi ? preset.labelHi : preset.labelEn}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Length & Width Inputs */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5">
              <div>
                <label
                  htmlFor="calc-length"
                  className="block text-xs font-semibold text-stone-700 mb-1.5"
                >
                  {isHi ? 'Lambai (Length in Feet)' : 'Length (Feet)'}
                </label>
                <input
                  id="calc-length"
                  type="number"
                  min="1"
                  max="500"
                  step="0.5"
                  value={lengthInput}
                  onChange={(e) => setLengthInput(e.target.value)}
                  placeholder="Jaise: 12"
                  className="w-full rounded-xl border border-stone-300 bg-[#FAF8F4] px-4 py-3 text-base font-mono font-medium text-stone-900 focus:outline-none focus:border-amber-600 focus:bg-white transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="calc-width"
                  className="block text-xs font-semibold text-stone-700 mb-1.5"
                >
                  {isHi ? 'Chaudai (Width in Feet)' : 'Width (Feet)'}
                </label>
                <input
                  id="calc-width"
                  type="number"
                  min="1"
                  max="500"
                  step="0.5"
                  value={widthInput}
                  onChange={(e) => setWidthInput(e.target.value)}
                  placeholder="Jaise: 10"
                  className="w-full rounded-xl border border-stone-300 bg-[#FAF8F4] px-4 py-3 text-base font-mono font-medium text-stone-900 focus:outline-none focus:border-amber-600 focus:bg-white transition-colors"
                />
              </div>
            </div>

            {/* Tile Size & Wastage Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5">
              <div>
                <label
                  htmlFor="calc-tile-size"
                  className="block text-xs font-semibold text-stone-700 mb-1.5"
                >
                  {isHi ? 'Tile / Marble Size Chunein' : 'Tile / Stone Format'}
                </label>
                <select
                  id="calc-tile-size"
                  value={tileSizeKey}
                  onChange={(e) => setTileSizeKey(e.target.value as TileSizeKey)}
                  className="w-full rounded-xl border border-stone-300 bg-[#FAF8F4] px-3.5 py-3 text-sm font-medium text-stone-900 focus:outline-none focus:border-amber-600 focus:bg-white"
                >
                  {(Object.keys(TILE_SIZE_SPECS) as TileSizeKey[]).map((key) => (
                    <option key={key} value={key}>
                      {TILE_SIZE_SPECS[key].label[language]}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <span className="block text-xs font-semibold text-stone-700 mb-1.5">
                  {isHi ? 'Cutting Wastage Allowance' : 'Cutting Wastage Buffer'}
                </span>
                <div className="grid grid-cols-2 gap-2 p-1 bg-[#FAF8F4] rounded-xl border border-stone-200">
                  {[
                    { pct: 5, label: isHi ? '5% Seedha' : '5% Standard' },
                    { pct: 10, label: isHi ? '10% Corner Cut' : '10% Recommended' },
                  ].map((opt) => (
                    <button
                      key={opt.pct}
                      type="button"
                      onClick={() => setWastagePct(opt.pct)}
                      className={`py-2 px-2 rounded-lg text-xs font-semibold transition-colors ${
                        wastagePct === opt.pct
                          ? 'bg-stone-900 text-white shadow-sm'
                          : 'text-stone-600 hover:text-stone-900'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Service Package Mode */}
            <div>
              <span className="block text-xs font-semibold text-stone-700 mb-2">
                {isHi ? 'Aapko Kya Service Chahiye?' : 'Select Service Scope'}
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {[
                  {
                    id: 'tiles-and-fitting' as ServiceMode,
                    label: isHi ? 'Tiles + Mistri Dono' : 'Tiles + Fitting',
                  },
                  {
                    id: 'fitting-only' as ServiceMode,
                    label: isHi ? 'Sirf Fitting Mistri' : 'Fitting Labor Only',
                  },
                  {
                    id: 'marble-and-fitting' as ServiceMode,
                    label: isHi ? 'Marble / Granite + Fitting' : 'Marble / Granite + Fit',
                  },
                ].map((mode) => {
                  const active = serviceMode === mode.id;
                  return (
                    <button
                      key={mode.id}
                      type="button"
                      onClick={() => setServiceMode(mode.id)}
                      className={`px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold border transition-all text-center ${
                        active
                          ? 'bg-amber-600 text-white border-amber-600 shadow-sm'
                          : 'bg-[#FAF8F4] text-stone-700 border-stone-200 hover:border-stone-400'
                      }`}
                    >
                      {mode.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Live Estimate Readout Panel */}
          <div className="lg:col-span-5 bg-gradient-to-br from-[#0F766E] via-[#115E59] to-[#134E4A] text-white p-6 sm:p-10 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-teal-200 text-xs font-semibold tracking-wide mb-3">
                <Calculator className="w-4 h-4 text-amber-300" aria-hidden="true" />
                <span>{isHi ? 'Andazan Estimate Report' : 'Live Project Estimate'}</span>
              </div>

              {estimate ? (
                <>
                  <div className="pb-5 mb-5 border-b border-teal-600/60">
                    <p className="text-xs text-teal-100/80">
                      {isHi ? 'Kul Andazan Kharcha' : 'Estimated Total Budget'}
                    </p>
                    <p className="font-mono text-3xl sm:text-4xl font-bold text-white mt-1 tabular-nums">
                      {formatInr(estimate.totalMin)} – {formatInr(estimate.totalMax)}
                    </p>
                    <p className="text-xs text-amber-200 mt-1.5">
                      {isHi
                        ? 'Final rate free site visit ke baad confirm hoga'
                        : 'Final quote confirmed after free on-site measurement'}
                    </p>
                  </div>

                  {/* Tabular Breakdown Rows */}
                  <dl className="space-y-3.5 text-sm">
                    <div className="flex items-center justify-between gap-4">
                      <dt className="text-teal-100">
                        {isHi ? 'Room Area (Net)' : 'Net Room Area'}
                      </dt>
                      <dd className="font-mono font-semibold text-white tabular-nums">
                        {estimate.netAreaSqFt} sq.ft
                      </dd>
                    </div>

                    <div className="flex items-center justify-between gap-4">
                      <dt className="text-teal-100">
                        {isHi
                          ? `Wastage ke saath (+${estimate.wastagePct}%)`
                          : `With Wastage (+${estimate.wastagePct}%)`}
                      </dt>
                      <dd className="font-mono font-semibold text-white tabular-nums">
                        {estimate.effectiveAreaSqFt} sq.ft
                      </dd>
                    </div>

                    <div className="flex items-center justify-between gap-4">
                      <dt className="text-teal-100">
                        {isHi ? 'Lagbhag Material Units' : 'Recommended Quantity'}
                      </dt>
                      <dd className="font-mono font-semibold text-amber-300 tabular-nums">
                        {estimate.unitsNeeded} {estimate.unitLabel}
                      </dd>
                    </div>

                    <div className="pt-3 border-t border-teal-600/50 flex items-center justify-between gap-4">
                      <dt className="text-teal-100">
                        {isHi ? 'Mistri Fitting Charge' : 'Mistri Fitting Labor'}
                      </dt>
                      <dd className="font-mono font-semibold text-white tabular-nums">
                        {formatInr(estimate.fittingCostMin)} – {formatInr(estimate.fittingCostMax)}
                      </dd>
                    </div>

                    {estimate.serviceMode !== 'fitting-only' && (
                      <div className="flex items-center justify-between gap-4">
                        <dt className="text-teal-100">
                          {isHi ? 'Tiles / Stone Material' : 'Tiles / Stone Material'}
                        </dt>
                        <dd className="font-mono font-semibold text-white tabular-nums">
                          {formatInr(estimate.materialCostMin)} –{' '}
                          {formatInr(estimate.materialCostMax)}
                        </dd>
                      </div>
                    )}
                  </dl>
                </>
              ) : (
                <div className="py-12 text-center bg-teal-950/30 rounded-2xl border border-teal-500/30 px-4">
                  <p className="text-sm font-medium text-teal-100">
                    {isHi
                      ? 'Sahi lambai aur chaudai (0 se zyada) daalein taaki aapka estimate dikhe.'
                      : 'Enter positive room length and width values to view your live estimate.'}
                  </p>
                </div>
              )}
            </div>

            <button
              type="button"
              disabled={!estimate}
              onClick={() => estimate && onAttachEstimate(estimate)}
              className="mt-8 w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-amber-400 text-stone-950 font-bold text-sm hover:bg-amber-300 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-md"
            >
              <span>
                {isHi
                  ? 'Is Estimate Ko Order Form Mein Jodein'
                  : 'Attach Estimate to Booking Form'}
              </span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
