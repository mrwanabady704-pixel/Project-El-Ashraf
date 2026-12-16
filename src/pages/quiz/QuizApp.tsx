import React from 'react';
import { Language, LocationItem } from '../../types';
import { CheckCircle, XCircle, ShieldAlert, RotateCcw } from 'lucide-react';

interface QuizAppProps {
  locations: LocationItem[];
  lang: Language;
  selectedAnswers: Record<string, number>;
  onSelectAnswer: (quizId: string, optionIdx: number, correctIdx: number) => void;
  onResetQuiz: () => void;
}

export const QuizApp: React.FC<QuizAppProps> = ({
  locations,
  lang,
  selectedAnswers,
  onSelectAnswer,
  onResetQuiz
}) => {
  const allQuizzes = locations.flatMap(loc =>
    loc.quizzes.map(q => ({ ...q, landmarkTitleEn: loc.titleEn, landmarkTitleAr: loc.titleAr }))
  );

  const answeredCount = Object.keys(selectedAnswers).length;
  const correctCount = Object.entries(selectedAnswers).filter(([qId, optIdx]) => {
    const q = allQuizzes.find(item => item.id === qId);
    return q && q.correctIndex === optIdx;
  }).length;

  return (
    <main className="px-3.5 py-5 flex-1 space-y-4 w-full" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
      <div className="backdrop-blur-2xl bg-slate-900/65 border border-white/15 rounded-3xl p-5 space-y-4 shadow-2xl">
        <div className="space-y-1.5">
          <div className="text-xs font-semibold text-emerald-400">
            {lang === 'ar' ? 'الاختبار التاريخي الشامل' : 'Comprehensive Heritage Quiz'}
          </div>
          <h1 className="text-xl font-extrabold text-white leading-snug [text-wrap:balance]">
            {lang === 'ar' ? 'اختبر معلوماتك في معالم شارع الأشراف' : 'El Ashraf Street Landmark Quiz'}
          </h1>
          <p className="text-xs text-slate-300">
            {lang === 'ar'
              ? '٣٠ سؤالاً موثقاً تغطي المواقع العشرة · تتزامن إجاباتك تلقائياً مع الجولة'
              : '30 verified questions covering all 10 landmarks · Answers sync with the Tour'}
          </p>
        </div>

        <div className="flex items-center justify-between bg-black/40 border border-white/10 rounded-2xl px-4 py-3">
          <div className="space-y-0.5">
            <div className="text-[11px] text-white/60">
              {lang === 'ar' ? 'النتيجة الحالية' : 'Score'}
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-lg font-bold text-emerald-400 tabular-nums">
                {correctCount} / {allQuizzes.length}
              </span>
              <span className="text-[11px] text-white/50 tabular-nums">
                ({lang === 'ar' ? `${answeredCount} مجاب` : `${answeredCount} answered`})
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={onResetQuiz}
            disabled={answeredCount === 0}
            className={`min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl transition ${
              answeredCount === 0
                ? 'bg-white/5 text-white/30 cursor-not-allowed'
                : 'bg-white/10 hover:bg-white/20 text-white/80'
            }`}
            title={lang === 'ar' ? 'إعادة الاختبار' : 'Reset Quiz'}
            aria-label={lang === 'ar' ? 'إعادة الاختبار' : 'Reset Quiz'}
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="space-y-4 pb-8">
        {allQuizzes.map((q, idx) => {
          const selectedOpt = selectedAnswers[q.id];
          const hasAnswered = selectedOpt !== undefined;
          const isCorrect = selectedOpt === q.correctIndex;

          return (
            <div key={q.id} className="backdrop-blur-xl bg-slate-900/55 border border-white/10 rounded-2xl p-4 space-y-3 shadow-xl">
              <div className="text-[11px] font-bold text-emerald-400 tabular-nums">
                {lang === 'ar' ? `السؤال ${idx + 1} · ${q.landmarkTitleAr}` : `Question ${idx + 1} · ${q.landmarkTitleEn}`}
              </div>

              <h3 className="text-xs font-bold text-white leading-relaxed">
                {lang === 'ar' ? q.questionAr : q.questionEn}
              </h3>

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
                <div className={`p-3 rounded-xl border text-xs space-y-1 ${
                  isCorrect
                    ? 'bg-emerald-950/40 border-emerald-500/40 text-emerald-200'
                    : 'bg-amber-950/40 border-amber-500/40 text-amber-200'
                }`}>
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
                </div>
              )}
            </div>
          );
        })}
      </div>
    </main>
  );
};
