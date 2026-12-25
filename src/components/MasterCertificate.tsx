import { useState } from 'react';
import { ArrowLeft, Award, Printer } from 'lucide-react';
import { MasterTestAttempt } from '../types';
import { formatReadableDate } from '../utils/dateUtils';

const CERTIFICATE_BG_URL =
  '/assets/aistudio/Smart_Morning_Master_Level_Certificate_9aaa3100.png';

interface MasterCertificateProps {
  attempt: MasterTestAttempt;
  onBack: () => void;
}

export function MasterCertificate({ attempt, onBack }: MasterCertificateProps) {
  const [bgFailed, setBgFailed] = useState(false);

  const nameLen = attempt.studentName.trim().length;
  const nameSizeClass =
    nameLen > 28
      ? 'text-[13px] sm:text-xl md:text-2xl'
      : nameLen > 20
        ? 'text-[15px] sm:text-2xl md:text-[28px]'
        : 'text-base sm:text-3xl md:text-[34px]';

  return (
    <section className="max-w-4xl mx-auto space-y-5 print-only-full">
      {/* Screen-Only Action Bar */}
      <div className="no-print flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="btn-3d btn-3d-white inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-bold text-slate-700 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back</span>
        </button>

        <button
          type="button"
          onClick={() => window.print()}
          className="btn-3d btn-3d-orange inline-flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-bold text-white cursor-pointer"
        >
          <Printer className="w-4 h-4" />
          <span>Print / Save Certificate</span>
        </button>
      </div>

      {/* Custom Uploaded Certificate Image with Responsive Name Overlay */}
      <div className="certificate-sheet bg-white rounded-3xl shadow-2xl overflow-hidden border border-amber-300/70">
        {!bgFailed ? (
          <div className="relative w-full aspect-[1491/1055] select-none bg-[#fffaf0]">
            <img
              src={CERTIFICATE_BG_URL}
              alt="SMART MORNING Master Level Certificate"
              referrerPolicy="no-referrer"
              onError={() => setBgFailed(true)}
              className="w-full h-full object-contain block"
            />

            {/* Student Name Auto-Filled Inside the Designated Blank Ribbon Box */}
            <div
              className="absolute flex items-end justify-center text-center pointer-events-none px-1"
              style={{
                top: '44.2%',
                left: '28%',
                right: '24%',
                height: '5.5%',
              }}
              aria-label={`Student Name: ${attempt.studentName}`}
            >
              <span
                className={`font-display font-extrabold text-[#0b1f54] leading-none truncate max-w-full tracking-wide ${nameSizeClass}`}
                style={{
                  textShadow: '0 1px 0 rgba(255,255,255,0.85)',
                }}
              >
                {attempt.studentName}
              </span>
            </div>
          </div>
        ) : (
          /* Clean Fallback Certificate if Image Fails to Load */
          <div className="p-8 sm:p-14 text-center space-y-5 bg-[#fffdf6] border-8 border-double border-amber-500">
            <Award className="w-12 h-12 text-amber-600 mx-auto" />
            <h1 className="font-cert-display text-3xl sm:text-4xl font-extrabold text-slate-900">
              SMART MORNING — Certificate
            </h1>
            <p className="text-sm text-slate-600 italic">proudly presented to</p>
            <p className="font-display text-3xl sm:text-5xl font-extrabold text-[#0b1f54] border-b-2 border-amber-400 pb-2 max-w-lg mx-auto">
              {attempt.studentName}
            </p>
            <p className="text-base text-slate-700">
              for successfully completing the <strong>Master Level</strong> in Smart Morning App.
            </p>
            <p className="font-display text-sm font-bold text-amber-800">
              Created by Virat
            </p>
          </div>
        )}

        {/* Compact Verified Result Strip (Auto-Filled Score, Percentage & Date) */}
        <div className="bg-[#072159] text-white px-4 sm:px-8 py-3 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm tabular-nums border-t-2 border-amber-400">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-display font-bold">
            <span>
              Score: <strong className="text-amber-300">{attempt.score}/{attempt.totalQuestions}</strong>
            </span>
            <span aria-hidden="true" className="text-white/40">·</span>
            <span>
              Percentage: <strong className="text-emerald-300">{attempt.percentage}%</strong>
            </span>
            <span aria-hidden="true" className="text-white/40">·</span>
            <span>
              Roll / ID: <strong className="text-sky-200">{attempt.rollNo}</strong>
            </span>
          </div>
          <div className="font-display font-semibold text-amber-100">
            Date: {formatReadableDate(attempt.dateIso, 'en')}
          </div>
        </div>
      </div>
    </section>
  );
}
