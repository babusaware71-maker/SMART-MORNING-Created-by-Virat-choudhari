import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  Calendar,
  CheckCircle2,
  ClipboardList,
  Compass,
  Flag,
  Globe2,
  GraduationCap,
  HeartHandshake,
  HelpCircle,
  Lightbulb,
  Lock,
  Music2,
  Quote,
  ScrollText,
  Sparkles,
  Sun,
  Sunrise,
} from 'lucide-react';
import {
  AppView,
  AssemblyHistoryEntry,
  AssemblyItemId,
  DinvisheshResult,
  Language,
  LevelDefinition,
  LevelTestAttempt,
  MasterTestAttempt,
  StudentProfile,
  StudentProgressRecord,
  SubjectId,
} from './types';
import { UI_COPY } from './data/uiStrings';
import { fetchDinvishesh, getCachedDinvishesh } from './data/dinvisheshData';
import { MARATHI_LEVELS } from './data/levelsMarathi';
import { ENGLISH_LEVELS } from './data/levelsEnglish';
import { MATHS_LEVELS } from './data/levelsMaths';
import {
  formatReadableDate,
  formatShortDate,
  getTodayIso,
  localizeDigits,
  parseIsoDate,
  shiftDateToWeekday,
} from './utils/dateUtils';
import { morningChimePlayer } from './utils/audio';
import {
  getBestPassedMasterAttempt,
  getStudentProgress,
  getUnlockedLevelDisplay,
  isLevelUnlocked,
  isMasterTestUnlocked,
  loadActiveStudentId,
  loadProfiles,
  loadProgressMap,
  recordLevelAttempt,
  recordMasterAttempt,
  saveActiveStudentId,
  saveProfiles,
  saveProgressMap,
} from './utils/levelStorage';
import { TopBar } from './components/TopBar';
import { BottomNav } from './components/BottomNav';
import { SchoolboySvg } from './components/SchoolboySvg';
import { SparkleCanvas } from './components/SparkleCanvas';
import { LoadingOverlay } from './components/LoadingOverlay';
import { ReaderModal } from './components/ReaderModal';
import { StudentSignInScreen } from './components/StudentSignInScreen';
import { LevelStudyFlow } from './components/LevelStudyFlow';
import { MasterTestExam } from './components/MasterTestExam';
import { MasterCertificate } from './components/MasterCertificate';

const LANG_KEY = 'smart_morning_lang_v1';
const ASSEMBLY_HISTORY_KEY = 'smart_morning_assembly_history_v1';
const ASSEMBLY_COMPLETED_KEY = 'smart_morning_assembly_completed_v1';

const ASSEMBLY_ORDER: AssemblyItemId[] = [
  'national-anthem',
  'state-anthem',
  'prayer',
  'special-day',
  'thought',
  'proverbs',
  'story',
  'gk',
  'group-song',
  'pasaydan',
];

const ASSEMBLY_ITEM_STYLE: Record<
  AssemblyItemId,
  { color: string; icon: typeof Flag }
> = {
  'national-anthem': { color: 'btn-3d-orange', icon: Flag },
  'state-anthem': { color: 'btn-3d-pink', icon: Music2 },
  prayer: { color: 'btn-3d-blue', icon: HeartHandshake },
  'special-day': { color: 'btn-3d-purple', icon: Sparkles },
  thought: { color: 'btn-3d-green', icon: Lightbulb },
  proverbs: { color: 'btn-3d-red', icon: Quote },
  story: { color: 'btn-3d-amber', icon: BookOpen },
  gk: { color: 'btn-3d-teal', icon: HelpCircle },
  'group-song': { color: 'btn-3d-green', icon: Music2 },
  pasaydan: { color: 'btn-3d-purple', icon: ScrollText },
};

const SUBJECT_META: Record<
  SubjectId,
  {
    label: string;
    subtitle: Record<Language, string>;
    levels: LevelDefinition[];
    gradient: string;
    border: string;
    bar: string;
    badgeBg: string;
  }
> = {
  marathi: {
    label: 'मराठी',
    subtitle: {
      mr: 'व्याकरण, वाचन व लेखन (१० टप्पे)',
      hi: 'व्याकरण, पठन व लेखन (१० स्तर)',
      en: 'Grammar, Reading & Writing (10 Levels)',
    },
    levels: MARATHI_LEVELS,
    gradient: 'from-orange-500 to-amber-500',
    border: 'border-orange-200',
    bar: 'bg-orange-500',
    badgeBg: 'bg-orange-50 text-orange-800',
  },
  english: {
    label: 'English',
    subtitle: {
      mr: 'Phonics, Grammar & Usage (१० टप्पे)',
      hi: 'Phonics, Grammar & Usage (१० स्तर)',
      en: 'Phonics, Grammar & Usage (10 Levels)',
    },
    levels: ENGLISH_LEVELS,
    gradient: 'from-sky-500 to-blue-600',
    border: 'border-sky-200',
    bar: 'bg-sky-600',
    badgeBg: 'bg-sky-50 text-sky-800',
  },
  maths: {
    label: 'Maths',
    subtitle: {
      mr: 'अंकगणित, पाढे व भूमिती (१० टप्पे)',
      hi: 'अंकगणित, पहाड़े व ज्यामिति (१० स्तर)',
      en: 'Numbers, Tables & Geometry (10 Levels)',
    },
    levels: MATHS_LEVELS,
    gradient: 'from-emerald-500 to-teal-600',
    border: 'border-emerald-200',
    bar: 'bg-emerald-600',
    badgeBg: 'bg-emerald-50 text-emerald-800',
  },
};

function loadSavedLang(): Language {
  try {
    const raw = localStorage.getItem(LANG_KEY);
    if (raw === 'mr' || raw === 'hi' || raw === 'en') return raw;
  } catch {
    // ignore
  }
  return 'mr';
}

function loadAssemblyHistory(): AssemblyHistoryEntry[] {
  try {
    const raw = localStorage.getItem(ASSEMBLY_HISTORY_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is AssemblyHistoryEntry =>
        Boolean(item) && typeof item === 'object' && typeof item.date === 'string'
    );
  } catch {
    return [];
  }
}

function loadAssemblyCompleted(): Record<string, AssemblyItemId[]> {
  try {
    const raw = localStorage.getItem(ASSEMBLY_COMPLETED_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object'
      ? (parsed as Record<string, AssemblyItemId[]>)
      : {};
  } catch {
    return {};
  }
}

function formatClock(totalSeconds: number): string {
  const safe = Math.max(0, totalSeconds);
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function App() {
  const [lang, setLang] = useState<Language>(loadSavedLang);
  const [view, setView] = useState<AppView>('home');

  // Student auth & isolated progress
  const [profiles, setProfiles] = useState<StudentProfile[]>(loadProfiles);
  const [activeStudentId, setActiveStudentId] = useState<string | null>(() => {
    const savedId = loadActiveStudentId();
    const list = loadProfiles();
    return savedId && list.some((p) => p.studentId === savedId) ? savedId : null;
  });
  const [progressMap, setProgressMap] =
    useState<Record<string, StudentProgressRecord>>(loadProgressMap);

  // Audio state (peaceful instrumental WAV only)
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  // Assembly state
  const [assemblyDate, setAssemblyDate] = useState<string>(getTodayIso);
  const [assemblyLoading, setAssemblyLoading] = useState(false);
  const [dinvishesh, setDinvishesh] = useState<DinvisheshResult | null>(null);
  const [activeReaderItem, setActiveReaderItem] = useState<AssemblyItemId | null>(null);
  const [assemblyHistory, setAssemblyHistory] =
    useState<AssemblyHistoryEntry[]>(loadAssemblyHistory);
  const [assemblyCompletedMap, setAssemblyCompletedMap] =
    useState<Record<string, AssemblyItemId[]>>(loadAssemblyCompleted);

  // Group Study & Master Exam state
  const [activeSubject, setActiveSubject] = useState<SubjectId>('marathi');
  const [activeLevelNumber, setActiveLevelNumber] = useState<number>(1);
  const [activeMasterExam, setActiveMasterExam] = useState(false);
  const [selectedCertAttempt, setSelectedCertAttempt] = useState<MasterTestAttempt | null>(null);
  const [certReturnView, setCertReturnView] = useState<'study-dashboard' | 'history'>(
    'study-dashboard'
  );
  const [historyTab, setHistoryTab] = useState<'tests' | 'assembly'>('tests');

  const dinvisheshReqRef = useRef(0);
  const copy = UI_COPY[lang];

  const activeStudent = useMemo(
    () => profiles.find((p) => p.studentId === activeStudentId) ?? null,
    [profiles, activeStudentId]
  );

  const activeProgress = useMemo(
    () => getStudentProgress(progressMap, activeStudent?.studentId ?? ''),
    [progressMap, activeStudent]
  );

  const bestMasterAttempt = useMemo(
    () => getBestPassedMasterAttempt(activeProgress),
    [activeProgress]
  );

  const masterUnlocked = useMemo(
    () => isMasterTestUnlocked(activeProgress),
    [activeProgress]
  );

  const totalPassedLevels =
    activeProgress.passedLevels.marathi.length +
    activeProgress.passedLevels.english.length +
    activeProgress.passedLevels.maths.length;

  const personalAssemblyHistory = useMemo(
    () =>
      activeStudent
        ? assemblyHistory.filter((entry) => entry.studentId === activeStudent.studentId)
        : [],
    [assemblyHistory, activeStudent]
  );

  const totalHistoryCount =
    activeProgress.masterAttempts.length +
    activeProgress.levelAttempts.length +
    personalAssemblyHistory.length;

  const dayIndex = useMemo(() => parseIsoDate(assemblyDate).getDay(), [assemblyDate]);

  const completedKey = activeStudent
    ? `${activeStudent.studentId}::${assemblyDate}`
    : assemblyDate;
  const completedItems = useMemo(
    () => assemblyCompletedMap[completedKey] ?? [],
    [assemblyCompletedMap, completedKey]
  );

  const isSessionLogged = useMemo(() => {
    if (!activeStudent) return false;
    return assemblyHistory.some(
      (entry) =>
        entry.studentId === activeStudent.studentId &&
        entry.date === assemblyDate &&
        entry.lang === lang
    );
  }, [assemblyHistory, activeStudent, assemblyDate, lang]);

  // Persist language
  useEffect(() => {
    try {
      localStorage.setItem(LANG_KEY, lang);
    } catch {
      // ignore
    }
  }, [lang]);

  // Persist student records
  useEffect(() => {
    saveProfiles(profiles);
  }, [profiles]);

  useEffect(() => {
    saveActiveStudentId(activeStudentId);
  }, [activeStudentId]);

  useEffect(() => {
    saveProgressMap(progressMap);
  }, [progressMap]);

  // Persist assembly logs & completed checklist
  useEffect(() => {
    try {
      localStorage.setItem(ASSEMBLY_HISTORY_KEY, JSON.stringify(assemblyHistory));
    } catch {
      // ignore
    }
  }, [assemblyHistory]);

  useEffect(() => {
    try {
      localStorage.setItem(ASSEMBLY_COMPLETED_KEY, JSON.stringify(assemblyCompletedMap));
    } catch {
      // ignore
    }
  }, [assemblyCompletedMap]);

  // Clean up audio on unmount
  useEffect(() => {
    return () => {
      morningChimePlayer.dispose();
    };
  }, []);

  // Scroll to top when view changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [view, activeMasterExam]);

  const handleChangeLang = useCallback((nextLang: Language) => {
    setLang(nextLang);
    setDinvishesh((prev) => (prev && prev.lang === nextLang ? prev : null));
  }, []);

  const handleTogglePlay = useCallback(async () => {
    if (isPlaying) {
      morningChimePlayer.pause();
      setIsPlaying(false);
    } else {
      const ok = await morningChimePlayer.start();
      setIsPlaying(ok);
    }
  }, [isPlaying]);

  const handleToggleMute = useCallback(() => {
    setIsMuted((prev) => {
      const next = !prev;
      morningChimePlayer.setMuted(next);
      return next;
    });
  }, []);

  const handleSignIn = useCallback((profile: StudentProfile) => {
    morningChimePlayer.playGentleTapChime();
    setProfiles((prev) => {
      const idx = prev.findIndex((p) => p.studentId === profile.studentId);
      if (idx >= 0) {
        const next = prev.slice();
        next[idx] = profile;
        return next;
      }
      return [profile, ...prev];
    });
    setActiveStudentId(profile.studentId);
    setView('home');
    setActiveReaderItem(null);
    setActiveMasterExam(false);
    setSelectedCertAttempt(null);
  }, []);

  const handleSignOut = useCallback(() => {
    setActiveStudentId(null);
    setActiveReaderItem(null);
    setActiveMasterExam(false);
    setSelectedCertAttempt(null);
    setView('home');
  }, []);

  const loadDinvisheshSafe = useCallback(
    async (isoDate: string, targetLang: Language, showOverlay: boolean) => {
      const reqId = ++dinvisheshReqRef.current;
      const cached = getCachedDinvishesh(isoDate, targetLang);
      if (cached) {
        setDinvishesh(cached);
        setAssemblyLoading(false);
        return;
      }
      if (showOverlay) setAssemblyLoading(true);
      try {
        const res = await fetchDinvishesh(isoDate, targetLang);
        if (dinvisheshReqRef.current === reqId && res.lang === targetLang) {
          setDinvishesh(res);
        }
      } finally {
        if (dinvisheshReqRef.current === reqId) {
          setAssemblyLoading(false);
        }
      }
    },
    []
  );

  const handleOpenAssemblyMenu = useCallback(
    async (targetDate: string = assemblyDate, targetLang: Language = lang) => {
      morningChimePlayer.playGentleTapChime();
      setAssemblyDate(targetDate);
      setLang(targetLang);
      setDinvishesh((prev) => (prev && prev.lang === targetLang ? prev : null));
      setView('assembly-menu');
      await loadDinvisheshSafe(targetDate, targetLang, true);
    },
    [assemblyDate, lang, loadDinvisheshSafe]
  );

  const handleSwitchAssemblyLang = useCallback(
    (nextLang: Language) => {
      if (nextLang === lang) return;
      setLang(nextLang);
      setDinvishesh(null);
      const needsOverlay = !activeReaderItem || activeReaderItem === 'special-day';
      void loadDinvisheshSafe(assemblyDate, nextLang, needsOverlay);
    },
    [activeReaderItem, assemblyDate, lang, loadDinvisheshSafe]
  );

  const handleToggleCompletedItem = useCallback(
    (itemId: AssemblyItemId) => {
      morningChimePlayer.playGentleTapChime();
      setAssemblyCompletedMap((prev) => {
        const curr = prev[completedKey] ?? [];
        const exists = curr.includes(itemId);
        const updated = exists ? curr.filter((x) => x !== itemId) : [...curr, itemId];
        return { ...prev, [completedKey]: updated };
      });
    },
    [completedKey]
  );

  const handleLogAssembly = useCallback(() => {
    if (!activeStudent) return;
    morningChimePlayer.playGentleTapChime();
    const count = completedItems.length;
    setAssemblyHistory((prev) => {
      const idx = prev.findIndex(
        (e) =>
          e.studentId === activeStudent.studentId &&
          e.date === assemblyDate &&
          e.lang === lang
      );
      const entry: AssemblyHistoryEntry = {
        id: `asm-${Date.now()}`,
        studentId: activeStudent.studentId,
        studentName: activeStudent.fullName,
        date: assemblyDate,
        dayIndex,
        lang,
        completedCount: count,
        loggedAt: new Date().toISOString(),
      };
      if (idx >= 0) {
        const next = prev.slice();
        next[idx] = { ...entry, id: prev[idx].id };
        return next;
      }
      return [entry, ...prev];
    });
  }, [activeStudent, assemblyDate, completedItems.length, dayIndex, lang]);

  const handleRecordLevelAttempt = useCallback((attempt: LevelTestAttempt) => {
    setProgressMap((prev) => recordLevelAttempt(prev, attempt));
  }, []);

  const handleRecordMasterAttempt = useCallback((attempt: MasterTestAttempt) => {
    setProgressMap((prev) => recordMasterAttempt(prev, attempt));
  }, []);

  const handleOpenCertificate = useCallback(
    (attempt: MasterTestAttempt, returnTo: 'study-dashboard' | 'history') => {
      setSelectedCertAttempt(attempt);
      setCertReturnView(returnTo);
      setActiveMasterExam(false);
      setView('certificate');
    },
    []
  );

  const handleGoHome = useCallback(() => {
    setActiveReaderItem(null);
    setView('home');
  }, []);

  const handleGoHistory = useCallback(() => {
    setActiveReaderItem(null);
    setView('history');
  }, []);

  const currentSubjectMeta = SUBJECT_META[activeSubject];
  const currentLevelDef =
    currentSubjectMeta.levels.find((lvl) => lvl.levelNumber === activeLevelNumber) ??
    currentSubjectMeta.levels[0];

  const createdByText =
    lang === 'mr'
      ? 'निर्मिती व संकल्पना: विराट'
      : lang === 'hi'
        ? 'निर्माण एवं संकल्पना: विराट'
        : 'Created by Virat';

  const startAssemblyLabel =
    lang === 'mr'
      ? 'परिपाठ सुरू'
      : lang === 'hi'
        ? 'सभा शुरू'
        : 'Start Assembly';

  const groupStudyLabel =
    lang === 'mr'
      ? 'गट अभ्यास'
      : lang === 'hi'
        ? 'समूह अध्ययन'
        : 'Group Study';

  return (
    <div className="min-h-screen flex flex-col morning-canvas text-slate-900">
      {!activeMasterExam && <SparkleCanvas />}

      {!activeMasterExam && (
        <TopBar
          lang={lang}
          isPlaying={isPlaying}
          isMuted={isMuted}
          activeStudent={activeStudent}
          onTogglePlay={() => void handleTogglePlay()}
          onToggleMute={handleToggleMute}
          onSignOut={handleSignOut}
        />
      )}

      {assemblyLoading && <LoadingOverlay lang={lang} />}

      <main
        className={`flex-1 w-full max-w-5xl mx-auto px-4 sm:px-6 ${
          activeStudent && !activeMasterExam ? 'pt-5 pb-24' : 'pt-4 pb-10'
        }`}
      >
        {/* ================= MANDATORY STUDENT SIGN-IN GATE ================= */}
        {!activeStudent ? (
          <StudentSignInScreen
            lang={lang}
            existingProfiles={profiles}
            onChangeLang={handleChangeLang}
            onSignIn={handleSignIn}
          />
        ) : activeMasterExam ? (
          /* ================= 100-QUESTION LOCKED MASTER TEST ================= */
          <MasterTestExam
            student={activeStudent}
            lang={lang}
            onSaveAttempt={handleRecordMasterAttempt}
            onViewCertificate={(attempt) => handleOpenCertificate(attempt, 'study-dashboard')}
            onExit={() => {
              setActiveMasterExam(false);
              setView('study-dashboard');
            }}
          />
        ) : view === 'home' ? (
          /* ================= HOME DASHBOARD (MODERN HERO + 2 CLEAN BUTTONS) ================= */
          <section className="max-w-4xl mx-auto py-6 sm:py-12">
            <div className="card-modern p-7 sm:p-12 lg:p-14 flex flex-col items-center text-center gap-7 sm:gap-8">
              {/* Crisp Modern Hero Illustration */}
              <SchoolboySvg size="lg" />

              {/* Bold Confident Brand Title + Creator Badge */}
              <div className="space-y-2.5 max-w-2xl">
                <h1 className="rainbow-3d-title font-display text-5xl sm:text-6xl lg:text-7xl font-extrabold leading-[1.06] text-balance">
                  SMART MORNING
                </h1>
                <div className="flex justify-center">
                  <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-amber-100/80 border border-amber-200/90 text-xs sm:text-sm font-display font-bold text-amber-800">
                    ✨ {createdByText}
                  </span>
                </div>
                <p className="text-base sm:text-lg text-slate-600 font-medium leading-relaxed pt-1">
                  {lang === 'mr'
                    ? `नमस्कार, ${activeStudent.fullName}! आजचा दिवस ज्ञान, शिस्त आणि आनंदाने सुरू करूया.`
                    : lang === 'hi'
                      ? `नमस्ते, ${activeStudent.fullName}! आज का दिन ज्ञान, अनुशासन और आनंद के साथ शुरू करें।`
                      : `Welcome back, ${activeStudent.fullName}! Daily school assembly and step-by-step learning in Marathi, English & Maths.`}
                </p>
              </div>

              {/* Exactly 2 Clean, Short, Tactile 3D Bubble Action Buttons */}
              <div className="w-full max-w-xl grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    morningChimePlayer.playGentleTapChime();
                    setView('assembly-date');
                  }}
                  className="btn-3d btn-3d-orange h-18 sm:h-20 rounded-3xl px-7 text-white font-display text-xl sm:text-2xl font-extrabold flex items-center justify-center gap-3 cursor-pointer whitespace-nowrap"
                >
                  <Sunrise className="w-7 h-7 shrink-0" />
                  <span>{startAssemblyLabel}</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    morningChimePlayer.playGentleTapChime();
                    setView('study-dashboard');
                  }}
                  className="btn-3d btn-3d-blue h-18 sm:h-20 rounded-3xl px-7 text-white font-display text-xl sm:text-2xl font-extrabold flex items-center justify-center gap-3 cursor-pointer whitespace-nowrap"
                >
                  <GraduationCap className="w-7 h-7 shrink-0" />
                  <span>{groupStudyLabel}</span>
                </button>
              </div>

              <p className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 pt-1">
                <Lock className="w-3.5 h-3.5 shrink-0" />
                <span>{copy.lockedNote}</span>
              </p>
            </div>
          </section>
        ) : view === 'assembly-date' ? (
          /* ================= ASSEMBLY STEP 1: DATE & DAY ================= */
          <section className="max-w-xl mx-auto space-y-5">
            <button
              type="button"
              onClick={handleGoHome}
              className="btn-3d btn-3d-white inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-bold text-slate-700 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{copy.back}</span>
            </button>

            <div className="card-modern p-6 sm:p-9 space-y-6">
              <div className="space-y-1">
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 flex items-center gap-2.5">
                  <Calendar className="w-7 h-7 text-orange-500 shrink-0" />
                  <span>{copy.step1Title}</span>
                </h2>
                <p className="text-sm text-slate-600">{copy.step1Subtitle}</p>
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="assembly-date-input"
                  className="block text-sm font-bold text-slate-800"
                >
                  {copy.selectDateLabel}
                </label>
                <input
                  id="assembly-date-input"
                  type="date"
                  value={assemblyDate}
                  onChange={(e) => {
                    if (e.target.value) setAssemblyDate(e.target.value);
                  }}
                  className="w-full h-12 px-4 rounded-2xl border-2 border-sky-200 bg-sky-50 text-base font-bold text-slate-900 focus:outline-none focus:border-orange-500"
                />
                <p className="text-xs font-semibold text-sky-800">
                  {copy.daysFull[dayIndex]} · {formatReadableDate(assemblyDate, lang)}
                </p>
              </div>

              <div className="space-y-2">
                <p className="text-sm font-bold text-slate-800">{copy.selectDayLabel}</p>
                <div className="grid grid-cols-4 sm:grid-cols-7 gap-2">
                  {copy.daysShort.map((shortLabel, idx) => {
                    const selected = dayIndex === idx;
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setAssemblyDate(shiftDateToWeekday(assemblyDate, idx))}
                        className={`h-11 rounded-xl text-xs sm:text-sm font-bold border-2 cursor-pointer transition-colors ${
                          selected
                            ? 'bg-orange-500 text-white border-orange-600 shadow-sm'
                            : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-orange-50 hover:border-orange-300'
                        }`}
                      >
                        {shortLabel}
                      </button>
                    );
                  })}
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  morningChimePlayer.playGentleTapChime();
                  setView('assembly-lang');
                }}
                className="btn-3d btn-3d-orange w-full h-14 rounded-2xl text-white font-display text-lg font-bold flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>{copy.nextChooseLang}</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </section>
        ) : view === 'assembly-lang' ? (
          /* ================= ASSEMBLY STEP 2: LANGUAGE ================= */
          <section className="max-w-xl mx-auto space-y-5">
            <button
              type="button"
              onClick={() => setView('assembly-date')}
              className="btn-3d btn-3d-white inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-bold text-slate-700 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{copy.back}</span>
            </button>

            <div className="card-modern p-6 sm:p-9 space-y-6">
              <div className="space-y-1">
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 flex items-center gap-2.5">
                  <Globe2 className="w-7 h-7 text-sky-600 shrink-0" />
                  <span>{copy.step2Title}</span>
                </h2>
                <p className="text-sm text-slate-600">{copy.step2Subtitle}</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                {(
                  [
                    { id: 'mr', label: 'मराठी' },
                    { id: 'hi', label: 'हिंदी' },
                    { id: 'en', label: 'English' },
                  ] as const
                ).map((item) => {
                  const selected = lang === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleChangeLang(item.id)}
                      className={`h-16 rounded-2xl border-2 px-5 flex items-center justify-center cursor-pointer transition-all font-display text-xl font-extrabold whitespace-nowrap ${
                        selected
                          ? 'bg-sky-600 text-white border-sky-700 shadow-[0_4px_0_#075985]'
                          : 'bg-slate-50 text-slate-800 border-slate-200 hover:bg-sky-50 hover:border-sky-300'
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => void handleOpenAssemblyMenu(assemblyDate, lang)}
                className="btn-3d btn-3d-blue w-full h-14 rounded-2xl text-white font-display text-lg font-extrabold flex items-center justify-center gap-2 cursor-pointer"
              >
                <Sun className="w-5 h-5" />
                <span>{copy.openAssemblyMenu}</span>
              </button>
            </div>
          </section>
        ) : view === 'assembly-menu' ? (
          /* ================= ASSEMBLY MENU (10 CLEAN SHORT BUTTONS) ================= */
          <section className="max-w-4xl mx-auto space-y-6">
            <div className="card-modern p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <button
                  type="button"
                  onClick={() => setView('assembly-lang')}
                  className="btn-3d btn-3d-white inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold text-slate-700 cursor-pointer shrink-0 whitespace-nowrap"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>{copy.back}</span>
                </button>
                <div className="min-w-0">
                  <p className="text-xs font-medium text-sky-700">
                    {copy.daysFull[dayIndex]} · {formatReadableDate(assemblyDate, lang)}
                  </p>
                  <h2 className="font-display text-lg sm:text-xl font-extrabold text-slate-900 truncate tabular-nums">
                    {localizeDigits(completedItems.length, lang)} / {localizeDigits(10, lang)}{' '}
                    {copy.completedOfTen}
                  </h2>
                </div>
              </div>

              <div className="flex items-center gap-2 flex-wrap">
                <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-slate-100 border border-slate-200">
                  {(['mr', 'hi', 'en'] as Language[]).map((code) => (
                    <button
                      key={code}
                      type="button"
                      onClick={() => handleSwitchAssemblyLang(code)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition-colors whitespace-nowrap ${
                        lang === code ? 'bg-sky-600 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {code === 'mr' ? 'मराठी' : code === 'hi' ? 'हिंदी' : 'EN'}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={handleLogAssembly}
                  className={`btn-3d inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold cursor-pointer whitespace-nowrap ${
                    isSessionLogged ? 'btn-3d-green text-white' : 'btn-3d-orange text-white'
                  }`}
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{isSessionLogged ? copy.loggedButton : copy.logButton}</span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {ASSEMBLY_ORDER.map((itemId) => {
                const style = ASSEMBLY_ITEM_STYLE[itemId];
                const Icon = style.icon;
                const info = copy.assemblyItems[itemId];
                const done = completedItems.includes(itemId);
                return (
                  <button
                    key={itemId}
                    type="button"
                    onClick={() => {
                      morningChimePlayer.playGentleTapChime();
                      setActiveReaderItem(itemId);
                    }}
                    className={`btn-3d ${style.color} h-18 rounded-2xl px-5 text-white flex items-center justify-between gap-3 cursor-pointer`}
                  >
                    <span className="flex items-center gap-3.5 min-w-0">
                      <span className="w-11 h-11 rounded-xl bg-white/20 flex items-center justify-center shrink-0">
                        <Icon className="w-6 h-6" />
                      </span>
                      <span className="font-display text-lg sm:text-xl font-extrabold truncate">
                        {info.title}
                      </span>
                    </span>
                    {done && <CheckCircle2 className="w-6 h-6 text-white shrink-0" />}
                  </button>
                );
              })}
            </div>
          </section>
        ) : view === 'study-dashboard' ? (
          /* ================= GROUP STUDY: 3 SUBJECTS + MASTER TEST ================= */
          <section className="max-w-3xl mx-auto space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={handleGoHome}
                className="btn-3d btn-3d-white inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-bold text-slate-700 cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>{copy.home}</span>
              </button>

              <p className="text-xs sm:text-sm font-bold text-slate-700 tabular-nums">
                {lang === 'mr'
                  ? `एकूण प्रगती: ${localizeDigits(totalPassedLevels, lang)} / ३० टप्पे`
                  : lang === 'hi'
                    ? `कुल प्रगति: ${localizeDigits(totalPassedLevels, lang)} / ३० स्तर`
                    : `Overall Progress: ${totalPassedLevels} / 30 Levels`}
              </p>
            </div>

            <div className="text-center space-y-1">
              <h2 className="font-display text-2xl sm:text-4xl font-bold text-slate-900">
                {lang === 'mr'
                  ? 'गट अभ्यास (Step-by-Step)'
                  : lang === 'hi'
                    ? 'समूह अध्ययन (Step-by-Step)'
                    : 'Step-by-Step Group Study'}
              </h2>
              <p className="text-sm text-slate-600">
                {lang === 'mr'
                  ? 'प्रत्येक विषयात १० टप्पे आहेत. एका वेळी एक मुद्दा शिका, टेस्ट द्या आणि पुढील टप्पा उघडा.'
                  : lang === 'hi'
                    ? 'हर विषय में १० स्तर हैं। एक बार में एक बिंदु सीखें, टेस्ट दें और अगला स्तर खोलें।'
                    : 'Master 10 focused levels in each subject, one concept at a time, to unlock the 100-question Master Test.'}
              </p>
            </div>

            {/* 3 Core Subject Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {(['marathi', 'english', 'maths'] as SubjectId[]).map((subId) => {
                const meta = SUBJECT_META[subId];
                const passedCount = activeProgress.passedLevels[subId].length;
                const currentLvl = getUnlockedLevelDisplay(activeProgress, subId);
                const pct = Math.round((passedCount / 10) * 100);
                return (
                  <button
                    key={subId}
                    type="button"
                    onClick={() => {
                      morningChimePlayer.playGentleTapChime();
                      setActiveSubject(subId);
                      setView('study-levels');
                    }}
                    className={`card-modern hover:-translate-y-0.5 hover:shadow-xl transition-all p-6 text-left flex flex-col justify-between gap-5 cursor-pointer`}
                  >
                    <div className="space-y-2.5">
                      <div
                        className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${meta.gradient} text-white flex items-center justify-center shadow-sm`}
                      >
                        <BookOpen className="w-6 h-6" />
                      </div>
                      <div>
                        <h3 className="font-display text-2xl font-bold text-slate-900">
                          {meta.label}
                        </h3>
                        <p className="text-xs font-medium text-slate-600 mt-0.5">
                          {meta.subtitle[lang]}
                        </p>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-xs font-bold tabular-nums">
                        <span className="text-slate-600">Level {currentLvl} / 10</span>
                        <span className={`px-2 py-0.5 rounded-lg ${meta.badgeBg}`}>
                          {passedCount}/10
                        </span>
                      </div>
                      <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all ${meta.bar}`}
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Final 100-Question Master Test Card */}
            <div
              className={`rounded-3xl p-6 sm:p-7 space-y-4 ${
                masterUnlocked
                  ? 'bg-gradient-to-br from-amber-50 via-white to-orange-50 border-2 border-amber-300 shadow-[0_14px_34px_-12px_rgba(245,158,11,0.28)]'
                  : 'card-modern'
              }`}
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="flex items-start gap-3.5">
                  <span
                    className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 ${
                      masterUnlocked
                        ? 'bg-amber-500 text-white'
                        : 'bg-slate-200 text-slate-500'
                    }`}
                  >
                    {masterUnlocked ? <Award className="w-8 h-8" /> : <Lock className="w-7 h-7" />}
                  </span>
                  <div className="space-y-1">
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
                      {lang === 'mr'
                        ? 'अंतिम मास्टर टेस्ट (१०० प्रश्न)'
                        : lang === 'hi'
                          ? 'अंतिम मास्टर टेस्ट (१०० प्रश्न)'
                          : 'Final Master Test (100 Questions)'}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600">
                      {masterUnlocked
                        ? lang === 'mr'
                          ? 'अभिनंदन! सर्व ३० टप्पे पूर्ण झाले आहेत. ६० मिनिटांची लॉक परीक्षा सुरू करा.'
                          : lang === 'hi'
                            ? 'बधाई! सभी ३० स्तर पूर्ण हुए। ६० मिनट की लॉक परीक्षा शुरू करें।'
                            : 'All 30 levels completed! Start the 60-minute locked exam to earn your official certificate.'
                        : lang === 'mr'
                          ? `मराठी, English आणि Maths चे सर्व १०-१० टप्पे पूर्ण झाल्यावर ही टेस्ट उघडेल (${localizeDigits(totalPassedLevels, lang)}/३० पूर्ण).`
                          : lang === 'hi'
                            ? `मराठी, English और Maths के सभी १०-१० स्तर पूर्ण होने पर यह टेस्ट खुलेगा (${localizeDigits(totalPassedLevels, lang)}/३० पूर्ण).`
                            : `Complete all 10 levels in Marathi, English, and Maths to unlock (${totalPassedLevels}/30 completed).`}
                    </p>
                  </div>
                </div>
              </div>

              <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-orange-500 via-sky-500 to-emerald-500 transition-all"
                  style={{ width: `${Math.round((totalPassedLevels / 30) * 100)}%` }}
                />
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  disabled={!masterUnlocked}
                  onClick={() => {
                    morningChimePlayer.playGentleTapChime();
                    setActiveMasterExam(true);
                  }}
                  className={`btn-3d btn-3d-orange px-7 h-13 rounded-2xl text-white font-display text-base sm:text-lg font-extrabold inline-flex items-center gap-2 disabled:opacity-45 cursor-pointer whitespace-nowrap`}
                >
                  {masterUnlocked ? <Compass className="w-5 h-5" /> : <Lock className="w-4 h-4" />}
                  <span>
                    {lang === 'mr'
                      ? 'मास्टर टेस्ट'
                      : lang === 'hi'
                        ? 'मास्टर टेस्ट'
                        : 'Start Master Test'}
                  </span>
                </button>

                {bestMasterAttempt && (
                  <button
                    type="button"
                    onClick={() => handleOpenCertificate(bestMasterAttempt, 'study-dashboard')}
                    className="btn-3d btn-3d-green px-6 h-13 rounded-2xl text-white font-display text-base sm:text-lg font-extrabold inline-flex items-center gap-2 cursor-pointer whitespace-nowrap"
                  >
                    <Award className="w-5 h-5" />
                    <span>
                      {lang === 'mr'
                        ? 'प्रमाणपत्र'
                        : lang === 'hi'
                          ? 'प्रमाणपत्र'
                          : 'View Certificate'}
                    </span>
                  </button>
                )}
              </div>
            </div>
          </section>
        ) : view === 'study-levels' ? (
          /* ================= SUBJECT 10-LEVEL ROADMAP ================= */
          <section className="max-w-3xl mx-auto space-y-5">
            <div className="card-modern p-4 sm:p-6 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setView('study-dashboard')}
                  className="btn-3d btn-3d-white inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold text-slate-700 cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>{copy.back}</span>
                </button>
                <div>
                  <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
                    {currentSubjectMeta.label}
                  </h2>
                  <p className="text-xs text-slate-600">
                    {activeProgress.passedLevels[activeSubject].length} / 10 Levels Passed
                  </p>
                </div>
              </div>

              <div className="w-36 h-2.5 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all ${currentSubjectMeta.bar}`}
                  style={{
                    width: `${activeProgress.passedLevels[activeSubject].length * 10}%`,
                  }}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {currentSubjectMeta.levels.map((lvl) => {
                const passed = activeProgress.passedLevels[activeSubject].includes(
                  lvl.levelNumber
                );
                const unlocked = isLevelUnlocked(
                  activeProgress,
                  activeSubject,
                  lvl.levelNumber
                );
                return (
                  <button
                    key={lvl.levelNumber}
                    type="button"
                    disabled={!unlocked}
                    onClick={() => {
                      morningChimePlayer.playGentleTapChime();
                      setActiveLevelNumber(lvl.levelNumber);
                      setView('study-level-flow');
                    }}
                    className={`rounded-2xl border-2 p-4 text-left flex items-center justify-between gap-3 transition-all ${
                      passed
                        ? 'bg-emerald-50/70 border-emerald-300 hover:border-emerald-500 cursor-pointer'
                        : unlocked
                          ? 'bg-white border-sky-200 hover:border-sky-500 shadow-sm cursor-pointer'
                          : 'bg-slate-100/80 border-slate-200 opacity-65 cursor-not-allowed'
                    }`}
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <span
                        className={`w-11 h-11 rounded-xl font-display text-lg font-bold flex items-center justify-center shrink-0 tabular-nums ${
                          passed
                            ? 'bg-emerald-600 text-white'
                            : unlocked
                              ? `bg-gradient-to-br ${currentSubjectMeta.gradient} text-white`
                              : 'bg-slate-300 text-slate-600'
                        }`}
                      >
                        {lvl.levelNumber}
                      </span>
                      <div className="min-w-0">
                        <p className="font-display text-base font-bold text-slate-900 truncate">
                          {lvl.title}
                        </p>
                        <p className="text-xs text-slate-600 truncate">{lvl.subtitle}</p>
                      </div>
                    </div>

                    {passed ? (
                      <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0" />
                    ) : unlocked ? (
                      <ArrowRight className="w-5 h-5 text-sky-600 shrink-0" />
                    ) : (
                      <Lock className="w-5 h-5 text-slate-400 shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>
          </section>
        ) : view === 'study-level-flow' ? (
          /* ================= STEP-BY-STEP SINGLE-CONCEPT LEVEL FLOW ================= */
          <LevelStudyFlow
            key={`${activeSubject}-${activeLevelNumber}`}
            level={currentLevelDef}
            student={activeStudent}
            lang={lang}
            isAlreadyPassed={activeProgress.passedLevels[activeSubject].includes(
              currentLevelDef.levelNumber
            )}
            onRecordAttempt={handleRecordLevelAttempt}
            onBackToLevels={() => setView('study-levels')}
            onGoNextLevel={() =>
              setActiveLevelNumber((prev) => Math.min(10, prev + 1))
            }
          />
        ) : view === 'certificate' ? (
          /* ================= PRINTABLE OFFICIAL CERTIFICATE ================= */
          selectedCertAttempt || bestMasterAttempt ? (
            <MasterCertificate
              attempt={(selectedCertAttempt ?? bestMasterAttempt)!}
              onBack={() => setView(certReturnView)}
            />
          ) : (
            <div className="max-w-md mx-auto text-center py-12 space-y-4">
              <p className="text-slate-700 font-semibold">
                Complete the Master Test (60%+) to unlock your official certificate.
              </p>
              <button
                type="button"
                onClick={() => setView('study-dashboard')}
                className="btn-3d btn-3d-blue px-6 py-2.5 rounded-xl text-white font-bold cursor-pointer"
              >
                {copy.back}
              </button>
            </div>
          )
        ) : (
          /* ================= READ-ONLY PERSONAL HISTORY ================= */
          <section className="max-w-3xl mx-auto space-y-5">
            <div className="card-modern p-5 sm:p-6 space-y-4">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h2 className="font-display text-2xl font-bold text-slate-900 flex items-center gap-2">
                    <ClipboardList className="w-6 h-6 text-sky-600 shrink-0" />
                    <span>
                      {activeStudent.fullName} — {copy.history}
                    </span>
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600 mt-0.5 flex items-center gap-1.5">
                    <Lock className="w-3.5 h-3.5 shrink-0" />
                    <span>{copy.testHistoryLockedNote}</span>
                  </p>
                </div>

                {bestMasterAttempt && (
                  <button
                    type="button"
                    onClick={() => handleOpenCertificate(bestMasterAttempt, 'history')}
                    className="btn-3d btn-3d-orange inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold text-white cursor-pointer"
                  >
                    <Award className="w-4 h-4" />
                    <span>Certificate</span>
                  </button>
                )}
              </div>

              <div className="grid grid-cols-2 gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => setHistoryTab('tests')}
                  className={`h-11 rounded-xl font-display text-sm font-bold cursor-pointer transition-colors whitespace-nowrap ${
                    historyTab === 'tests'
                      ? 'bg-sky-600 text-white shadow-sm'
                      : 'bg-slate-100 text-slate-700 hover:bg-sky-50'
                  }`}
                >
                  {lang === 'mr'
                    ? 'टेस्ट गुण'
                    : lang === 'hi'
                      ? 'टेस्ट अंक'
                      : 'Test Scores'}
                </button>
                <button
                  type="button"
                  onClick={() => setHistoryTab('assembly')}
                  className={`h-11 rounded-xl font-display text-sm font-bold cursor-pointer transition-colors whitespace-nowrap ${
                    historyTab === 'assembly'
                      ? 'bg-orange-500 text-white shadow-sm'
                      : 'bg-slate-100 text-slate-700 hover:bg-orange-50'
                  }`}
                >
                  {lang === 'mr' ? 'परिपाठ' : lang === 'hi' ? 'सभा' : 'Assembly'}
                </button>
              </div>
            </div>

            {historyTab === 'tests' ? (
              <div className="space-y-4">
                {activeProgress.masterAttempts.length === 0 &&
                activeProgress.levelAttempts.length === 0 ? (
                  <div className="bg-white rounded-3xl border-2 border-slate-200 p-8 text-center space-y-2">
                    <p className="font-display text-lg font-bold text-slate-800">
                      {lang === 'mr'
                        ? 'अद्याप कोणतीही टेस्ट दिलेली नाही'
                        : lang === 'hi'
                          ? 'अभी कोई टेस्ट नहीं दिया गया है'
                          : 'No test scores recorded yet'}
                    </p>
                    <p className="text-sm text-slate-600">
                      {lang === 'mr'
                        ? 'गट अभ्यासातून टप्पे पूर्ण करून तुमची टेस्ट द्या.'
                        : lang === 'hi'
                          ? 'समूह अध्ययन से स्तर पूर्ण करके अपना टेस्ट दें।'
                          : 'Start any level in Group Study to record your personal progress.'}
                    </p>
                  </div>
                ) : (
                  <>
                    {/* Master Test Attempts */}
                    {activeProgress.masterAttempts.length > 0 && (
                      <div className="space-y-2.5">
                        <h3 className="font-display text-base font-bold text-amber-900 px-1">
                          Final Master Test (100 Questions)
                        </h3>
                        {activeProgress.masterAttempts.map((attempt) => (
                          <div
                            key={attempt.id}
                            className={`bg-white rounded-2xl border-2 p-4 flex flex-wrap items-center justify-between gap-3 ${
                              attempt.passed ? 'border-emerald-300' : 'border-amber-200'
                            }`}
                          >
                            <div className="space-y-1">
                              <p className="font-display text-base font-bold text-slate-900 tabular-nums">
                                {attempt.score} / {attempt.totalQuestions} ({attempt.percentage}%) —{' '}
                                <span
                                  className={
                                    attempt.passed ? 'text-emerald-700' : 'text-amber-700'
                                  }
                                >
                                  {attempt.passed ? 'PASS' : 'Retry'}
                                </span>
                              </p>
                              <p className="text-xs text-slate-600 tabular-nums">
                                {formatShortDate(attempt.dateIso, lang)} · मराठी{' '}
                                {attempt.marathiScore}/{attempt.marathiTotal} · English{' '}
                                {attempt.englishScore}/{attempt.englishTotal} · Maths{' '}
                                {attempt.mathsScore}/{attempt.mathsTotal} ·{' '}
                                {formatClock(attempt.timeTakenSeconds)}
                              </p>
                            </div>
                            {attempt.passed && (
                              <button
                                type="button"
                                onClick={() => handleOpenCertificate(attempt, 'history')}
                                className="btn-3d btn-3d-green px-4 py-2 rounded-xl text-xs font-bold text-white inline-flex items-center gap-1.5 cursor-pointer"
                              >
                                <Award className="w-4 h-4" />
                                <span>Certificate</span>
                              </button>
                            )}
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Level Test Attempts */}
                    {activeProgress.levelAttempts.length > 0 && (
                      <div className="space-y-2.5">
                        <h3 className="font-display text-base font-bold text-slate-800 px-1">
                          Level Test History
                        </h3>
                        {activeProgress.levelAttempts.map((attempt) => (
                          <div
                            key={attempt.id}
                            className="bg-white rounded-2xl border-2 border-slate-200 px-4 py-3 flex items-center justify-between gap-3"
                          >
                            <div>
                              <p className="font-display text-sm sm:text-base font-bold text-slate-900">
                                {SUBJECT_META[attempt.subject].label} — Level{' '}
                                {attempt.levelNumber}
                              </p>
                              <p className="text-xs text-slate-600">
                                {formatShortDate(attempt.dateIso, lang)}
                              </p>
                            </div>
                            <span
                              className={`px-3 py-1 rounded-xl text-xs font-bold tabular-nums ${
                                attempt.passed
                                  ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                                  : 'bg-amber-50 text-amber-800 border border-amber-200'
                              }`}
                            >
                              {attempt.score}/{attempt.totalQuestions} ({attempt.percentage}%)
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </>
                )}
              </div>
            ) : (
              <div className="space-y-3">
                {personalAssemblyHistory.length === 0 ? (
                  <div className="bg-white rounded-3xl border-2 border-slate-200 p-8 text-center space-y-2">
                    <p className="font-display text-lg font-bold text-slate-800">
                      {copy.noHistory}
                    </p>
                    <p className="text-sm text-slate-600">{copy.noHistorySub}</p>
                  </div>
                ) : (
                  personalAssemblyHistory.map((entry) => (
                    <div
                      key={entry.id}
                      className="bg-white rounded-2xl border-2 border-orange-200 px-4 py-3.5 flex flex-wrap items-center justify-between gap-3"
                    >
                      <div>
                        <p className="font-display text-base font-bold text-slate-900">
                          {formatReadableDate(entry.date, entry.lang)}
                        </p>
                        <p className="text-xs text-slate-600">
                          {entry.studentName} · {copy.langNames[entry.lang]} ·{' '}
                          {localizeDigits(entry.completedCount, lang)}/{localizeDigits(10, lang)}{' '}
                          {copy.itemsCompletedShort}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => void handleOpenAssemblyMenu(entry.date, entry.lang)}
                        className="btn-3d btn-3d-blue px-4 py-2 rounded-xl text-xs font-bold text-white cursor-pointer"
                      >
                        {copy.openSession}
                      </button>
                    </div>
                  ))
                )}
              </div>
            )}
          </section>
        )}
      </main>

      {/* Fixed Bottom Navigation: Home & History ONLY */}
      {activeStudent && !activeMasterExam && (
        <BottomNav
          currentView={view}
          lang={lang}
          historyCount={totalHistoryCount}
          onGoHome={handleGoHome}
          onGoHistory={handleGoHistory}
        />
      )}

      {/* Read-Only Assembly Item Modal */}
      {activeReaderItem && !activeMasterExam && (
        <ReaderModal
          itemId={activeReaderItem}
          isoDate={assemblyDate}
          dayIndex={dayIndex}
          lang={lang}
          dinvishesh={dinvishesh}
          isCompleted={completedItems.includes(activeReaderItem)}
          onChangeLang={handleSwitchAssemblyLang}
          onToggleCompleted={() => handleToggleCompletedItem(activeReaderItem)}
          onClose={() => setActiveReaderItem(null)}
        />
      )}
    </div>
  );
}

export default App;
