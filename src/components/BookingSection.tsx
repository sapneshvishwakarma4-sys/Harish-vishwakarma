import { FormEvent, useEffect, useMemo, useState } from 'react';
import {
  MapPin,
  Phone,
  Clock,
  MessageCircle,
  CheckCircle2,
  Copy,
  Check,
  X,
  Send,
} from 'lucide-react';
import {
  CalculatorEstimate,
  CHHINDWARA_LOCALITIES,
  DESIGN_ITEMS,
  Language,
  SHOWROOM_CONTACT,
} from '../data/showroomData';

interface BookingSectionProps {
  language: Language;
  selectedDesignTitle: string;
  onChangeSelectedDesign: (title: string) => void;
  attachedEstimate: CalculatorEstimate | null;
  onClearEstimate: () => void;
}

interface BookingReceipt {
  refId: string;
  name: string;
  phone: string;
  locality: string;
  serviceType: string;
  design: string;
  visitDate: string;
  notes: string;
  estimate: CalculatorEstimate | null;
}

function formatInr(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function BookingSection({
  language,
  selectedDesignTitle,
  onChangeSelectedDesign,
  attachedEstimate,
  onClearEstimate,
}: BookingSectionProps) {
  const isHi = language === 'hinglish';

  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [locality, setLocality] = useState('Pataleshwar');
  const [serviceType, setServiceType] = useState('Material + Fitting Dono');
  const [visitDate, setVisitDate] = useState('');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [receipt, setReceipt] = useState<BookingReceipt | null>(null);
  const [copied, setCopied] = useState(false);

  const designOptions = useMemo(
    () => DESIGN_ITEMS.map((item) => `${item.title} (${item.size})`),
    []
  );

  useEffect(() => {
    if (attachedEstimate?.serviceMode === 'fitting-only') {
      setServiceType('Sirf Fitting Service (Mistri)');
    } else if (attachedEstimate) {
      setServiceType('Material + Fitting Dono');
    }
  }, [attachedEstimate]);

  const validateForm = (): boolean => {
    const nextErrors: Record<string, string> = {};
    const trimmedName = customerName.trim();
    const cleanedPhone = phone.replace(/\D/g, '');

    if (trimmedName.length < 2) {
      nextErrors.customerName = isHi
        ? 'Kripya apna poora naam likhein.'
        : 'Please enter your full name.';
    }

    if (!/^[6-9]\d{9}$/.test(cleanedPhone)) {
      nextErrors.phone = isHi
        ? 'Sahi 10-digit mobile number daalein (jaise 9131530687).'
        : 'Please enter a valid 10-digit Indian mobile number.';
    }

    if (locality.trim().length < 2) {
      nextErrors.locality = isHi
        ? 'Apna area ya mohalla likhein.'
        : 'Please specify your area in Chhindwara.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const sanitizeField = (val: string, maxLen: number): string =>
    val.replace(/[\u0000-\u001F\u007F<>]/g, '').trim().slice(0, maxLen);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    const cleanedPhone = phone.replace(/\D/g, '').slice(0, 10);
    const randBuf = new Uint32Array(1);
    window.crypto.getRandomValues(randBuf);
    const randomCode = 1000 + (randBuf[0] % 9000);

    setReceipt({
      refId: `HHF-${randomCode}`,
      name: sanitizeField(customerName, 80),
      phone: cleanedPhone,
      locality: sanitizeField(locality, 80),
      serviceType: sanitizeField(serviceType, 60),
      design: sanitizeField(
        selectedDesignTitle || (isHi ? 'Site Visit par pasand karenge' : 'Will choose on site visit'),
        120
      ),
      visitDate: sanitizeField(
        visitDate || (isHi ? 'Jald se jald (Call par confirm)' : 'As soon as possible'),
        40
      ),
      notes: sanitizeField(notes, 200),
      estimate: attachedEstimate,
    });
  };

  const buildOrderText = (r: BookingReceipt): string => {
    const lines = [
      `*Namaste Harish Home Flooring & Fitting!*`,
      `Booking Ref: ${r.refId}`,
      `Name: ${r.name}`,
      `Mobile: ${r.phone}`,
      `Area (Chhindwara): ${r.locality}`,
      `Service: ${r.serviceType}`,
      `Design: ${r.design}`,
      `Preferred Date: ${r.visitDate}`,
    ];

    if (r.estimate) {
      lines.push(
        `Calculated Area: ${r.estimate.lengthFt}×${r.estimate.widthFt} ft = ${r.estimate.netAreaSqFt} sq.ft (${r.estimate.effectiveAreaSqFt} sq.ft with ${r.estimate.wastagePct}% wastage)`,
        `Estimated Units: ${r.estimate.unitsNeeded} ${r.estimate.unitLabel}`,
        `Estimated Range: ${formatInr(r.estimate.totalMin)} - ${formatInr(r.estimate.totalMax)}`
      );
    }

    if (r.notes) {
      lines.push(`Notes: ${r.notes}`);
    }

    return lines.join('\n');
  };

  const handleCopySummary = async () => {
    if (!receipt) return;
    try {
      await navigator.clipboard.writeText(buildOrderText(receipt));
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const whatsappHref = receipt
    ? `https://wa.me/${SHOWROOM_CONTACT.phoneRaw}?text=${encodeURIComponent(buildOrderText(receipt))}`
    : `https://wa.me/${SHOWROOM_CONTACT.phoneRaw}?text=${encodeURIComponent(
        `Namaste Harish Home Flooring! Mujhe tiles/marble fitting aur free site visit ki jankari chahiye.${
          selectedDesignTitle ? ` Pasandida design: ${selectedDesignTitle}` : ''
        }`
      )}`;

  return (
    <>
      <section
        id="booking"
        className="bg-[#EFEAE0] py-16 sm:py-20 px-4 sm:px-6 lg:px-8 border-t border-stone-200/80"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Booking Form / Receipt Card */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-10 border border-stone-200 shadow-sm">
            <p className="text-xs sm:text-sm font-semibold text-orange-700 tracking-wide mb-2">
              {isHi ? 'Free Site Visit & Order Booking' : 'Book Site Visit or Fitting Order'}
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-stone-900 [text-wrap:balance]">
              {isHi
                ? 'Tiles, Marble Ya Mistri Fitting Ka Order Dein'
                : 'Schedule Your Free Measurement & Quote'}
            </h2>
            <p className="text-sm text-stone-600 mt-1.5 mb-7">
              {isHi
                ? 'Apna naam, mobile number aur Chhindwara ka area bhejein — hamari team aapko call karegi ya seedha WhatsApp par order bhejein.'
                : 'Share your contact details and locality in Chhindwara to generate your booking slip and send it via WhatsApp.'}
            </p>

            {/* Attached Calculator Summary Banner */}
            {attachedEstimate && (
              <div className="mb-6 rounded-2xl bg-teal-50 border border-teal-200 p-4 flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-bold text-teal-900">
                    {isHi ? 'Calculator Estimate Juda Hua Hai' : 'Attached Room Estimate'}
                  </p>
                  <p className="text-sm font-mono font-semibold text-teal-800 mt-1 tabular-nums">
                    {attachedEstimate.lengthFt}×{attachedEstimate.widthFt} ft ·{' '}
                    {attachedEstimate.effectiveAreaSqFt} sq.ft · {attachedEstimate.unitsNeeded}{' '}
                    {attachedEstimate.unitLabel}
                  </p>
                  <p className="text-xs text-teal-700 mt-0.5 tabular-nums">
                    {isHi ? 'Andazan Budget: ' : 'Est. Budget: '}
                    {formatInr(attachedEstimate.totalMin)} – {formatInr(attachedEstimate.totalMax)}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onClearEstimate}
                  aria-label="Remove attached estimate"
                  className="p-1.5 rounded-lg text-teal-700 hover:bg-teal-100 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            )}

            {receipt ? (
              <div className="rounded-2xl border border-teal-200 bg-[#F7FBF9] p-6">
                <div className="flex items-start justify-between gap-4 pb-4 mb-4 border-b border-teal-200/80">
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-6 h-6 text-teal-700 shrink-0" aria-hidden="true" />
                    <div>
                      <h3 className="font-display text-xl font-bold text-stone-900">
                        {isHi ? 'Booking Slip Taiyar Hai!' : 'Booking Slip Ready!'}
                      </h3>
                      <p className="text-xs font-mono text-teal-800 tabular-nums">
                        Ref: {receipt.refId}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setReceipt(null)}
                    className="text-xs font-semibold text-stone-600 hover:text-stone-900 underline underline-offset-4"
                  >
                    {isHi ? 'Edit Karein' : 'Edit Details'}
                  </button>
                </div>

                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 text-sm mb-6">
                  <div>
                    <dt className="text-xs text-stone-500">{isHi ? 'Naam' : 'Customer Name'}</dt>
                    <dd className="font-semibold text-stone-900">{receipt.name}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-stone-500">{isHi ? 'Mobile' : 'Phone'}</dt>
                    <dd className="font-mono font-semibold text-stone-900 tabular-nums">
                      +91 {receipt.phone}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-stone-500">{isHi ? 'Area' : 'Locality'}</dt>
                    <dd className="font-semibold text-stone-900">{receipt.locality}, Chhindwara</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-stone-500">{isHi ? 'Service' : 'Service'}</dt>
                    <dd className="font-semibold text-stone-900">{receipt.serviceType}</dd>
                  </div>
                  <div className="sm:col-span-2">
                    <dt className="text-xs text-stone-500">{isHi ? 'Design' : 'Selected Design'}</dt>
                    <dd className="font-semibold text-stone-900">{receipt.design}</dd>
                  </div>
                  {receipt.estimate && (
                    <div className="sm:col-span-2 pt-2 border-t border-teal-200/60">
                      <dt className="text-xs text-stone-500">
                        {isHi ? 'Naap & Estimate' : 'Attached Area & Budget'}
                      </dt>
                      <dd className="font-mono font-semibold text-teal-900 tabular-nums">
                        {receipt.estimate.effectiveAreaSqFt} sq.ft ({receipt.estimate.unitsNeeded}{' '}
                        {receipt.estimate.unitLabel}) · {formatInr(receipt.estimate.totalMin)} –{' '}
                        {formatInr(receipt.estimate.totalMax)}
                      </dd>
                    </div>
                  )}
                </dl>

                <div className="flex flex-col sm:flex-row gap-3">
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-[#16A34A] text-white font-semibold text-sm hover:bg-[#15803D] transition-colors shadow-sm"
                  >
                    <MessageCircle className="w-5 h-5" aria-hidden="true" />
                    <span>
                      {isHi ? 'WhatsApp Par Order Bhejein' : 'Send Order on WhatsApp'}
                    </span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopySummary}
                    className="inline-flex items-center justify-center gap-2 px-4 py-3.5 rounded-xl border border-stone-300 bg-white text-stone-800 text-sm font-semibold hover:bg-stone-50 transition-colors"
                  >
                    {copied ? (
                      <>
                        <Check className="w-4 h-4 text-teal-700" aria-hidden="true" />
                        <span>{isHi ? 'Copy Ho Gaya' : 'Copied'}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" aria-hidden="true" />
                        <span>{isHi ? 'Slip Copy Karein' : 'Copy Slip'}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="booking-name"
                      className="block text-xs font-semibold text-stone-700 mb-1.5"
                    >
                      {isHi ? 'Aapka Naam *' : 'Full Name *'}
                    </label>
                    <input
                      id="booking-name"
                      type="text"
                      value={customerName}
                      onChange={(e) => {
                        setCustomerName(e.target.value);
                        if (errors.customerName) setErrors((prev) => ({ ...prev, customerName: '' }));
                      }}
                      placeholder={isHi ? 'Jaise: Ramesh Sharma' : 'e.g. Ramesh Sharma'}
                      className="w-full rounded-xl border border-stone-300 bg-[#FAF8F4] px-4 py-3 text-sm text-stone-900 focus:outline-none focus:border-amber-600 focus:bg-white transition-colors"
                    />
                    {errors.customerName && (
                      <p className="text-xs font-medium text-red-700 mt-1">{errors.customerName}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="booking-phone"
                      className="block text-xs font-semibold text-stone-700 mb-1.5"
                    >
                      {isHi ? 'Mobile / WhatsApp Number *' : 'Mobile / WhatsApp Number *'}
                    </label>
                    <input
                      id="booking-phone"
                      type="tel"
                      inputMode="numeric"
                      maxLength={10}
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value.replace(/\D/g, ''));
                        if (errors.phone) setErrors((prev) => ({ ...prev, phone: '' }));
                      }}
                      placeholder="98XXXXXXXX"
                      className="w-full rounded-xl border border-stone-300 bg-[#FAF8F4] px-4 py-3 text-sm font-mono text-stone-900 focus:outline-none focus:border-amber-600 focus:bg-white transition-colors"
                    />
                    {errors.phone && (
                      <p className="text-xs font-medium text-red-700 mt-1">{errors.phone}</p>
                    )}
                  </div>
                </div>

                {/* Locality in Chhindwara */}
                <div>
                  <label
                    htmlFor="booking-locality"
                    className="block text-xs font-semibold text-stone-700 mb-1.5"
                  >
                    {isHi ? 'Chhindwara Mein Area / Mohalla *' : 'Area / Locality in Chhindwara *'}
                  </label>
                  <input
                    id="booking-locality"
                    type="text"
                    value={locality}
                    onChange={(e) => {
                      setLocality(e.target.value);
                      if (errors.locality) setErrors((prev) => ({ ...prev, locality: '' }));
                    }}
                    placeholder={isHi ? 'Pataleshwar, Parasia Road...' : 'Pataleshwar, Parasia Road...'}
                    className="w-full rounded-xl border border-stone-300 bg-[#FAF8F4] px-4 py-3 text-sm text-stone-900 focus:outline-none focus:border-amber-600 focus:bg-white transition-colors"
                  />
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {CHHINDWARA_LOCALITIES.map((area) => (
                      <button
                        key={area}
                        type="button"
                        onClick={() => setLocality(area)}
                        className={`px-2.5 py-1 rounded-md text-xs font-medium border transition-colors ${
                          locality === area
                            ? 'bg-stone-900 text-white border-stone-900'
                            : 'bg-stone-100 text-stone-700 border-stone-200 hover:bg-stone-200'
                        }`}
                      >
                        {area}
                      </button>
                    ))}
                  </div>
                  {errors.locality && (
                    <p className="text-xs font-medium text-red-700 mt-1">{errors.locality}</p>
                  )}
                </div>

                {/* Service Type & Selected Design */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="booking-service"
                      className="block text-xs font-semibold text-stone-700 mb-1.5"
                    >
                      {isHi ? 'Kaam Ka Prakar' : 'Service Required'}
                    </label>
                    <select
                      id="booking-service"
                      value={serviceType}
                      onChange={(e) => setServiceType(e.target.value)}
                      className="w-full rounded-xl border border-stone-300 bg-[#FAF8F4] px-3.5 py-3 text-sm text-stone-900 focus:outline-none focus:border-amber-600 focus:bg-white"
                    >
                      <option value="Material + Fitting Dono">
                        {isHi ? 'Tiles / Marble + Fitting Dono' : 'Material + Mistri Fitting'}
                      </option>
                      <option value="Sirf Fitting Service (Mistri)">
                        {isHi ? 'Sirf Fitting Mistri Service' : 'Mistri Fitting Service Only'}
                      </option>
                      <option value="Free Site Visit & Naap">
                        {isHi ? 'Free Site Visit & Naap' : 'Free Site Visit & Quote'}
                      </option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="booking-design"
                      className="block text-xs font-semibold text-stone-700 mb-1.5"
                    >
                      {isHi ? 'Pasandida Design' : 'Selected Design'}
                    </label>
                    <select
                      id="booking-design"
                      value={selectedDesignTitle}
                      onChange={(e) => onChangeSelectedDesign(e.target.value)}
                      className="w-full rounded-xl border border-stone-300 bg-[#FAF8F4] px-3.5 py-3 text-sm text-stone-900 focus:outline-none focus:border-amber-600 focus:bg-white"
                    >
                      <option value="">
                        {isHi ? 'Site visit par design dekhenge' : 'Decide during site visit'}
                      </option>
                      {designOptions.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                      {selectedDesignTitle && !designOptions.includes(selectedDesignTitle) && (
                        <option value={selectedDesignTitle}>{selectedDesignTitle}</option>
                      )}
                    </select>
                  </div>
                </div>

                {/* Preferred Date & Notes */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="booking-date"
                      className="block text-xs font-semibold text-stone-700 mb-1.5"
                    >
                      {isHi ? 'Site Visit Ki Tarikh (Optional)' : 'Preferred Visit Date (Optional)'}
                    </label>
                    <input
                      id="booking-date"
                      type="date"
                      value={visitDate}
                      onChange={(e) => setVisitDate(e.target.value)}
                      className="w-full rounded-xl border border-stone-300 bg-[#FAF8F4] px-4 py-3 text-sm text-stone-900 focus:outline-none focus:border-amber-600 focus:bg-white"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="booking-notes"
                      className="block text-xs font-semibold text-stone-700 mb-1.5"
                    >
                      {isHi ? 'Kamre / Kaam Ki Jankari (Optional)' : 'Extra Notes (Optional)'}
                    </label>
                    <input
                      id="booking-notes"
                      type="text"
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder={
                        isHi ? 'Jaise: 2 bathroom + kitchen top' : 'e.g. 2 bathrooms + kitchen top'
                      }
                      className="w-full rounded-xl border border-stone-300 bg-[#FAF8F4] px-4 py-3 text-sm text-stone-900 focus:outline-none focus:border-amber-600 focus:bg-white"
                    />
                  </div>
                </div>

                <div className="pt-2 flex flex-col sm:flex-row gap-3">
                  <button
                    type="submit"
                    className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#B87D14] to-[#D49A2A] text-white font-semibold text-sm sm:text-base shadow-md hover:brightness-105 active:scale-[0.98] transition-all"
                  >
                    <Send className="w-4 h-4" aria-hidden="true" />
                    <span>
                      {isHi ? 'Booking Slip Banayein & Order Dein' : 'Create Booking Slip'}
                    </span>
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Right Showroom Contact Card */}
          <aside id="contact" className="lg:col-span-5 space-y-6">
            <div className="bg-stone-900 text-stone-100 rounded-3xl p-6 sm:p-8 border border-stone-800 shadow-sm">
              <p className="text-xs font-semibold text-amber-400 tracking-wide mb-1.5">
                {SHOWROOM_CONTACT.subBrand}
              </p>
              <h3 className="font-display text-2xl font-bold text-white">
                {SHOWROOM_CONTACT.brandName}
              </h3>
              <p className="text-sm text-stone-300 mt-2 leading-relaxed">
                {isHi
                  ? 'Showroom par aakar live tiles aur marble samples dekhein ya free site visit ke liye seedha phone karein.'
                  : 'Visit our Chhindwara showroom to inspect live tile and granite samples, or call directly for a free home measurement.'}
              </p>

              <div className="mt-6 space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-white">
                      {isHi ? 'Showroom Pata' : 'Showroom Address'}
                    </p>
                    <p className="text-stone-300 mt-0.5">{SHOWROOM_CONTACT.address}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-teal-400 shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-white">
                      {isHi ? 'Call / WhatsApp' : 'Call / WhatsApp'}
                    </p>
                    <a
                      href={`tel:+${SHOWROOM_CONTACT.phoneRaw}`}
                      className="font-mono text-base font-semibold text-amber-300 hover:text-amber-200 transition-colors tabular-nums"
                    >
                      {SHOWROOM_CONTACT.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-orange-400 shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-white">
                      {isHi ? 'Khulne Ka Samay' : 'Showroom Hours'}
                    </p>
                    <p className="text-stone-300 mt-0.5">{SHOWROOM_CONTACT.hours[language]}</p>
                  </div>
                </div>
              </div>

              <div className="mt-7 pt-6 border-t border-stone-800 grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href={`tel:+${SHOWROOM_CONTACT.phoneRaw}`}
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-white text-stone-900 font-semibold text-sm hover:bg-stone-100 transition-colors"
                >
                  <Phone className="w-4 h-4 text-amber-700" aria-hidden="true" />
                  <span>{isHi ? 'Abhi Call Karein' : 'Call Now'}</span>
                </a>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#16A34A] text-white font-semibold text-sm hover:bg-[#15803D] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>WhatsApp Chat</span>
                </a>
              </div>
            </div>

            {/* Colorful Service Coverage Box */}
            <div className="bg-white rounded-2xl p-6 border border-stone-200">
              <h4 className="font-display text-lg font-bold text-stone-900">
                {isHi ? 'Hum Kya-Kya Fitting Karte Hain?' : 'Complete Fitting Scope'}
              </h4>
              <p className="text-sm text-stone-600 mt-2 leading-relaxed">
                {isHi
                  ? 'Hall & Bedroom Vitrified Tiles · Kitchen Granite Platform & Sink Cutout · Bathroom 3D Wall & Anti-Skid Floor · Granite Staircase Molding · Porch & Parking Elevation.'
                  : 'Hall & Bedroom Vitrified Tiles · Kitchen Granite Platform & Sink Cutouts · Bathroom 3D Wall & Anti-Skid Flooring · Staircase Molding · Porch & Exterior Elevation.'}
              </p>
            </div>
          </aside>
        </div>
      </section>

      {/* Quiet Footer */}
      <footer className="bg-stone-950 text-stone-400 py-8 px-4 sm:px-6 lg:px-8 border-t border-stone-800">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm">
          <div className="text-center sm:text-left">
            <span className="font-display font-semibold text-stone-200">
              {SHOWROOM_CONTACT.brandName}
            </span>
            <span className="mx-2 text-stone-600">·</span>
            <span>{SHOWROOM_CONTACT.address}</span>
          </div>
          <div className="flex items-center gap-5">
            <a href="#designs" className="hover:text-white transition-colors">
              Designs
            </a>
            <a href="#fitting-work" className="hover:text-white transition-colors">
              Fitting Work
            </a>
            <a href="#calculator" className="hover:text-white transition-colors">
              Calculator
            </a>
            <a href="#booking" className="hover:text-white transition-colors">
              Book Visit
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
