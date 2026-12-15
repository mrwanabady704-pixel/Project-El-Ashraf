import React, { useState } from 'react';
import { Language, LocationItem } from '../../types';
import { initialLocations } from '../../data/initialData';
import { Award, CheckCircle, XCircle, ShieldAlert, RotateCcw, Compass, Settings, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';

export function QuizApp() {
  const [lang, setLang] = useState<Language>('ar');
  const [locations] = useState<LocationItem[]>(() => {
    try {
      const saved = localStorage.getItem('el_ashraf_locations');
      if (saved) return JSON.parse(saved);
    } catch {}
    return initialLocations;
  });

  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [showExplanation, setShowExplanation] = useState<Record<string, boolean>>({});

  const allQuizzes = locations.flatMap(loc => 
    loc.quizzes.map(q => ({ ...q, landmarkTitleEn: loc.titleEn, landmarkTitleAr: loc.titleAr }))
  );

  const answeredCount = Object.keys(selectedAnswers).length;
  const correctCount = Object.entries(selectedAnswers).filter(([qId, optIdx]) => {
    const q = allQuizzes.find(item => item.id === qId);
    return q && q.correctIndex === optIdx;
  }).length;

  const handleAnswer = (qId: string, optIdx: number, correctIdx: number) => {
    setSelectedAnswers(prev => ({ ...prev, [qId]: optIdx }));
    setShowExplanation(prev => ({ ...prev, [qId]: true }));
    if (optIdx === correctIdx) {
      try {
        confetti({ particleCount: 35, spread: 50, origin: { y: 0.7 } });
      } catch {}
    }
  };

  const resetQuiz = () => {
    setSelectedAnswers({});
    setShowExplanation({});
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white font-sans flex flex-col">
      
      {/* Navigation Header */}
      <nav className="bg-slate-900/80 backdrop-blur-xl border-b border-white/10 px-4 py-3 sticky top-0 z-50 flex items-center justify-between shadow-lg">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-2xl p-1">
            <a
              href="/index.html"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium text-white/70 hover:text-white transition"
            >
              <Compass className="w-4 h-4" />
              <span>{lang === 'ar' ? 'خريطة الجولة' : 'Map Explorer'}</span>
            </a>
            <a
              href="/quiz.html"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-emerald-600 text-white shadow-md shadow-emerald-900/50"
            >
              <Award className="w-4 h-4" />
              <span>{lang === 'ar' ? 'تحدي الكويز' : 'Quiz Hub'}</span>
            </a>
            <a
              href="/cms.html"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium text-white/70 hover:text-white transition"
            >
              <Settings className="w-4 h-4" />
              <span>{lang === 'ar' ? 'محرر البيانات' : 'CMS Editor'}</span>
            </a>
          </div>
        </div>

        <button
          onClick={() => setLang(prev => prev === 'ar' ? 'en' : 'ar')}
          className="px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-xs font-bold transition"
        >
          {lang === 'ar' ? 'English' : 'العربية'}
        </button>
      </nav>

      <main className="max-w-4xl mx-auto px-4 py-8 flex-1 space-y-6 w-full" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
        <div className="backdrop-blur-2xl bg-slate-900/60 border border-white/15 rounded-3xl p-6 sm:p-8 space-y-4 shadow-2xl">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold mb-2">
                <Award className="w-4 h-4" />
                {lang === 'ar' ? 'مركز تحدي الكويز الشامل' : 'Comprehensive Quiz Challenge Hub'}
              </div>
              <h1 className="text-3xl font-extrabold text-white">
                {lang === 'ar' ? 'اختبر معلوماتك في معالم شارع الأشراف' : 'El Ashraf Street Landmark Quiz Challenge'}
              </h1>
              <p className="text-sm text-slate-300 mt-1">
                {lang === 'ar' ? '30 سؤالاً تفاعلياً تغطي جميع معالم جولة شارع الأشراف' : '30 interactive MCQ questions covering all 10 historical landmarks'}
              </p>
            </div>

            <div className="flex items-center gap-4 bg-black/40 border border-white/10 rounded-2xl p-4">
              <div className="text-center">
                <div className="text-xs text-white/60">{lang === 'ar' ? 'النتيجة' : 'Score'}</div>
                <div className="text-xl font-bold text-emerald-400">{correctCount} / {allQuizzes.length}</div>
              </div>
              <button
                onClick={resetQuiz}
                className="p-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white/80 transition"
                title="Reset Quiz"
              >
                <RotateCcw className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Quizzes list */}
        <div className="space-y-6">
          {allQuizzes.map((q, idx) => {
            const selectedOpt = selectedAnswers[q.id];
            const hasAnswered = selectedOpt !== undefined;
            const isCorrect = selectedOpt === q.correctIndex;

            return (
              <div key={q.id} className="backdrop-blur-xl bg-slate-900/50 border border-white/10 rounded-2xl p-6 space-y-4 shadow-xl">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-emerald-400 px-3 py-1 rounded-lg bg-emerald-950/50 border border-emerald-500/30">
                    {lang === 'ar' ? `السؤال ${idx + 1} • ${q.landmarkTitleAr}` : `Question ${idx + 1} • ${q.landmarkTitleEn}`}
                  </span>
                  <span className="text-xs text-white/50">
                    {lang === 'ar' ? 'اختيار من متعدد' : 'Multiple Choice'}
                  </span>
                </div>

                <h3 className="text-base font-bold text-white">
                  {lang === 'ar' ? q.questionAr : q.questionEn}
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {(lang === 'ar' ? q.optionsAr : q.optionsEn).map((opt, optIdx) => {
                    let btnStyle = "bg-white/5 hover:bg-white/10 border-white/10 text-white/90";
                    if (hasAnswered) {
                      if (optIdx === q.correctIndex) {
                        btnStyle = "bg-emerald-600/40 border-emerald-500 text-emerald-200 font-bold";
                      } else if (selectedOpt === optIdx) {
                        btnStyle = "bg-red-600/40 border-red-500 text-red-200";
                      } else {
                        btnStyle = "bg-white/5 border-white/5 text-white/40 opacity-60";
                      }
                    }

                    return (
                      <button
                        key={optIdx}
                        disabled={hasAnswered}
                        onClick={() => handleAnswer(q.id, optIdx, q.correctIndex)}
                        className={`p-3.5 rounded-xl border text-sm font-medium transition text-right flex items-center justify-between ${
                          lang === 'ar' ? 'text-right' : 'text-left'
                        } ${btnStyle}`}
                      >
                        <span>{opt}</span>
                        {hasAnswered && optIdx === q.correctIndex && (
                          <CheckCircle className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                        )}
                        {hasAnswered && selectedOpt === optIdx && optIdx !== q.correctIndex && (
                          <XCircle className="w-4 h-4 text-red-400 flex-shrink-0" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {hasAnswered && (
                  <div className={`p-4 rounded-xl border text-xs space-y-1 ${
                    isCorrect 
                      ? 'bg-emerald-950/40 border-emerald-500/40 text-emerald-200' 
                      : 'bg-amber-950/40 border-amber-500/40 text-amber-200'
                  }`}>
                    <div className="font-bold flex items-center gap-2">
                      {isCorrect ? (
                        <>
                          <CheckCircle className="w-4 h-4 text-emerald-400" />
                          <span>{lang === 'ar' ? 'إجابة صحيحة بارك الله فيك!' : 'Correct Answer! Great job!'}</span>
                        </>
                      ) : (
                        <>
                          <ShieldAlert className="w-4 h-4 text-amber-400" />
                          <span>{lang === 'ar' ? 'إجابة خاطئة، الشرح والتصحيح:' : 'Incorrect. Here is the explanation:'}</span>
                        </>
                      )}
                    </div>
                    <p className="text-white/80">
                      {lang === 'ar' ? q.explanationAr : q.explanationEn}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </main>

    </div>
  );
}
