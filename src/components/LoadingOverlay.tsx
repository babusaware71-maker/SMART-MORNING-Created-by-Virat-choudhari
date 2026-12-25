import { Language } from '../types';
import { UI_COPY } from '../data/uiStrings';

interface LoadingOverlayProps {
  lang: Language;
}

export function LoadingOverlay({ lang }: LoadingOverlayProps) {
  const copy = UI_COPY[lang];

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-sky-50/95 backdrop-blur-sm px-6 text-center"
      role="status"
      aria-live="polite"
    >
      <div className="relative w-28 h-28 flex items-center justify-center mb-5">
        <svg viewBox="0 0 120 120" className="w-28 h-28 animate-sun-spin" aria-hidden="true">
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <line
              key={deg}
              x1="60"
              y1="8"
              x2="60"
              y2="24"
              stroke="#f59e0b"
              strokeWidth="7"
              strokeLinecap="round"
              transform={`rotate(${deg} 60 60)`}
            />
          ))}
        </svg>
        <div className="absolute w-16 h-16 rounded-full bg-gradient-to-br from-yellow-300 to-orange-500 shadow-lg border-4 border-white" />
      </div>
      <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 mb-2">
        {copy.preparingAssembly}
      </h2>
      <p className="text-sm sm:text-base text-slate-600 max-w-md">
        {copy.preparingSubtitle}
      </p>
    </div>
  );
}
