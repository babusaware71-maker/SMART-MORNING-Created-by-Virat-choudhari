import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  ClipboardCheck,
  Lock,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { Language, LevelDefinition, LevelTestAttempt, StudentProfile } from '../types';
import { Shape2DSvg, Shape3DSvg } from './MathShapeSvg';
import { getTodayIso, localizeDigits } from '../utils/dateUtils';
import { morningChimePlayer } from '../utils/audio';

interface LevelStudyFlowProps {
  level: LevelDefinition;
  student: StudentProfile;
  lang: Language;
  isAlreadyPassed: boolean;
  onRecordAttempt: (attempt: LevelTestAttempt) => void;
  onBackToLevels: () => void;
  onGoNextLevel: () => void;
}

const TABLES_1_TO_20 = Array.from({ length: 20 }, (_, i) => i + 1);
const MULTIPLIERS = Array.from({ length: 10 }, (_, i) => i + 1);

export function LevelStudyFlow({
  level,
  student,
  lang,
  isAlreadyPassed,
  onRecordAttempt,
  onBackToLevels,
  onGoNextLevel,
}: LevelStudyFlowProps) {
  const [phase, setPhase] = useState<'study' | 'test' | 'result'>('study');
  const [stepIdx, setStepIdx] = useState(0);
  const [selectedTable, setSelectedTable] = useState(2);

  // Level test state
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [result, setResult] = useState<LevelTestAttempt | null>(null);

  const totalSteps = level.steps.length;
  const currentStep = level.steps[stepIdx] ?? level.steps[0];
  const isLastStep = stepIdx >= totalSteps - 1;
  const allAnswered = level.testQuestions.every((q) => answers[q.id] !== undefined);

  const accentGradient =
    level.subject === 'marathi'
      ? 'from-orange-500 to-amber-500'
      : level.subject === 'english'
        ? 'from-sky-500 to-blue-600'
        : 'from-emerald-500 to-teal-600';

  const handleSubmitTest = () => {
    let correct = 0;
    for (const q of level.testQuestions) {
      if (answers[q.id] === q.correctIndex) correct += 1;
    }
    const total = level.testQuestions.length;
    const pct = Math.round((correct / Math.max(1, total)) * 100);
    const passed = pct >= 60;

    const attempt: LevelTestAttempt = {
      id: `lvl-${level.subject}-${level.levelNumber}-${Date.now()}`,
      studentId: student.studentId,
      studentName: student.fullName,
      subject: level.subject,
      levelNumber: level.levelNumber,
      score: correct,
      totalQuestions: total,
      percentage: pct,
      passed,
      dateIso: getTodayIso(),
      takenAt: new Date().toISOString(),
    };

    setResult(attempt);
    setPhase('result');
    onRecordAttempt(attempt);
    if (passed) morningChimePlayer.playGentleTapChime();
  };

  const handleRetry = () => {
    setAnswers({});
    setResult(null);
    setStepIdx(0);
    setPhase('study');
  };

  const backLabel = lang === 'mr' ? 'टप्पे' : lang === 'hi' ? 'स्तर' : 'Levels';
  const prevLabel = lang === 'mr' ? 'मागे' : lang === 'hi' ? 'पिछला' : 'Back';
  const nextLabel = lang === 'mr' ? 'पुढे' : lang === 'hi' ? 'अगला' : 'Next';
  const takeTestLabel =
    lang === 'mr' ? 'टेस्ट द्या' : lang === 'hi' ? 'टेस्ट दें' : 'Start Test';
  const submitLabel =
    lang === 'mr' ? 'सबमिट करा' : lang === 'hi' ? 'सबमिट करें' : 'Submit Test';

  return (
    <section className="max-w-2xl mx-auto space-y-5">
      {/* Compact Header */}
      <div className="bg-white rounded-3xl border-2 border-slate-200 shadow-sm px-4 sm:px-6 py-4 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBackToLevels}
          className="btn-3d btn-3d-white inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs sm:text-sm font-bold text-slate-700 cursor-pointer shrink-0"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{backLabel}</span>
        </button>

        <div className="text-right min-w-0">
          <p className="text-[11px] font-semibold text-slate-500 flex items-center justify-end gap-1">
            <Lock className="w-3 h-3 shrink-0" />
            <span>
              {phase === 'study'
                ? `${localizeDigits(stepIdx + 1, lang)} / ${localizeDigits(totalSteps, lang)}`
                : level.subject.toUpperCase()}
            </span>
          </p>
          <h2 className="font-display text-base sm:text-lg font-bold text-slate-900 truncate">
            {level.title}
          </h2>
        </div>
      </div>

      {/* ================= PHASE 1: ONE SUB-POINT AT A TIME ================= */}
      {phase === 'study' && (
        <div className="space-y-4">
          {/* Progress Dots / Bar */}
          <div className="flex items-center gap-1.5 px-1">
            {level.steps.map((s, idx) => (
              <div
                key={s.id}
                className={`h-2 flex-1 rounded-full transition-all ${
                  idx < stepIdx
                    ? 'bg-emerald-500'
                    : idx === stepIdx
                      ? `bg-gradient-to-r ${accentGradient}`
                      : 'bg-slate-200'
                }`}
              />
            ))}
          </div>

          {/* Single Clean Read-Only Concept Card */}
          <article className="animate-pop-in card-modern overflow-hidden">
            <div className={`bg-gradient-to-r ${accentGradient} text-white px-6 py-4`}>
              <p className="text-xs font-semibold text-white/90 tabular-nums">
                {lang === 'mr'
                  ? `मुद्दा ${localizeDigits(stepIdx + 1, lang)} / ${localizeDigits(totalSteps, lang)}`
                  : lang === 'hi'
                    ? `बिंदु ${localizeDigits(stepIdx + 1, lang)} / ${localizeDigits(totalSteps, lang)}`
                    : `Step ${stepIdx + 1} of ${totalSteps}`}
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-bold leading-snug mt-0.5">
                {currentStep.heading}
              </h3>
            </div>

            <div className="p-6 sm:p-7 space-y-5">
              {/* Inline SVG Shape Visual (Maths Levels 5 & 6) */}
              {currentStep.shape2d && (
                <div className="rounded-2xl bg-slate-50 border border-slate-200 py-5 flex items-center justify-center">
                  <div className="scale-125">
                    <Shape2DSvg shape={currentStep.shape2d} />
                  </div>
                </div>
              )}
              {currentStep.shape3d && (
                <div className="rounded-2xl bg-slate-50 border border-slate-200 py-5 flex items-center justify-center">
                  <div className="scale-125">
                    <Shape3DSvg shape={currentStep.shape3d} />
                  </div>
                </div>
              )}

              <p className="text-base sm:text-xl leading-relaxed text-slate-800 font-medium">
                {currentStep.body}
              </p>

              {/* Formula Box */}
              {currentStep.formula && (
                <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-200 px-4 py-3.5 text-center">
                  <p className="font-mono text-base sm:text-lg font-bold text-emerald-950 tabular-nums">
                    {currentStep.formula}
                  </p>
                </div>
              )}

              {/* Interactive Read-Only Tables 1–20 Viewer (Maths Level 3) */}
              {currentStep.showTables1To20 && (
                <div className="rounded-2xl bg-emerald-50/70 border-2 border-emerald-200 p-4 space-y-4">
                  <div className="grid grid-cols-5 sm:grid-cols-10 gap-1.5">
                    {TABLES_1_TO_20.map((num) => (
                      <button
                        key={num}
                        type="button"
                        onClick={() => setSelectedTable(num)}
                        className={`h-9 rounded-lg text-sm font-bold tabular-nums cursor-pointer transition-colors ${
                          selectedTable === num
                            ? 'bg-emerald-600 text-white shadow-sm'
                            : 'bg-white text-slate-700 border border-emerald-200 hover:bg-emerald-100'
                        }`}
                      >
                        {num}
                      </button>
                    ))}
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                    {MULTIPLIERS.map((m) => (
                      <div
                        key={m}
                        className="rounded-xl bg-white border border-emerald-200 px-2.5 py-2 text-center font-mono text-sm font-bold text-slate-900 tabular-nums"
                      >
                        {selectedTable} × {m} ={' '}
                        <span className="text-emerald-700">{selectedTable * m}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Examples */}
              {currentStep.examples && currentStep.examples.length > 0 && (
                <div className="rounded-2xl bg-amber-50 border border-amber-200 p-4 space-y-2">
                  <p className="text-xs font-bold text-amber-800">
                    {lang === 'mr' ? 'उदाहरणे' : lang === 'hi' ? 'उदाहरण' : 'Examples'}
                  </p>
                  {currentStep.examples.map((ex, i) => (
                    <p key={i} className="text-sm sm:text-base font-semibold text-slate-900">
                      • {ex}
                    </p>
                  ))}
                </div>
              )}

              {/* Helpful Tip */}
              {currentStep.tip && (
                <p className="text-xs sm:text-sm font-medium text-sky-900 bg-sky-50 border border-sky-200 rounded-xl px-4 py-2.5">
                  {currentStep.tip}
                </p>
              )}
            </div>
          </article>

          {/* Navigation Controls: Previous / Next / Take Level Test */}
          <div className="flex items-center justify-between gap-3 pt-1">
            <button
              type="button"
              onClick={() => setStepIdx((p) => Math.max(0, p - 1))}
              disabled={stepIdx === 0}
              className="btn-3d btn-3d-white inline-flex items-center gap-1.5 px-5 py-3 rounded-2xl text-sm font-bold text-slate-700 disabled:opacity-40 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{prevLabel}</span>
            </button>

            {!isLastStep ? (
              <button
                type="button"
                onClick={() => setStepIdx((p) => Math.min(totalSteps - 1, p + 1))}
                className="btn-3d btn-3d-blue inline-flex items-center gap-2 px-7 py-3 rounded-2xl text-sm sm:text-base font-bold text-white cursor-pointer"
              >
                <span>{nextLabel}</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setAnswers({});
                  setPhase('test');
                }}
                className="btn-3d btn-3d-orange inline-flex items-center gap-2 px-6 py-3 rounded-2xl text-sm sm:text-base font-bold text-white cursor-pointer"
              >
                <ClipboardCheck className="w-5 h-5" />
                <span>{takeTestLabel}</span>
              </button>
            )}
          </div>

          {isAlreadyPassed && (
            <p className="text-center text-xs font-semibold text-emerald-700">
              ✓ {lang === 'mr' ? 'हा टप्पा तुम्ही आधीच पूर्ण केला आहे.' : lang === 'hi' ? 'आप यह स्तर पहले ही उत्तीर्ण कर चुके हैं।' : 'You have already passed this level!'}
            </p>
          )}
        </div>
      )}

      {/* ================= PHASE 2: SHORT LEVEL TEST ================= */}
      {phase === 'test' && (
        <div className="space-y-4">
          <div className="bg-indigo-600 text-white rounded-2xl px-5 py-4 flex items-center justify-between gap-2 shadow-md">
            <div>
              <p className="text-xs font-semibold text-indigo-100">
                {lang === 'mr' ? 'पुढील टप्पा उघडण्यासाठी ६०% गुण आवश्यक' : lang === 'hi' ? 'अगला स्तर खोलने हेतु ६०% अंक आवश्यक' : 'Score 60% or higher to unlock the next level'}
              </p>
              <h3 className="font-display text-lg sm:text-xl font-bold">{level.title}</h3>
            </div>
            <span className="font-display text-lg font-bold tabular-nums shrink-0">
              {localizeDigits(Object.keys(answers).length, lang)}/
              {localizeDigits(level.testQuestions.length, lang)}
            </span>
          </div>

          {level.testQuestions.map((q, qIdx) => (
            <fieldset
              key={q.id}
              className="bg-white rounded-2xl border-2 border-slate-200 p-5 space-y-3 shadow-sm"
            >
              <p className="font-display text-base sm:text-lg font-bold text-slate-900">
                {localizeDigits(qIdx + 1, lang)}. {q.question}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {q.options.map((opt, optIdx) => {
                  const picked = answers[q.id] === optIdx;
                  return (
                    <button
                      key={optIdx}
                      type="button"
                      onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: optIdx }))}
                      className={`min-h-[46px] px-4 py-2 rounded-xl border-2 text-left text-sm font-semibold transition-colors cursor-pointer ${
                        picked
                          ? 'bg-sky-600 text-white border-sky-700'
                          : 'bg-slate-50 text-slate-800 border-slate-200 hover:bg-sky-50'
                      }`}
                    >
                      {String.fromCharCode(65 + optIdx)}. {opt}
                    </button>
                  );
                })}
              </div>
            </fieldset>
          ))}

          <div className="flex items-center justify-between gap-3 pt-2">
            <button
              type="button"
              onClick={() => setPhase('study')}
              className="btn-3d btn-3d-white px-5 py-3 rounded-2xl text-sm font-bold text-slate-700 cursor-pointer"
            >
              {prevLabel}
            </button>
            <button
              type="button"
              disabled={!allAnswered}
              onClick={handleSubmitTest}
              className="btn-3d btn-3d-green px-7 py-3 rounded-2xl text-sm sm:text-base font-bold text-white disabled:opacity-45 cursor-pointer"
            >
              {submitLabel}
            </button>
          </div>
        </div>
      )}

      {/* ================= PHASE 3: LEVEL RESULT ================= */}
      {phase === 'result' && result && (
        <div className="space-y-4">
          <div className="bg-white rounded-3xl border-2 border-slate-200 shadow-lg p-6 sm:p-8 text-center space-y-4">
            <div
              className={`w-16 h-16 rounded-2xl flex items-center justify-center mx-auto ${
                result.passed ? 'bg-emerald-100 text-emerald-600' : 'bg-amber-100 text-amber-600'
              }`}
            >
              {result.passed ? <Award className="w-9 h-9" /> : <RotateCcw className="w-8 h-8" />}
            </div>

            <h3 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
              {result.passed
                ? lang === 'mr'
                  ? 'अभिनंदन! टप्पा पूर्ण झाला!'
                  : lang === 'hi'
                    ? 'बधाई! स्तर पूर्ण हुआ!'
                    : 'Level Passed & Unlocked!'
                : lang === 'mr'
                  ? 'पुन्हा प्रयत्न करा!'
                  : lang === 'hi'
                    ? 'फिर से प्रयास करें!'
                    : 'Keep Practicing!'}
            </h3>

            <p className="font-display text-3xl font-bold tabular-nums text-sky-900">
              {localizeDigits(result.score, lang)} / {localizeDigits(result.totalQuestions, lang)} (
              {localizeDigits(result.percentage, lang)}%)
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              {result.passed ? (
                level.levelNumber < 10 ? (
                  <button
                    type="button"
                    onClick={onGoNextLevel}
                    className="btn-3d btn-3d-green inline-flex items-center gap-2 px-7 py-3 rounded-2xl text-sm sm:text-base font-bold text-white cursor-pointer"
                  >
                    <span>
                      {lang === 'mr'
                        ? `टप्पा ${localizeDigits(level.levelNumber + 1, lang)}`
                        : lang === 'hi'
                          ? `स्तर ${localizeDigits(level.levelNumber + 1, lang)}`
                          : `Level ${level.levelNumber + 1}`}
                    </span>
                    <ArrowRight className="w-5 h-5" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={onBackToLevels}
                    className="btn-3d btn-3d-green px-7 py-3 rounded-2xl text-sm sm:text-base font-bold text-white cursor-pointer"
                  >
                    {lang === 'mr' ? 'पूर्ण!' : lang === 'hi' ? 'पूर्ण!' : 'Done!'}
                  </button>
                )
              ) : (
                <button
                  type="button"
                  onClick={handleRetry}
                  className="btn-3d btn-3d-orange inline-flex items-center gap-2 px-7 py-3 rounded-2xl text-sm sm:text-base font-bold text-white cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>{lang === 'mr' ? 'पुन्हा द्या' : lang === 'hi' ? 'फिर प्रयास' : 'Retry Level'}</span>
                </button>
              )}

              <button
                type="button"
                onClick={onBackToLevels}
                className="btn-3d btn-3d-white px-5 py-3 rounded-2xl text-sm font-bold text-slate-700 cursor-pointer"
              >
                {backLabel}
              </button>
            </div>
          </div>

          {/* Read-Only Answer Review */}
          <div className="space-y-2.5">
            {level.testQuestions.map((q, idx) => {
              const ok = answers[q.id] === q.correctIndex;
              return (
                <div
                  key={q.id}
                  className={`rounded-2xl bg-white border-2 p-4 space-y-1.5 ${
                    ok ? 'border-emerald-200' : 'border-rose-200'
                  }`}
                >
                  <p className="font-semibold text-sm text-slate-900 flex items-start gap-2">
                    {ok ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    ) : (
                      <XCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                    )}
                    <span>
                      {localizeDigits(idx + 1, lang)}. {q.question}
                    </span>
                  </p>
                  <p className="text-xs font-semibold text-emerald-800 pl-6">
                    ✓ {q.options[q.correctIndex]} — {q.explanation}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
}
