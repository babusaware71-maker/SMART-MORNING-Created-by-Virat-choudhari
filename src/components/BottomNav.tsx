import { History, Home } from 'lucide-react';
import { AppView, Language } from '../types';
import { UI_COPY } from '../data/uiStrings';
import { localizeDigits } from '../utils/dateUtils';

interface BottomNavProps {
  currentView: AppView;
  lang: Language;
  historyCount: number;
  onGoHome: () => void;
  onGoHistory: () => void;
}

export function BottomNav({
  currentView,
  lang,
  historyCount,
  onGoHome,
  onGoHistory,
}: BottomNavProps) {
  const copy = UI_COPY[lang];
  const isHistory = currentView === 'history';
  const isHome = !isHistory;

  return (
    <nav
      aria-label={copy.home}
      className="no-print fixed bottom-0 left-0 right-0 z-40 px-4 pb-3 pt-1 pointer-events-none"
    >
      <div className="pointer-events-auto max-w-sm mx-auto grid grid-cols-2 gap-2.5 p-1.5 rounded-2xl bg-white/95 backdrop-blur-lg border border-sky-200/80 shadow-[0_10px_30px_-8px_rgba(15,23,42,0.18)]">
        <button
          type="button"
          onClick={onGoHome}
          className={`flex items-center justify-center gap-2 h-11 rounded-xl font-display font-bold text-sm sm:text-base transition-all cursor-pointer whitespace-nowrap ${
            isHome
              ? 'btn-3d-orange text-white'
              : 'text-slate-600 hover:bg-orange-50 hover:text-orange-700'
          }`}
        >
          <Home className="w-4 h-4 shrink-0" />
          <span>{copy.home}</span>
        </button>

        <button
          type="button"
          onClick={onGoHistory}
          className={`flex items-center justify-center gap-2 h-11 rounded-xl font-display font-bold text-sm sm:text-base transition-all cursor-pointer whitespace-nowrap ${
            isHistory
              ? 'btn-3d-blue text-white'
              : 'text-slate-600 hover:bg-sky-50 hover:text-sky-700'
          }`}
        >
          <History className="w-4 h-4 shrink-0" />
          <span>
            {copy.history}
            {historyCount > 0 ? ` (${localizeDigits(historyCount, lang)})` : ''}
          </span>
        </button>
      </div>
    </nav>
  );
}
