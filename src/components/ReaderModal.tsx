import { useEffect, useState } from 'react';
import {
  Check,
  CheckCircle2,
  Eye,
  EyeOff,
  Lock,
  Minus,
  PlayCircle,
  Plus,
  X,
} from 'lucide-react';
import { AssemblyItemId, DinvisheshResult, Language } from '../types';
import { UI_COPY } from '../data/uiStrings';
import {
  GROUP_SONG_TEXT,
  NATIONAL_ANTHEM_TEXT,
  PASAYDAN_TEXT,
  PRAYER_TEXT,
  STATE_ANTHEM_TEXT,
} from '../data/fixedTexts';
import {
  FIXED_YOUTUBE_LINKS,
  getGroupSongYoutubeLink,
  getPrayerYoutubeLink,
} from '../data/links';
import {
  getDailyGkQuestions,
  getDailyProverbs,
  getDailyStory,
  getDailyThought,
} from '../data/dailyContent';
import { formatReadableDate, getDayOfYear, localizeDigits } from '../utils/dateUtils';

interface ReaderModalProps {
  itemId: AssemblyItemId;
  isoDate: string;
  dayIndex: number;
  lang: Language;
  dinvishesh: DinvisheshResult | null;
  isCompleted: boolean;
  onChangeLang?: (nextLang: Language) => void;
  onToggleCompleted: () => void;
  onClose: () => void;
}

const ITEM_HEADER_COLORS: Record<AssemblyItemId, string> = {
  'national-anthem': 'from-orange-500 to-amber-500',
  'state-anthem': 'from-rose-500 to-orange-500',
  prayer: 'from-sky-500 to-blue-600',
  'special-day': 'from-violet-500 to-purple-600',
  thought: 'from-emerald-500 to-teal-600',
  proverbs: 'from-pink-500 to-rose-500',
  story: 'from-amber-500 to-orange-600',
  gk: 'from-cyan-500 to-sky-600',
  'group-song': 'from-lime-600 to-green-600',
  pasaydan: 'from-indigo-500 to-violet-600',
};

export function ReaderModal({
  itemId,
  isoDate,
  dayIndex,
  lang,
  dinvishesh,
  isCompleted,
  onChangeLang,
  onToggleCompleted,
  onClose,
}: ReaderModalProps) {
  const copy = UI_COPY[lang];
  const dayOfYear = getDayOfYear(isoDate);
  const [fontScale, setFontScale] = useState<'sm' | 'md' | 'lg'>('md');
  const [revealedGk, setRevealedGk] = useState<Record<number, boolean>>({});

  useEffect(() => {
    setRevealedGk({});
  }, [itemId, isoDate, lang]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  const textSizeClass =
    fontScale === 'sm'
      ? 'text-base sm:text-lg leading-relaxed'
      : fontScale === 'lg'
        ? 'text-xl sm:text-2xl leading-relaxed'
        : 'text-lg sm:text-xl leading-relaxed';

  // Resolve exact YouTube URL if applicable
  let youtubeUrl: string | null = null;
  let showSundayFallbackNote = false;
  if (itemId === 'national-anthem') {
    youtubeUrl = FIXED_YOUTUBE_LINKS.nationalAnthem;
  } else if (itemId === 'state-anthem') {
    youtubeUrl = FIXED_YOUTUBE_LINKS.stateAnthem;
  } else if (itemId === 'pasaydan') {
    youtubeUrl = FIXED_YOUTUBE_LINKS.pasaydan;
  } else if (itemId === 'prayer') {
    youtubeUrl = getPrayerYoutubeLink(lang, dayIndex);
    if (lang === 'mr' && dayIndex === 0) showSundayFallbackNote = true;
  } else if (itemId === 'group-song') {
    youtubeUrl = getGroupSongYoutubeLink(lang, dayIndex);
    if (lang === 'mr' && dayIndex === 0) showSundayFallbackNote = true;
  }

  const allGkRevealed = [0, 1, 2, 3, 4, 5, 6].every((i) => revealedGk[i]);

  const renderSongBody = (song: { heading: string; composerNote: string; stanzas: string[] }) => (
    <div className="space-y-6 text-center max-w-2xl mx-auto">
      <div>
        <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-900">{song.heading}</h3>
        <p className="text-sm text-slate-500 mt-1">{song.composerNote}</p>
      </div>
      <div className="space-y-5">
        {song.stanzas.map((stanza, index) => (
          <p
            key={index}
            className={`${textSizeClass} whitespace-pre-line font-medium text-slate-800`}
          >
            {stanza}
          </p>
        ))}
      </div>
      {showSundayFallbackNote && (
        <p className="text-xs text-amber-800 bg-amber-50 border border-amber-200 rounded-xl px-4 py-2.5">
          {copy.sundayNote}
        </p>
      )}
    </div>
  );

  const renderContent = () => {
    switch (itemId) {
      case 'national-anthem':
        return renderSongBody(NATIONAL_ANTHEM_TEXT[lang]);
      case 'state-anthem':
        return renderSongBody(STATE_ANTHEM_TEXT[lang]);
      case 'prayer':
        return renderSongBody(PRAYER_TEXT[lang]);
      case 'group-song':
        return renderSongBody(GROUP_SONG_TEXT[lang]);
      case 'pasaydan':
        return renderSongBody(PASAYDAN_TEXT[lang]);
      case 'special-day': {
        if (!dinvishesh) {
          return (
            <div className="text-center py-8 text-slate-600">{copy.preparingAssembly}</div>
          );
        }
        return (
          <div className="space-y-6 max-w-2xl mx-auto">
            <div className="rounded-2xl bg-violet-50 border border-violet-200 p-5 sm:p-6">
              <div className="text-xs font-semibold text-violet-700 mb-1.5">
                {copy.specialDayHighlights} · {formatReadableDate(isoDate, lang)}
              </div>
              <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-900 mb-3">
                {dinvishesh.title}
              </h3>
              <ul className="space-y-2.5">
                {dinvishesh.highlights.map((line, i) => (
                  <li key={i} className={`${textSizeClass} text-slate-800 font-medium`}>
                    {line}
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3">
              <h4 className="font-display text-lg font-bold text-slate-800">
                {copy.historicalEvents}
              </h4>
              <div className="space-y-3">
                {dinvishesh.events.map((eventLine, i) => (
                  <div
                    key={i}
                    className="rounded-2xl bg-slate-50 border border-slate-200 px-5 py-4"
                  >
                    <p className={`${textSizeClass} text-slate-800`}>{eventLine}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );
      }
      case 'thought': {
        const thought = getDailyThought(dayOfYear, lang);
        return (
          <div className="max-w-2xl mx-auto py-6 sm:py-10 text-center">
            <div className="rounded-3xl bg-gradient-to-br from-emerald-50 to-teal-50 border-2 border-emerald-200 px-6 sm:px-10 py-10 shadow-sm">
              <p className="text-xs font-semibold text-emerald-700 mb-4">
                {formatReadableDate(isoDate, lang)}
              </p>
              <blockquote className="font-display text-2xl sm:text-3xl font-semibold text-slate-900 leading-snug">
                “{thought}”
              </blockquote>
            </div>
          </div>
        );
      }
      case 'proverbs': {
        const proverbs = getDailyProverbs(dayOfYear, lang);
        return (
          <div className="space-y-4 max-w-2xl mx-auto">
            {proverbs.map((item, idx) => (
              <div
                key={idx}
                className="rounded-2xl bg-rose-50/60 border border-rose-200 px-5 py-4"
              >
                <p className={`${textSizeClass} font-bold text-slate-900`}>
                  {localizeDigits(idx + 1, lang)}. {item.text}
                </p>
                <p className="text-sm sm:text-base text-slate-700 mt-1.5">
                  <span className="font-semibold text-rose-700">{copy.meaningLabel}:</span>{' '}
                  {item.meaning}
                </p>
              </div>
            ))}
          </div>
        );
      }
      case 'story': {
        const story = getDailyStory(dayOfYear, lang);
        return (
          <article className="space-y-5 max-w-2xl mx-auto">
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 text-center">
              {story.title}
            </h3>
            <div className="space-y-4">
              {story.paragraphs.map((para, i) => (
                <p key={i} className={`${textSizeClass} text-slate-800`}>
                  {para}
                </p>
              ))}
            </div>
            <div className="rounded-2xl bg-amber-50 border-2 border-amber-200 px-5 py-4">
              <p className="text-xs font-bold text-amber-800 mb-1">{copy.moralLabel}</p>
              <p className={`${textSizeClass} font-semibold text-slate-900`}>{story.moral}</p>
            </div>
          </article>
        );
      }
      case 'gk': {
        const questions = getDailyGkQuestions(dayOfYear, lang);
        return (
          <div className="space-y-4 max-w-2xl mx-auto">
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => {
                  if (allGkRevealed) {
                    setRevealedGk({});
                  } else {
                    const next: Record<number, boolean> = {};
                    questions.forEach((_, idx) => {
                      next[idx] = true;
                    });
                    setRevealedGk(next);
                  }
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-sky-50 text-sky-800 border border-sky-200 hover:bg-sky-100 cursor-pointer"
              >
                {allGkRevealed ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                <span>{allGkRevealed ? copy.hideAll : copy.revealAll}</span>
              </button>
            </div>
            {questions.map((gk, idx) => {
              const isOpen = Boolean(revealedGk[idx]);
              return (
                <div
                  key={idx}
                  className="rounded-2xl bg-sky-50/60 border border-sky-200 px-5 py-4 space-y-2.5"
                >
                  <p className={`${textSizeClass} font-semibold text-slate-900`}>
                    {localizeDigits(idx + 1, lang)}. {gk.question}
                  </p>
                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() =>
                        setRevealedGk((prev) => ({ ...prev, [idx]: !prev[idx] }))
                      }
                      className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-sky-700 hover:text-sky-900 cursor-pointer"
                    >
                      {isOpen ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      <span>{isOpen ? copy.hideAnswer : copy.showAnswer}</span>
                    </button>
                    {isOpen && (
                      <span className="text-sm sm:text-base font-bold text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-xl px-3 py-1">
                        {copy.answerLabel}: {gk.answer}
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        );
      }
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-3 sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-label={copy.assemblyItems[itemId].title}
      onClick={onClose}
    >
      <div
        className="animate-pop-in w-full max-w-3xl max-h-[90vh] flex flex-col bg-white rounded-3xl border-2 border-slate-200 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div
          className={`flex items-center justify-between gap-3 px-5 sm:px-7 py-4 bg-gradient-to-r ${ITEM_HEADER_COLORS[itemId]} text-white`}
        >
          <div className="min-w-0">
            <div className="flex items-center gap-1.5 text-xs font-medium text-white/90 mb-0.5">
              <Lock className="w-3.5 h-3.5 shrink-0" />
              <span>{copy.readOnlyLabel}</span>
              <span aria-hidden="true">·</span>
              <span className="truncate">{formatReadableDate(isoDate, lang)}</span>
            </div>
            <h2 className="font-display text-xl sm:text-2xl font-bold truncate">
              {copy.assemblyItems[itemId].title}
            </h2>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => setFontScale((prev) => (prev === 'lg' ? 'md' : 'sm'))}
              disabled={fontScale === 'sm'}
              aria-label={copy.fontSmaller}
              title={copy.fontSmaller}
              className="w-9 h-9 rounded-xl bg-white/20 hover:bg-white/30 disabled:opacity-40 flex items-center justify-center cursor-pointer transition-colors"
            >
              <Minus className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setFontScale((prev) => (prev === 'sm' ? 'md' : 'lg'))}
              disabled={fontScale === 'lg'}
              aria-label={copy.fontLarger}
              title={copy.fontLarger}
              className="w-9 h-9 rounded-xl bg-white/20 hover:bg-white/30 disabled:opacity-40 flex items-center justify-center cursor-pointer transition-colors"
            >
              <Plus className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label={copy.close}
              className="w-10 h-10 rounded-xl bg-white/20 hover:bg-white/30 flex items-center justify-center cursor-pointer transition-colors ml-1"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Instant Language Auto-Switch Bar for Prayer & Assembly Content */}
        {onChangeLang && (
          <div className="px-5 sm:px-7 py-2.5 bg-slate-50 border-b border-slate-200 flex items-center justify-between gap-2 flex-wrap">
            <span className="text-xs font-semibold text-slate-600">
              {lang === 'mr'
                ? 'भाषा बदला'
                : lang === 'hi'
                  ? 'भाषा बदलें'
                  : 'Language'}
            </span>
            <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-white border border-slate-200">
              {(['mr', 'hi', 'en'] as Language[]).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => onChangeLang(code)}
                  className={`px-3 py-1 rounded-lg font-display text-xs font-bold cursor-pointer transition-colors whitespace-nowrap ${
                    lang === code
                      ? 'bg-sky-600 text-white shadow-sm'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                  }`}
                >
                  {code === 'mr' ? 'मराठी' : code === 'hi' ? 'हिंदी' : 'English'}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Scrollable Read-Only Content */}
        <div className="reader-scroll overflow-y-auto px-5 sm:px-8 py-6 flex-1">
          {renderContent()}
        </div>

        {/* Action Footer */}
        <div className="px-4 sm:px-7 py-3.5 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 flex-wrap">
            {youtubeUrl && (
              <a
                href={youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-3d btn-3d-red inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl text-sm font-bold text-white whitespace-nowrap"
              >
                <PlayCircle className="w-4 h-4 shrink-0" />
                <span>{copy.watchVideo}</span>
              </a>
            )}
          </div>

          <button
            type="button"
            onClick={onToggleCompleted}
            className={`btn-3d inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl text-sm font-bold cursor-pointer whitespace-nowrap ${
              isCompleted ? 'btn-3d-green text-white' : 'btn-3d-white text-slate-800'
            }`}
          >
            {isCompleted ? (
              <>
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>{copy.completedBadge}</span>
              </>
            ) : (
              <>
                <Check className="w-4 h-4 shrink-0" />
                <span>{copy.markCompleted}</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
