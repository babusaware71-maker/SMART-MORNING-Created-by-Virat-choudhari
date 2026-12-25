import { LogOut, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { Language, StudentProfile } from '../types';
import { UI_COPY } from '../data/uiStrings';

interface TopBarProps {
  lang: Language;
  isPlaying: boolean;
  isMuted: boolean;
  activeStudent: StudentProfile | null;
  onTogglePlay: () => void;
  onToggleMute: () => void;
  onSignOut: () => void;
}

export function TopBar({
  lang,
  isPlaying,
  isMuted,
  activeStudent,
  onTogglePlay,
  onToggleMute,
  onSignOut,
}: TopBarProps) {
  const copy = UI_COPY[lang];
  const tipPrefix =
    lang === 'mr'
      ? 'टीप: ताठ उभे राहा, हसून बोला आणि स्पष्ट उच्चार करा!'
      : lang === 'hi'
        ? 'सुझाव: सीधे खड़े हों, मुस्कुराएँ और स्पष्ट बोलें!'
        : 'Tip: Stand tall, smile bright & speak clearly!';
  const tickerLine = [tipPrefix, ...copy.tickerMessages].join('   •   ');

  const switchLabel =
    lang === 'mr' ? 'बदला' : lang === 'hi' ? 'बदलें' : 'Switch';

  return (
    <header className="no-print sticky top-0 z-40 w-full bg-white/90 backdrop-blur-lg border-b border-sky-200/70 shadow-[0_2px_16px_-8px_rgba(15,23,42,0.12)]">
      <div className="max-w-6xl mx-auto flex items-center justify-between gap-3 px-3 sm:px-6 h-13">
        {/* Scrolling Motivational Ticker */}
        <div className="ticker-wrapper flex-1 overflow-hidden min-w-0">
          <div className="ticker-track text-xs sm:text-sm font-medium text-sky-900">
            <span className="pr-14">{tickerLine}</span>
            <span className="pr-14" aria-hidden="true">
              {tickerLine}
            </span>
          </div>
        </div>

        {/* Right Controls: Clean Name Text + Short Switch Button + Music Icons */}
        <div className="flex items-center gap-2 shrink-0 pl-3 border-l border-slate-200">
          {activeStudent && (
            <>
              <span className="hidden md:inline font-display text-sm font-bold text-slate-800 max-w-[150px] truncate">
                {activeStudent.fullName}
              </span>
              <button
                type="button"
                onClick={onSignOut}
                title={switchLabel}
                aria-label={switchLabel}
                className="inline-flex items-center gap-1.5 px-3 h-9 rounded-xl bg-rose-50 hover:bg-rose-100 border border-rose-200/80 text-rose-700 font-display text-xs sm:text-sm font-bold whitespace-nowrap shrink-0 cursor-pointer transition-colors"
              >
                <LogOut className="w-3.5 h-3.5 shrink-0" />
                <span>{switchLabel}</span>
              </button>
            </>
          )}

          {/* Peaceful Instrumental Music Controls */}
          <button
            type="button"
            onClick={onTogglePlay}
            aria-label={isPlaying ? copy.pauseChimes : copy.playChimes}
            title={isPlaying ? copy.pauseChimes : copy.playChimes}
            className={`inline-flex items-center justify-center w-9 h-9 rounded-xl border transition-all cursor-pointer shrink-0 ${
              isPlaying
                ? 'bg-amber-400 text-amber-950 border-amber-500 shadow-[0_3px_0_#d97706]'
                : 'bg-amber-50 text-amber-800 border-amber-200 hover:bg-amber-100 shadow-[0_3px_0_#fde68a]'
            } active:translate-y-0.5`}
          >
            {isPlaying ? (
              <Pause className="w-4 h-4 fill-current" />
            ) : (
              <Play className="w-4 h-4 fill-current ml-0.5" />
            )}
          </button>

          <button
            type="button"
            onClick={onToggleMute}
            aria-label={isMuted ? copy.unmuteChimes : copy.muteChimes}
            title={isMuted ? copy.unmuteChimes : copy.muteChimes}
            className={`inline-flex items-center justify-center w-9 h-9 rounded-xl border transition-all cursor-pointer shrink-0 ${
              isMuted
                ? 'bg-rose-50 text-rose-700 border-rose-200 shadow-[0_3px_0_#fecdd3]'
                : 'bg-sky-50 text-sky-800 border-sky-200 hover:bg-sky-100 shadow-[0_3px_0_#bae6fd]'
            } active:translate-y-0.5`}
          >
            {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>
        </div>
      </div>
    </header>
  );
}
