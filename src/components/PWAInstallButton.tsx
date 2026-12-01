import { useState } from 'react';
import { Download, Smartphone, X, Code2 } from 'lucide-react';
import { useOnlineStatus, usePWAInstall } from '../hooks/usePWAInstall';
import { Language } from '../data/showroomData';

interface PWAInstallControlsProps {
  language: Language;
}

export function PWAInstallControls({ language }: PWAInstallControlsProps) {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showGuide, setShowGuide] = useState(false);
  const isHi = language === 'hinglish';

  const handleInstallClick = async () => {
    if (isInstallable) {
      await install();
      return;
    }
    setShowGuide(true);
  };

  return (
    <>
      <div className="flex flex-wrap items-center gap-2.5">
        {!isInstalled && (
          <button
            type="button"
            onClick={handleInstallClick}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-teal-800/80 border border-teal-600/70 text-teal-100 text-xs font-semibold hover:bg-teal-700 transition-colors whitespace-nowrap shrink-0"
          >
            <Smartphone className="w-3.5 h-3.5 text-amber-300" aria-hidden="true" />
            <span>{isHi ? 'Phone App Install Karein' : 'Install Phone App'}</span>
          </button>
        )}

        <a
          href="/harish-home-flooring.html"
          download="index.html"
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-stone-800 border border-stone-700 text-stone-200 text-xs font-semibold hover:bg-stone-700 transition-colors whitespace-nowrap shrink-0"
        >
          <Code2 className="w-3.5 h-3.5 text-amber-400" aria-hidden="true" />
          <span>{isHi ? 'index.html Download' : 'Download index.html'}</span>
        </a>
      </div>

      {showGuide && (
        <div
          className="fixed inset-0 z-50 bg-stone-950/75 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="pwa-guide-title"
          onClick={() => setShowGuide(false)}
        >
          <div
            className="bg-white text-stone-900 rounded-2xl max-w-md w-full p-6 shadow-2xl border border-stone-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 mb-3">
              <div className="flex items-center gap-2.5">
                <Download className="w-5 h-5 text-teal-700 shrink-0" aria-hidden="true" />
                <h3 id="pwa-guide-title" className="font-display text-xl font-bold text-stone-900">
                  {isHi ? 'Android / iPhone App Install Guide' : 'Install as Mobile App / APK'}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowGuide(false)}
                aria-label="Close install guide"
                className="p-1.5 rounded-lg text-stone-500 hover:bg-stone-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {isIOS ? (
              <ol className="space-y-2 text-sm text-stone-700 list-decimal pl-5 leading-relaxed">
                <li>
                  {isHi
                    ? 'Safari browser mein neeche Share button par tap karein.'
                    : 'Tap the Share icon in the Safari toolbar.'}
                </li>
                <li>
                  {isHi
                    ? '"Add to Home Screen" chunein aur Add dabaye.'
                    : 'Scroll down and tap "Add to Home Screen".'}
                </li>
              </ol>
            ) : (
              <div className="space-y-3 text-sm text-stone-700 leading-relaxed">
                <p>
                  {isHi
                    ? '1. Is website ka link Android Chrome browser mein kholein, menu (⋮) par tap karein aur "Install App" ya "Add to Home Screen" chunein — yeh bina Play Store ke phone mein app ki tarah install ho jayegi.'
                    : '1. Open this site in Android Chrome, tap the menu (⋮), and choose "Install App" to add it directly to your phone home screen.'}
                </p>
                <p>
                  {isHi
                    ? '2. Agar aapko alag se .APK file chahiye, toh is website ke live URL ko PWABuilder.com par daalkar 1 click mein signed Android APK download kar sakte hain.'
                    : '2. If you need a standalone .APK installer file, paste the live app URL into PWABuilder.com to package a signed Android APK.'}
                </p>
              </div>
            )}

            <div className="mt-5 pt-4 border-t border-stone-200 flex justify-end gap-2.5">
              <a
                href="/harish-home-flooring.html"
                download="index.html"
                className="px-4 py-2 rounded-lg border border-stone-300 text-xs font-semibold text-stone-800 hover:bg-stone-100"
              >
                {isHi ? 'index.html Download' : 'Download index.html'}
              </a>
              <button
                type="button"
                onClick={() => setShowGuide(false)}
                className="px-4 py-2 rounded-lg bg-stone-900 text-white text-xs font-semibold hover:bg-stone-800"
              >
                {isHi ? 'Samajh Gaya' : 'Got It'}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export function OfflineIndicator({ language }: { language: Language }) {
  const isOnline = useOnlineStatus();
  if (isOnline) return null;

  return (
    <div className="fixed bottom-4 left-4 z-50 flex items-center gap-2 rounded-lg bg-amber-600 px-3.5 py-2 text-xs font-semibold text-white shadow-lg">
      <span>
        {language === 'hinglish'
          ? 'Offline Mode — Saved showroom data dikh raha hai'
          : 'Offline Mode — Viewing cached showroom data'}
      </span>
    </div>
  );
}
