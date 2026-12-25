import { FormEvent, useState } from 'react';
import {
  ArrowRight,
  Hash,
  KeyRound,
  Lock,
  ShieldCheck,
  UserCircle2,
} from 'lucide-react';
import { Language, StudentProfile } from '../types';
import { SchoolboySvg } from './SchoolboySvg';
import { buildStudentId } from '../utils/levelStorage';

interface StudentSignInScreenProps {
  lang: Language;
  existingProfiles: StudentProfile[];
  onChangeLang: (lang: Language) => void;
  onSignIn: (profile: StudentProfile) => void;
}

const SIGNIN_TEXT: Record<
  Language,
  {
    createdBy: string;
    heading: string;
    subheading: string;
    nameLabel: string;
    namePlaceholder: string;
    rollLabel: string;
    rollPlaceholder: string;
    pinLabel: string;
    pinPlaceholder: string;
    pinHint: string;
    submitBtn: string;
    errorName: string;
    errorRoll: string;
    errorPin: string;
    returningTitle: string;
    returningSub: string;
    enterPinTitle: string;
    unlockBtn: string;
    cancelBtn: string;
    privacyNote: string;
    rollShort: string;
  }
> = {
  mr: {
    createdBy: 'निर्मिती व संकल्पना: विराट',
    heading: 'विद्यार्थी साइन इन (Student Sign-In)',
    subheading: 'तुमचे नाव तुमच्या इतिहास नोंदी आणि प्रमाणपत्रावर दिसेल.',
    nameLabel: 'विद्यार्थ्याचे पूर्ण नाव',
    namePlaceholder: 'उदा. आरव देशमुख',
    rollLabel: 'रोल नंबर / ओळख क्रमांक',
    rollPlaceholder: 'उदा. 12 किंवा A-05',
    pinLabel: 'सोपा PIN (ऐच्छिक)',
    pinPlaceholder: 'उदा. 1234',
    pinHint: 'PIN दिल्यास इतर विद्यार्थी तुमची प्रगती उघडू शकणार नाहीत.',
    submitBtn: 'साइन इन',
    errorName: 'कृपया तुमचे पूर्ण नाव लिहा.',
    errorRoll: 'कृपया रोल नंबर किंवा ओळख क्रमांक लिहा.',
    errorPin: 'चुकीचा PIN! कृपया योग्य PIN टाका.',
    returningTitle: 'मागील विद्यार्थी (त्वरित प्रवेश)',
    returningSub: 'तुमच्या नावावर क्लिक करा:',
    enterPinTitle: 'PIN टाकून प्रवेश करा',
    unlockBtn: 'उघडा',
    cancelBtn: 'रद्द',
    privacyNote: 'प्रत्येक विद्यार्थ्याची प्रगती, टेस्ट गुण व प्रमाणपत्र स्वतंत्र जतन केले जाते.',
    rollShort: 'रोल',
  },
  hi: {
    createdBy: 'निर्माण एवं संकल्पना: विराट',
    heading: 'विद्यार्थी साइन इन (Student Sign-In)',
    subheading: 'आपका नाम आपके इतिहास रिकॉर्ड और प्रमाणपत्र पर दिखाई देगा।',
    nameLabel: 'विद्यार्थी का पूरा नाम',
    namePlaceholder: 'उदा. आरव देशमुख',
    rollLabel: 'रोल नंबर / पहचान संख्या',
    rollPlaceholder: 'उदा. 12 या A-05',
    pinLabel: 'सरल PIN (वैकल्पिक)',
    pinPlaceholder: 'उदा. 1234',
    pinHint: 'PIN सेट करने से आपकी प्रगति सुरक्षित रहती है।',
    submitBtn: 'साइन इन',
    errorName: 'कृपया अपना पूरा नाम लिखें।',
    errorRoll: 'कृपया रोल नंबर या पहचान संख्या लिखें।',
    errorPin: 'गलत PIN! कृपया सही PIN दर्ज करें।',
    returningTitle: 'पिछले विद्यार्थी (त्वरित प्रवेश)',
    returningSub: 'अपने नाम पर टैप करें:',
    enterPinTitle: 'PIN दर्ज करके प्रवेश करें',
    unlockBtn: 'खोलें',
    cancelBtn: 'रद्द',
    privacyNote: 'हर विद्यार्थी की प्रगति, अंक और प्रमाणपत्र अलग-अलग सहेजे जाते हैं।',
    rollShort: 'रोल',
  },
  en: {
    createdBy: 'Created by Virat',
    heading: 'Student Sign-In',
    subheading: 'Your full name will appear on your History and Master Certificate.',
    nameLabel: 'Full Name',
    namePlaceholder: 'e.g. Aarav Deshmukh',
    rollLabel: 'Roll No. / Unique ID',
    rollPlaceholder: 'e.g. 12 or A-05',
    pinLabel: 'Simple PIN (Optional)',
    pinPlaceholder: 'e.g. 1234',
    pinHint: 'Keeps your progress separate if sharing this device.',
    submitBtn: 'Sign In',
    errorName: 'Please enter your full name.',
    errorRoll: 'Please enter your Roll No. or ID.',
    errorPin: 'Incorrect PIN. Please enter the matching PIN.',
    returningTitle: 'Returning Students',
    returningSub: 'Tap your profile card to continue where you left off:',
    enterPinTitle: 'Enter PIN to continue',
    unlockBtn: 'Unlock',
    cancelBtn: 'Cancel',
    privacyNote: 'Each student’s progress, scores, and certificate are stored separately on this device.',
    rollShort: 'ID',
  },
};

export function StudentSignInScreen({
  lang,
  existingProfiles,
  onChangeLang,
  onSignIn,
}: StudentSignInScreenProps) {
  const ui = SIGNIN_TEXT[lang];

  const [fullName, setFullName] = useState('');
  const [rollNo, setRollNo] = useState('');
  const [pin, setPin] = useState('');
  const [formError, setFormError] = useState<string | null>(null);

  const [pinTarget, setPinTarget] = useState<StudentProfile | null>(null);
  const [challengePin, setChallengePin] = useState('');
  const [challengeError, setChallengeError] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanName = fullName.trim();
    const cleanRoll = rollNo.trim();
    const cleanPin = pin.trim();

    if (!cleanName) {
      setFormError(ui.errorName);
      return;
    }
    if (!cleanRoll) {
      setFormError(ui.errorRoll);
      return;
    }

    const studentId = buildStudentId(cleanName, cleanRoll);
    const existing = existingProfiles.find((p) => p.studentId === studentId);
    if (existing && existing.pin && existing.pin !== cleanPin) {
      setFormError(ui.errorPin);
      return;
    }

    const nowIso = new Date().toISOString();
    onSignIn({
      studentId,
      fullName: cleanName,
      rollNo: cleanRoll,
      pin: cleanPin || existing?.pin || undefined,
      createdAt: existing?.createdAt ?? nowIso,
      lastSignInAt: nowIso,
    });
  };

  const handleQuickSelect = (profile: StudentProfile) => {
    if (profile.pin) {
      setPinTarget(profile);
      setChallengePin('');
      setChallengeError(null);
    } else {
      onSignIn({ ...profile, lastSignInAt: new Date().toISOString() });
    }
  };

  const handleUnlock = (e: FormEvent) => {
    e.preventDefault();
    if (!pinTarget) return;
    if (challengePin.trim() !== pinTarget.pin) {
      setChallengeError(ui.errorPin);
      return;
    }
    const target = pinTarget;
    setPinTarget(null);
    setChallengePin('');
    onSignIn({ ...target, lastSignInAt: new Date().toISOString() });
  };

  return (
    <section
      aria-label={ui.heading}
      className="max-w-xl mx-auto py-4 sm:py-8 space-y-6"
    >
      {/* Brand Header */}
      <div className="flex flex-col items-center text-center gap-3">
        <SchoolboySvg size="sm" />
        <div className="space-y-1.5">
          <h1 className="rainbow-3d-title font-display text-4xl sm:text-5xl font-extrabold leading-[1.08] text-balance">
            SMART MORNING
          </h1>
          <p className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-amber-100/80 border border-amber-200/80 text-xs sm:text-sm font-display font-bold text-amber-800">
            ✨ {ui.createdBy}
          </p>
        </div>
      </div>

      {/* Sign-In Card */}
      <div className="card-modern p-6 sm:p-8 space-y-6">
        <div className="flex items-start justify-between gap-3 flex-wrap">
          <div>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900 flex items-center gap-2">
              <UserCircle2 className="w-6 h-6 text-sky-600 shrink-0" />
              <span>{ui.heading}</span>
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">{ui.subheading}</p>
          </div>

          <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-slate-100 border border-slate-200">
            {(['mr', 'hi', 'en'] as Language[]).map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => onChangeLang(code)}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold cursor-pointer transition-colors ${
                  lang === code ? 'bg-sky-600 text-white' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {code === 'mr' ? 'मराठी' : code === 'hi' ? 'हिंदी' : 'EN'}
              </button>
            ))}
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label htmlFor="sm-name" className="block text-sm font-bold text-slate-800">
              {ui.nameLabel} <span className="text-rose-600">*</span>
            </label>
            <input
              id="sm-name"
              type="text"
              required
              autoComplete="name"
              value={fullName}
              onChange={(e) => {
                setFullName(e.target.value);
                if (formError) setFormError(null);
              }}
              placeholder={ui.namePlaceholder}
              className="w-full h-12 px-4 rounded-2xl border-2 border-slate-200 bg-slate-50 text-base font-semibold text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-sky-500 focus:bg-white transition-colors"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label htmlFor="sm-roll" className="flex items-center gap-1.5 text-sm font-bold text-slate-800">
                <Hash className="w-4 h-4 text-sky-600 shrink-0" />
                <span>
                  {ui.rollLabel} <span className="text-rose-600">*</span>
                </span>
              </label>
              <input
                id="sm-roll"
                type="text"
                required
                value={rollNo}
                onChange={(e) => {
                  setRollNo(e.target.value);
                  if (formError) setFormError(null);
                }}
                placeholder={ui.rollPlaceholder}
                className="w-full h-12 px-4 rounded-2xl border-2 border-slate-200 bg-slate-50 text-base font-semibold text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-sky-500 focus:bg-white transition-colors"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="sm-pin" className="flex items-center gap-1.5 text-sm font-bold text-slate-800">
                <KeyRound className="w-4 h-4 text-slate-500 shrink-0" />
                <span>{ui.pinLabel}</span>
              </label>
              <input
                id="sm-pin"
                type="password"
                inputMode="numeric"
                maxLength={6}
                value={pin}
                onChange={(e) => {
                  setPin(e.target.value.replace(/\D/g, ''));
                  if (formError) setFormError(null);
                }}
                placeholder={ui.pinPlaceholder}
                className="w-full h-12 px-4 rounded-2xl border-2 border-slate-200 bg-slate-50 text-base font-semibold text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-sky-500 focus:bg-white transition-colors"
              />
            </div>
          </div>

          <p className="text-xs text-slate-500">{ui.pinHint}</p>

          {formError && (
            <p role="alert" className="rounded-xl bg-rose-50 border border-rose-200 px-4 py-2.5 text-sm font-semibold text-rose-800">
              {formError}
            </p>
          )}

          <button
            type="submit"
            className="btn-3d btn-3d-orange w-full h-14 rounded-2xl text-white font-display text-base sm:text-lg font-bold flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>{ui.submitBtn}</span>
            <ArrowRight className="w-5 h-5 shrink-0" />
          </button>

          <p className="text-xs text-slate-500 flex items-center justify-center gap-1.5 text-center">
            <Lock className="w-3.5 h-3.5 shrink-0" />
            <span>{ui.privacyNote}</span>
          </p>
        </form>
      </div>

      {/* Returning Student Cards */}
      {existingProfiles.length > 0 && (
        <div className="bg-white rounded-3xl border-2 border-slate-200 p-5 space-y-3">
          <div>
            <h3 className="font-display text-base sm:text-lg font-bold text-slate-900 flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0" />
              <span>{ui.returningTitle}</span>
            </h3>
            <p className="text-xs text-slate-600">{ui.returningSub}</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {existingProfiles
              .slice()
              .sort((a, b) => (b.lastSignInAt || '').localeCompare(a.lastSignInAt || ''))
              .map((prof) => (
                <button
                  key={prof.studentId}
                  type="button"
                  onClick={() => handleQuickSelect(prof)}
                  className="rounded-2xl border-2 border-slate-200 hover:border-sky-400 bg-slate-50 hover:bg-sky-50 px-4 py-3 text-left flex items-center justify-between gap-2 transition-colors cursor-pointer"
                >
                  <div className="min-w-0">
                    <p className="font-display text-sm sm:text-base font-bold text-slate-900 truncate flex items-center gap-1.5">
                      <span className="truncate">{prof.fullName}</span>
                      {prof.pin && <Lock className="w-3.5 h-3.5 text-slate-400 shrink-0" />}
                    </p>
                    <p className="text-xs text-slate-600">
                      {ui.rollShort}: {prof.rollNo}
                    </p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-400 shrink-0" />
                </button>
              ))}
          </div>
        </div>
      )}

      {/* PIN Unlock Modal */}
      {pinTarget && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <form
            onSubmit={handleUnlock}
            className="animate-pop-in bg-white rounded-3xl border-2 border-sky-200 shadow-2xl max-w-sm w-full p-6 space-y-4"
          >
            <div className="text-center space-y-1">
              <div className="w-12 h-12 rounded-2xl bg-sky-100 text-sky-700 flex items-center justify-center mx-auto">
                <KeyRound className="w-6 h-6" />
              </div>
              <h3 className="font-display text-xl font-bold text-slate-900">{ui.enterPinTitle}</h3>
              <p className="text-sm font-semibold text-slate-600">{pinTarget.fullName}</p>
            </div>
            <input
              type="password"
              inputMode="numeric"
              autoFocus
              maxLength={6}
              value={challengePin}
              onChange={(e) => {
                setChallengePin(e.target.value.replace(/\D/g, ''));
                if (challengeError) setChallengeError(null);
              }}
              placeholder="••••"
              className="w-full h-12 px-4 rounded-xl border-2 border-sky-200 bg-sky-50 text-center text-xl font-bold tracking-widest text-slate-900 focus:outline-none focus:border-sky-500"
            />
            {challengeError && (
              <p role="alert" className="text-xs font-semibold text-rose-700 text-center">
                {challengeError}
              </p>
            )}
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => setPinTarget(null)}
                className="btn-3d btn-3d-white py-2.5 rounded-xl text-sm font-bold text-slate-700 cursor-pointer"
              >
                {ui.cancelBtn}
              </button>
              <button
                type="submit"
                className="btn-3d btn-3d-blue py-2.5 rounded-xl text-sm font-bold text-white cursor-pointer"
              >
                {ui.unlockBtn}
              </button>
            </div>
          </form>
        </div>
      )}
    </section>
  );
}
