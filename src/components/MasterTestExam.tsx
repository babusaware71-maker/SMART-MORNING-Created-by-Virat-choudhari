import { useCallback, useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Award,
  Clock,
  Grid,
  Lock,
  ShieldAlert,
} from 'lucide-react';
import { Language, MasterTestAttempt, StudentProfile } from '../types';
import {
  MASTER_PASS_PERCENTAGE,
  MASTER_SUBJECT_TOTALS,
  MASTER_TEST_DURATION_SECONDS,
  MASTER_TEST_QUESTIONS,
} from '../data/masterTestQuestions';
import { getTodayIso, localizeDigits } from '../utils/dateUtils';
import { morningChimePlayer } from '../utils/audio';

interface MasterTestExamProps {
  student: StudentProfile;
  lang: Language;
  onSaveAttempt: (attempt: MasterTestAttempt) => void;
  onViewCertificate: (attempt: MasterTestAttempt) => void;
  onExit: () => void;
}

function formatClock(totalSeconds: number): string {
  const safe = Math.max(0, totalSeconds);
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function safeExitFullscreen() {
  try {
    if (document.fullscreenElement && document.exitFullscreen) {
      void document.exitFullscreen().catch(() => {});
    }
  } catch {
    // ignore inside restricted iframe
  }
}

export function MasterTestExam({
  student,
  lang,
  onSaveAttempt,
  onViewCertificate,
  onExit,
}: MasterTestExamProps) {
  const questions = MASTER_TEST_QUESTIONS;
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [secondsLeft, setSecondsLeft] = useState(MASTER_TEST_DURATION_SECONDS);
  const [showJumpGrid, setShowJumpGrid] = useState(false);
  const [confirmSubmit, setConfirmSubmit] = useState(false);
  const [tabSwitchCount, setTabSwitchCount] = useState(0);
  const [showTabWarning, setShowTabWarning] = useState(false);
  const [showBackBlocked, setShowBackBlocked] = useState(false);
  const [result, setResult] = useState<MasterTestAttempt | null>(null);
  const [wasAutoSubmitted, setWasAutoSubmitted] = useState(false);

  const startRef = useRef<number>(Date.now());
  const savedRef = useRef<boolean>(false);
  const answersRef = useRef<Record<string, number>>({});
  const switchRef = useRef<number>(0);
  const lastAlertRef = useRef<number>(0);

  useEffect(() => {
    answersRef.current = answers;
  }, [answers]);

  useEffect(() => {
    switchRef.current = tabSwitchCount;
  }, [tabSwitchCount]);

  const finalize = useCallback(
    (auto: boolean) => {
      if (savedRef.current) return;
      savedRef.current = true;

      const picked = answersRef.current;
      let marathiScore = 0;
      let englishScore = 0;
      let mathsScore = 0;

      for (const q of questions) {
        if (picked[q.id] === q.correctIndex) {
          if (q.subject === 'marathi') marathiScore += 1;
          else if (q.subject === 'english') englishScore += 1;
          else mathsScore += 1;
        }
      }

      const totalScore = marathiScore + englishScore + mathsScore;
      const totalQ = questions.length;
      const percentage = Math.round((totalScore / Math.max(1, totalQ)) * 100);
      const passed = percentage >= MASTER_PASS_PERCENTAGE;
      const elapsed = Math.min(
        MASTER_TEST_DURATION_SECONDS,
        Math.max(1, Math.round((Date.now() - startRef.current) / 1000))
      );

      const attempt: MasterTestAttempt = {
        id: `master-${Date.now()}`,
        studentId: student.studentId,
        studentName: student.fullName,
        rollNo: student.rollNo,
        score: totalScore,
        totalQuestions: totalQ,
        percentage,
        passed,
        marathiScore,
        marathiTotal: MASTER_SUBJECT_TOTALS.marathi,
        englishScore,
        englishTotal: MASTER_SUBJECT_TOTALS.english,
        mathsScore,
        mathsTotal: MASTER_SUBJECT_TOTALS.maths,
        timeTakenSeconds: elapsed,
        tabSwitchCount: switchRef.current,
        dateIso: getTodayIso(),
        takenAt: new Date().toISOString(),
      };

      setResult(attempt);
      setWasAutoSubmitted(auto);
      setConfirmSubmit(false);
      setShowTabWarning(false);
      setShowBackBlocked(false);
      onSaveAttempt(attempt);
      if (passed) {
        morningChimePlayer.playGentleTapChime();
        safeExitFullscreen();
        onViewCertificate(attempt);
      }
    },
    [onSaveAttempt, onViewCertificate, questions, student]
  );

  // Request fullscreen safely + lock body scroll
  useEffect(() => {
    try {
      const el = document.documentElement;
      if (el.requestFullscreen && !document.fullscreenElement) {
        void el.requestFullscreen().catch(() => {});
      }
    } catch {
      // overlay lock remains active
    }
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
      safeExitFullscreen();
    };
  }, []);

  // 60-minute live countdown timer
  useEffect(() => {
    if (result) return;
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          finalize(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [finalize, result]);

  // Block going back
  useEffect(() => {
    if (result) return;
    const guard = () => {
      try {
        window.history.pushState({ masterLock: true }, '', window.location.href);
      } catch {
        // ignore
      }
    };
    guard();
    const onPop = () => {
      guard();
      setShowBackBlocked(true);
      window.setTimeout(() => setShowBackBlocked(false), 3500);
    };
    const onUnload = (e: BeforeUnloadEvent) => {
      e.preventDefault();
      e.returnValue = '';
    };
    window.addEventListener('popstate', onPop);
    window.addEventListener('beforeunload', onUnload);
    return () => {
      window.removeEventListener('popstate', onPop);
      window.removeEventListener('beforeunload', onUnload);
    };
  }, [result]);

  // Tab switch warning (visibilitychange + blur)
  useEffect(() => {
    if (result) return;
    const triggerAlert = () => {
      const now = Date.now();
      if (now - lastAlertRef.current < 1200) return;
      lastAlertRef.current = now;
      setTabSwitchCount((c) => c + 1);
      setShowTabWarning(true);
    };
    const onVis = () => {
      if (document.hidden) triggerAlert();
    };
    const onBlur = () => {
      if (document.visibilityState === 'hidden' || !document.hasFocus()) triggerAlert();
    };
    document.addEventListener('visibilitychange', onVis);
    window.addEventListener('blur', onBlur);
    return () => {
      document.removeEventListener('visibilitychange', onVis);
      window.removeEventListener('blur', onBlur);
    };
  }, [result]);

  const answeredCount = Object.keys(answers).length;
  const remainingCount = questions.length - answeredCount;
  const q = questions[currentIdx] ?? questions[0];
  const isUrgent = secondsLeft <= 120;

  // ================= RESULTS VIEW =================
  if (result) {
    return (
      <div
        className="fixed inset-0 z-[100] bg-gradient-to-b from-amber-50 via-white to-sky-50 overflow-y-auto p-4 sm:p-8"
        role="dialog"
        aria-modal="true"
      >
        <div className="max-w-2xl mx-auto bg-white rounded-3xl border-2 border-emerald-200 shadow-2xl p-6 sm:p-8 text-center space-y-6">
          <div className="w-20 h-20 rounded-3xl bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
            <Award className="w-11 h-11" />
          </div>

          <div>
            <p className="text-xs font-bold text-slate-500">
              {result.studentName} · ID: {result.rollNo}
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 mt-1">
              {result.passed
                ? 'Smart Morning Master Level Completed!'
                : 'Master Test Completed — Keep Practicing!'}
            </h2>
            {wasAutoSubmitted && (
              <p className="text-xs font-semibold text-amber-800 bg-amber-50 border border-amber-200 rounded-xl px-3 py-1 inline-block mt-2">
                Time reached 00:00 — auto-submitted.
              </p>
            )}
          </div>

          <div className="grid grid-cols-3 gap-3 tabular-nums">
            <div className="rounded-2xl bg-sky-50 border border-sky-200 p-3.5">
              <p className="text-xs font-semibold text-sky-700">Total Score</p>
              <p className="font-display text-2xl sm:text-3xl font-bold text-sky-950">
                {result.score}/{result.totalQuestions}
              </p>
            </div>
            <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-3.5">
              <p className="text-xs font-semibold text-emerald-700">Percentage</p>
              <p className="font-display text-2xl sm:text-3xl font-bold text-emerald-950">
                {result.percentage}%
              </p>
            </div>
            <div className="rounded-2xl bg-amber-50 border border-amber-200 p-3.5">
              <p className="text-xs font-semibold text-amber-700">Time Taken</p>
              <p className="font-mono text-xl sm:text-2xl font-bold text-amber-950">
                {formatClock(result.timeTakenSeconds)}
              </p>
            </div>
          </div>

          {/* Subject Breakdown */}
          <div className="grid grid-cols-3 gap-2.5 text-xs sm:text-sm tabular-nums">
            <div className="rounded-xl bg-orange-50 border border-orange-200 p-3">
              <p className="font-bold text-orange-800">मराठी</p>
              <p className="font-display text-lg font-bold text-slate-900">
                {result.marathiScore}/{result.marathiTotal}
              </p>
            </div>
            <div className="rounded-xl bg-sky-50 border border-sky-200 p-3">
              <p className="font-bold text-sky-800">English</p>
              <p className="font-display text-lg font-bold text-slate-900">
                {result.englishScore}/{result.englishTotal}
              </p>
            </div>
            <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-3">
              <p className="font-bold text-emerald-800">Maths</p>
              <p className="font-display text-lg font-bold text-slate-900">
                {result.mathsScore}/{result.mathsTotal}
              </p>
            </div>
          </div>

          {result.tabSwitchCount > 0 && (
            <p className="text-xs font-semibold text-rose-700">
              Tab switches recorded: {result.tabSwitchCount}
            </p>
          )}

          <p className="text-xs font-medium text-slate-600 bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 flex items-center justify-center gap-1.5">
            <Lock className="w-3.5 h-3.5 shrink-0" />
            <span>Saved permanently to your read-only History.</span>
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3">
            {result.passed && (
              <button
                type="button"
                onClick={() => {
                  safeExitFullscreen();
                  onViewCertificate(result);
                }}
                className="btn-3d btn-3d-orange px-7 py-3 rounded-2xl text-sm sm:text-base font-bold text-white inline-flex items-center gap-2 cursor-pointer"
              >
                <Award className="w-5 h-5" />
                <span>Certificate</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => {
                safeExitFullscreen();
                onExit();
              }}
              className="btn-3d btn-3d-blue px-6 py-3 rounded-2xl text-sm sm:text-base font-bold text-white cursor-pointer"
            >
              Dashboard
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ================= ACTIVE 100-QUESTION LOCKED EXAM =================
  return (
    <div
      className="fixed inset-0 z-[100] bg-slate-50 flex flex-col select-none"
      role="dialog"
      aria-modal="true"
      aria-label="Master Test Exam"
    >
      {/* Locked Exam Header */}
      <header className="shrink-0 bg-slate-900 text-white px-4 sm:px-6 py-3 shadow-md">
        <div className="max-w-4xl mx-auto flex items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="text-[11px] font-semibold text-amber-300 flex items-center gap-1.5">
              <Lock className="w-3.5 h-3.5 shrink-0" />
              <span>100-Question Final Master Test · Lock Mode</span>
            </p>
            <h2 className="font-display text-sm sm:text-lg font-bold truncate">
              {student.fullName} · ID: {student.rollNo}
            </h2>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setShowJumpGrid((v) => !v)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold cursor-pointer tabular-nums"
            >
              <Grid className="w-4 h-4" />
              <span>
                {answeredCount}/{questions.length}
              </span>
            </button>

            <div
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-mono text-base sm:text-xl font-bold tabular-nums ${
                isUrgent ? 'bg-rose-600 text-white' : 'bg-sky-600 text-white'
              }`}
            >
              <Clock className="w-4 h-4 shrink-0" />
              <span>{formatClock(secondsLeft)}</span>
            </div>
          </div>
        </div>
      </header>

      {showBackBlocked && (
        <div className="shrink-0 bg-amber-100 border-b border-amber-400 text-amber-950 px-4 py-2 text-center text-xs font-bold">
          Navigation is locked until you submit the Master Test.
        </div>
      )}

      {/* Optional Jump Grid 1–100 */}
      {showJumpGrid && (
        <div className="shrink-0 bg-white border-b-2 border-slate-200 max-h-52 overflow-y-auto px-4 py-3">
          <div className="max-w-4xl mx-auto grid grid-cols-10 sm:grid-cols-20 gap-1">
            {questions.map((item, idx) => {
              const isCurr = idx === currentIdx;
              const isAns = answers[item.id] !== undefined;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setCurrentIdx(idx);
                    setShowJumpGrid(false);
                  }}
                  className={`h-7 rounded text-[11px] font-bold tabular-nums cursor-pointer ${
                    isCurr
                      ? 'bg-slate-900 text-white'
                      : isAns
                        ? 'bg-emerald-500 text-white'
                        : 'bg-slate-100 text-slate-700 hover:bg-sky-100'
                  }`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Single Clean Question Card */}
      <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-6 sm:py-8">
        <div className="max-w-2xl mx-auto space-y-5">
          <div className="bg-white rounded-3xl border-2 border-slate-200 shadow-sm p-6 sm:p-8 space-y-5">
            <div className="flex items-center justify-between gap-2 text-xs font-bold">
              <span className="text-sky-700 tabular-nums">
                Question {localizeDigits(currentIdx + 1, lang)} /{' '}
                {localizeDigits(questions.length, lang)}
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 uppercase">
                {q.subject}
              </span>
            </div>

            <p className="font-display text-lg sm:text-2xl font-bold text-slate-900 leading-snug">
              {q.question}
            </p>

            <div className="space-y-2.5">
              {q.options.map((opt, optIdx) => {
                const picked = answers[q.id] === optIdx;
                return (
                  <button
                    key={optIdx}
                    type="button"
                    onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: optIdx }))}
                    className={`w-full min-h-[52px] px-4 py-3 rounded-2xl border-2 text-left text-sm sm:text-base font-semibold flex items-center gap-3 transition-colors cursor-pointer ${
                      picked
                        ? 'bg-sky-600 text-white border-sky-700 shadow-sm'
                        : 'bg-slate-50 text-slate-800 border-slate-200 hover:bg-sky-50 hover:border-sky-300'
                    }`}
                  >
                    <span
                      className={`w-8 h-8 rounded-xl flex items-center justify-center text-xs font-bold shrink-0 ${
                        picked
                          ? 'bg-white text-sky-700'
                          : 'bg-white border border-slate-300 text-slate-600'
                      }`}
                    >
                      {String.fromCharCode(65 + optIdx)}
                    </span>
                    <span>{opt}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Navigation Controls */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              disabled={currentIdx === 0}
              onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
              className="btn-3d btn-3d-white inline-flex items-center gap-1.5 px-5 py-3 rounded-2xl text-sm font-bold text-slate-700 disabled:opacity-40 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back</span>
            </button>

            {currentIdx < questions.length - 1 ? (
              <button
                type="button"
                onClick={() => setCurrentIdx((i) => Math.min(questions.length - 1, i + 1))}
                className="btn-3d btn-3d-blue inline-flex items-center gap-1.5 px-6 py-3 rounded-2xl text-sm sm:text-base font-bold text-white cursor-pointer"
              >
                <span>Next</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => (remainingCount > 0 ? setConfirmSubmit(true) : finalize(false))}
                className="btn-3d btn-3d-green px-7 py-3 rounded-2xl text-sm sm:text-base font-bold text-white cursor-pointer"
              >
                Submit
              </button>
            )}
          </div>

          <div className="text-center pt-2">
            <button
              type="button"
              onClick={() => (remainingCount > 0 ? setConfirmSubmit(true) : finalize(false))}
              className="text-xs font-display font-bold text-emerald-700 hover:text-emerald-900 underline cursor-pointer"
            >
              Finish Now ({answeredCount}/100)
            </button>
          </div>
        </div>
      </div>

      {/* Inline Submit Confirmation */}
      {confirmSubmit && (
        <div
          className="fixed inset-0 z-[110] bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-4"
          role="alertdialog"
          aria-modal="true"
        >
          <div className="bg-white rounded-3xl border-2 border-amber-300 shadow-2xl max-w-md w-full p-6 text-center space-y-4">
            <AlertTriangle className="w-10 h-10 text-amber-500 mx-auto" />
            <h3 className="font-display text-xl font-bold text-slate-900">
              Submit with {remainingCount} unanswered?
            </h3>
            <p className="text-sm text-slate-600">
              You have answered {answeredCount} out of {questions.length} questions.
            </p>
            <div className="flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => setConfirmSubmit(false)}
                className="btn-3d btn-3d-white px-5 py-2.5 rounded-xl text-sm font-bold text-slate-700 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => finalize(false)}
                className="btn-3d btn-3d-green px-5 py-2.5 rounded-xl text-sm font-bold text-white cursor-pointer"
              >
                Submit
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Tab Switch Alert */}
      {showTabWarning && (
        <div
          className="fixed inset-0 z-[120] bg-rose-950/85 backdrop-blur-sm flex items-center justify-center p-4"
          role="alertdialog"
          aria-modal="true"
        >
          <div className="bg-white rounded-3xl border-4 border-rose-500 shadow-2xl max-w-md w-full p-6 text-center space-y-4">
            <ShieldAlert className="w-12 h-12 text-rose-600 mx-auto" />
            <h3 className="font-display text-xl font-bold text-rose-900">
              Warning: Tab Switch Detected!
            </h3>
            <p className="text-sm text-slate-700">
              Please stay inside the Master Test until submitted. Tab switches recorded:{' '}
              <strong>{tabSwitchCount}</strong>.
            </p>
            <button
              type="button"
              onClick={() => setShowTabWarning(false)}
              className="btn-3d btn-3d-red w-full py-3 rounded-xl text-sm font-bold text-white cursor-pointer"
            >
              Resume
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
