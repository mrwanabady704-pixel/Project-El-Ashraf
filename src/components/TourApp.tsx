import React from 'react';
import { LocationItem, Language } from '../types';
import { ASSETS } from '../data/assetManifest';
import { NarrationState } from '../utils/audio';
import {
  MapPin, ChevronLeft, ChevronRight,
  CheckCircle, XCircle, Award, ShieldAlert,
  Play, Pause, RotateCcw, Headphones
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface TourAppProps {
  locations: LocationItem[];
  lang: Language;
  currentIndex: number;
  onSelectIndex: (index: number) => void;
  selectedAnswers: Record<string, number>;
  onSelectAnswer: (quizId: string, optionIdx: number, correctIdx: number) => void;
  narrationState: NarrationState;
  onToggleNarration: () => void;
  onReplayNarration: () => void;
}

function formatAudioTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds <= 0) return '0:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

export const TourApp: React.FC<TourAppProps> = ({
  locations,
  lang,
  currentIndex,
  onSelectIndex,
  selectedAnswers,
  onSelectAnswer,
  narrationState,
  onToggleNarration,
  onReplayNarration,
}) => {
  const currentLocation = locations[currentIndex] || locations[0];

  const handleNext = () => {
    if (currentIndex < locations.length - 1) {
      onSelectIndex(currentIndex + 1);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      onSelectIndex(currentIndex - 1);
    }
  };

  const eraText = lang === 'ar' ? currentLocation.eraAr : currentLocation.eraEn;
  const patronText = lang === 'ar' ? currentLocation.patronAr : currentLocation.patronEn;
  const archText = lang === 'ar' ? currentLocation.architectureAr : currentLocation.architectureEn;
  const sourceText = lang === 'ar' ? currentLocation.sourceNoteAr : currentLocation.sourceNoteEn;
  const activeAudioUrl = lang === 'ar' ? currentLocation.audioUrl : currentLocation.audioUrlEn;
  const progressPct =
    narrationState.duration > 0
      ? Math.min(100, (narrationState.currentTime / narrationState.duration) * 100)
      : 0;

  return (
    <main className="px-3.5 pt-4 pb-10 space-y-4">

      {/* Live Map Progress & Horizontal Stop Selector */}
      <div className="backdrop-blur-xl bg-slate-900/50 border border-white/10 rounded-2xl p-3.5 shadow-lg space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-bold text-emerald-400 flex items-center gap-1.5 truncate">
            <MapPin className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">
              {lang === 'ar' ? 'مسار شارع الأشراف' : 'El Ashraf Street Route'}
            </span>
          </span>
          <span className="text-xs text-white/60 tabular-nums shrink-0">
            {currentIndex + 1}/{locations.length}
          </span>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-thin">
          {locations.map((loc, idx) => (
            <button
              key={loc.id}
              type="button"
              data-narration-control="true"
              onClick={() => onSelectIndex(idx)}
              className={`flex-shrink-0 px-3 min-h-[44px] rounded-xl text-xs font-semibold transition flex items-center gap-1.5 whitespace-nowrap ${
                currentIndex === idx
                  ? 'bg-emerald-600 text-white shadow-md shadow-emerald-950/60 border border-emerald-400/50'
                  : idx < currentIndex
                    ? 'bg-emerald-950/40 border border-emerald-500/20 text-emerald-300/80'
                    : 'bg-white/5 border border-white/10 text-white/60 hover:bg-white/10'
              }`}
            >
              <span className="tabular-nums">#{loc.order}</span>
              <span className="truncate max-w-[105px]">
                {lang === 'ar' ? loc.titleAr.replace(/^\d+\.\s*/, '') : loc.titleEn.replace(/^\d+\.\s*/, '')}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Smooth Landmark Transition Wrapper */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentLocation.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-4"
        >

          {/* Landmark Card */}
          <div className="backdrop-blur-2xl bg-slate-900/65 border border-white/15 rounded-3xl overflow-hidden shadow-2xl relative">

            {/* Photo Banner proportioned for Smartphone */}
            <div className="relative h-64 w-full overflow-hidden bg-black">
              <img
                src={currentLocation.imageUrl}
                alt={lang === 'ar' ? currentLocation.titleAr : currentLocation.titleEn}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
                onError={(e) => { (e.target as HTMLImageElement).src = ASSETS.images.loc1; }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/25 to-transparent"></div>

              {/* Marwan Guide Badge */}
              <div className="absolute top-3 left-3 right-3 bg-slate-900/80 backdrop-blur-md border border-white/15 rounded-2xl p-2.5 flex items-center gap-2.5 shadow-xl">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-emerald-500 to-teal-400 p-0.5 shrink-0">
                  <img
                    src={ASSETS.images.marwanAvatar}
                    alt="Marwan Tour Guide"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover rounded-[10px]"
                  />
                </div>
                <div className="min-w-0">
                  <h3 className="text-xs font-bold text-white truncate">
                    {lang === 'ar' ? 'مرشدك: مروان' : 'Guide: Marwan'}
                  </h3>
                  <p className="text-[11px] text-emerald-300 truncate">
                    {lang === 'ar' ? currentLocation.subtitleAr : currentLocation.subtitleEn}
                  </p>
                </div>
              </div>
            </div>

            {/* Landmark Details */}
            <div className="p-5 space-y-4" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
              <div className="flex items-center gap-2 text-xs text-slate-300">
                <span className="font-semibold text-emerald-400 tabular-nums">
                  {lang === 'ar' ? `المحطة ${currentLocation.order} من ${locations.length}` : `Stop ${currentLocation.order} of ${locations.length}`}
                </span>
                <span aria-hidden="true">·</span>
                <span className="text-white/60">
                  {lang === 'ar' ? 'شارع الأشراف · الخليفة' : 'El Ashraf St · Al-Khalifa'}
                </span>
              </div>

              <h2 className="text-xl font-extrabold text-white tracking-tight leading-snug [text-wrap:balance]">
                {lang === 'ar' ? currentLocation.titleAr : currentLocation.titleEn}
              </h2>

              {/* Bilingual Landmark Voice Narration Strip */}
              {activeAudioUrl && (
                <div className="bg-black/30 border border-white/10 rounded-2xl p-3 space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <Headphones className="w-4 h-4 text-emerald-400 shrink-0" />
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-white truncate">
                          {lang === 'ar'
                            ? narrationState.isPlaying
                              ? 'التسجيل الصوتي للمعلم قيد التشغيل'
                              : narrationState.needsTapToPlay
                                ? 'اضغط للاستماع إلى شرح المعلم'
                                : 'التسجيل الصوتي للمعلم متوقف'
                            : narrationState.isPlaying
                              ? 'Landmark narration playing'
                              : narrationState.needsTapToPlay
                                ? 'Tap to listen to landmark guide'
                                : 'Landmark narration paused'}
                        </p>
                        <p
                          dir="ltr"
                          className={`text-[11px] text-white/55 tabular-nums ${
                            lang === 'ar' ? 'text-right' : 'text-left'
                          }`}
                        >
                          {formatAudioTime(narrationState.currentTime)} / {formatAudioTime(narrationState.duration)}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        data-narration-control="true"
                        onClick={onReplayNarration}
                        aria-label={lang === 'ar' ? 'إعادة تشغيل التسجيل' : 'Replay narration'}
                        className="min-w-[44px] min-h-[44px] rounded-xl bg-white/5 hover:bg-white/15 border border-white/10 text-white/80 flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
                      >
                        <RotateCcw className="w-4 h-4" />
                      </button>

                      <button
                        type="button"
                        data-narration-control="true"
                        onClick={onToggleNarration}
                        aria-label={
                          lang === 'ar'
                            ? narrationState.isPlaying
                              ? 'إيقاف التسجيل مؤقتاً'
                              : 'تشغيل التسجيل'
                            : narrationState.isPlaying
                              ? 'Pause narration'
                              : 'Play narration'
                        }
                        className="min-h-[44px] px-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300"
                      >
                        {narrationState.isPlaying ? (
                          <>
                            <Pause className="w-4 h-4" />
                            <span>{lang === 'ar' ? 'إيقاف' : 'Pause'}</span>
                          </>
                        ) : (
                          <>
                            <Play className="w-4 h-4" />
                            <span>{lang === 'ar' ? 'استمع' : 'Listen'}</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  <div
                    role="progressbar"
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-valuenow={Math.round(progressPct)}
                    aria-label={lang === 'ar' ? 'تقدم التسجيل الصوتي' : 'Narration progress'}
                    className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden"
                  >
                    <svg viewBox="0 0 100 4" preserveAspectRatio="none" className="w-full h-full block">
                      <rect
                        x={lang === 'ar' ? 100 - progressPct : 0}
                        y="0"
                        width={progressPct}
                        height="4"
                        className="fill-emerald-400 transition-all duration-200"
                      />
                    </svg>
                  </div>
                </div>
              )}

              {/* Single-Column Verified Historical Facts */}
              {(eraText || patronText || archText) && (
                <dl className="space-y-3 border-y border-white/10 py-3.5 text-xs">
                  {eraText && (
                    <div className="space-y-0.5">
                      <dt className="text-[11px] font-semibold text-emerald-400">
                        {lang === 'ar' ? 'العصر والتاريخ الموثق' : 'Verified Era & Date'}
                      </dt>
                      <dd className="text-slate-200 leading-relaxed">{eraText}</dd>
                    </div>
                  )}
                  {patronText && (
                    <div className="space-y-0.5">
                      <dt className="text-[11px] font-semibold text-emerald-400">
                        {lang === 'ar' ? 'المنشئ والتأسيس' : 'Patron & Lineage'}
                      </dt>
                      <dd className="text-slate-200 leading-relaxed">{patronText}</dd>
                    </div>
                  )}
                  {archText && (
                    <div className="space-y-0.5">
                      <dt className="text-[11px] font-semibold text-emerald-400">
                        {lang === 'ar' ? 'السمات المعمارية' : 'Architectural Highlights'}
                      </dt>
                      <dd className="text-slate-200 leading-relaxed">{archText}</dd>
                    </div>
                  )}
                </dl>
              )}

              <p className="text-slate-300 leading-relaxed text-sm">
                {lang === 'ar' ? currentLocation.descriptionAr : currentLocation.descriptionEn}
              </p>

              {sourceText && (
                <p className="text-[11px] text-slate-400 leading-relaxed">
                  {sourceText}
                </p>
              )}
            </div>

          </div>

          {/* Quizzes Section */}
          {currentLocation.quizzes && currentLocation.quizzes.length > 0 && (
            <div className="backdrop-blur-2xl bg-slate-900/65 border border-white/15 rounded-3xl p-5 space-y-4 shadow-2xl" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
              <div className="flex items-center gap-2.5 border-b border-white/10 pb-3">
                <Award className="w-5 h-5 text-emerald-400 shrink-0" />
                <div>
                  <h3 className="text-sm font-bold text-white">
                    {lang === 'ar' ? 'اختبر معلوماتك (3 أسئلة موثقة)' : 'Knowledge Check (3 Questions)'}
                  </h3>
                  <p className="text-[11px] text-white/60">
                    {lang === 'ar' ? 'اختر الإجابة لعرض الشرح التاريخي' : 'Tap an answer for the verified explanation'}
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                {currentLocation.quizzes.map((q, qIdx) => {
                  const selectedOpt = selectedAnswers[q.id];
                  const hasAnswered = selectedOpt !== undefined;
                  const isCorrect = selectedOpt === q.correctIndex;

                  return (
                    <div key={q.id} className="bg-black/30 border border-white/10 rounded-2xl p-4 space-y-3">
                      <div className="space-y-1">
                        <span className="text-[11px] font-bold text-emerald-400 tabular-nums">
                          {lang === 'ar' ? `السؤال ${qIdx + 1}` : `Question ${qIdx + 1}`}
                        </span>
                        <p className="text-xs font-semibold text-white/95 leading-relaxed">
                          {lang === 'ar' ? q.questionAr : q.questionEn}
                        </p>
                      </div>

                      <div className="grid grid-cols-1 gap-2">
                        {(lang === 'ar' ? q.optionsAr : q.optionsEn).map((opt, optIdx) => {
                          let btnStyle = 'bg-white/5 hover:bg-white/10 border-white/10 text-white/90';
                          if (hasAnswered) {
                            if (optIdx === q.correctIndex) {
                              btnStyle = 'bg-emerald-600/40 border-emerald-500 text-emerald-200 font-bold';
                            } else if (selectedOpt === optIdx) {
                              btnStyle = 'bg-red-600/40 border-red-500 text-red-200';
                            } else {
                              btnStyle = 'bg-white/5 border-white/5 text-white/40 opacity-60';
                            }
                          }

                          return (
                            <button
                              key={optIdx}
                              type="button"
                              disabled={hasAnswered}
                              onClick={() => onSelectAnswer(q.id, optIdx, q.correctIndex)}
                              className={`p-3 min-h-[44px] rounded-xl border text-xs font-medium transition flex items-center justify-between gap-2 ${
                                lang === 'ar' ? 'text-right' : 'text-left'
                              } ${btnStyle}`}
                            >
                              <span>{opt}</span>
                              {hasAnswered && optIdx === q.correctIndex && (
                                <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                              )}
                              {hasAnswered && selectedOpt === optIdx && optIdx !== q.correctIndex && (
                                <XCircle className="w-4 h-4 text-red-400 shrink-0" />
                              )}
                            </button>
                          );
                        })}
                      </div>

                      {hasAnswered && (
                        <motion.div
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          className={`p-3 rounded-xl border text-xs space-y-1 ${
                            isCorrect
                              ? 'bg-emerald-950/40 border-emerald-500/40 text-emerald-200'
                              : 'bg-amber-950/40 border-amber-500/40 text-amber-200'
                          }`}
                        >
                          <div className="font-bold flex items-center gap-1.5">
                            {isCorrect ? (
                              <>
                                <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
                                <span>{lang === 'ar' ? 'إجابة صحيحة!' : 'Correct!'}</span>
                              </>
                            ) : (
                              <>
                                <ShieldAlert className="w-3.5 h-3.5 text-amber-400" />
                                <span>{lang === 'ar' ? 'التوضيح الموثق:' : 'Historical note:'}</span>
                              </>
                            )}
                          </div>
                          <p className="text-white/80 leading-relaxed">
                            {lang === 'ar' ? q.explanationAr : q.explanationEn}
                          </p>
                        </motion.div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Thumb-Zone Navigation Buttons */}
          <div className="flex items-center justify-between pt-2 pb-6 gap-2.5">
            <button
              type="button"
              data-narration-control="true"
              onClick={handlePrev}
              disabled={currentIndex === 0}
              className={`flex-1 flex items-center justify-center gap-1.5 px-4 min-h-[48px] rounded-2xl font-bold text-xs transition shadow-lg whitespace-nowrap ${
                currentIndex === 0
                  ? 'bg-white/5 text-white/30 cursor-not-allowed border border-white/5'
                  : 'bg-white/10 hover:bg-white/20 border border-white/20 text-white'
              }`}
            >
              <ChevronLeft className="w-4 h-4" />
              <span>{lang === 'ar' ? 'السابقة' : 'Previous'}</span>
            </button>

            <button
              type="button"
              data-narration-control="true"
              onClick={handleNext}
              disabled={currentIndex === locations.length - 1}
              className={`flex-1 flex items-center justify-center gap-1.5 px-4 min-h-[48px] rounded-2xl font-bold text-xs transition shadow-xl whitespace-nowrap ${
                currentIndex === locations.length - 1
                  ? 'bg-emerald-900/30 text-emerald-400/50 border border-emerald-500/20 cursor-not-allowed'
                  : 'bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-500 hover:to-teal-400 text-white shadow-emerald-950/60'
              }`}
            >
              <span>
                {currentIndex === locations.length - 1
                  ? (lang === 'ar' ? 'نهاية الجولة' : 'End of Tour')
                  : (lang === 'ar' ? 'المحطة التالية' : 'Next Stop')}
              </span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

        </motion.div>
      </AnimatePresence>

    </main>
  );
};
