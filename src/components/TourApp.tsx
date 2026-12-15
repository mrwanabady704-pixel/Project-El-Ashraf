import React, { useState, useEffect } from 'react';
import { LocationItem, Language } from '../types';
import { audioManager } from '../utils/audio';
import { 
  MapPin, Volume2, VolumeX, Music, Play, Pause, ChevronLeft, ChevronRight, 
  HelpCircle, CheckCircle, XCircle, RotateCcw, Award, Sparkles, User, Settings, ShieldAlert, Compass
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';

interface TourAppProps {
  locations: LocationItem[];
  lang: Language;
  onOpenCms: () => void;
  onToggleLang: () => void;
}

export const TourApp: React.FC<TourAppProps> = ({
  locations,
  lang,
  onOpenCms,
  onToggleLang
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isMusicActive, setIsMusicActive] = useState(false);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [showExplanation, setShowExplanation] = useState<Record<string, boolean>>({});
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);

  const currentLocation = locations[currentIndex] || locations[0];

  const handleNext = () => {
    if (currentIndex < locations.length - 1) {
      triggerTransition(currentIndex + 1);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      triggerTransition(currentIndex - 1);
    }
  };

  const triggerTransition = (newIdx: number) => {
    audioManager.playWhoosh();
    setIsTransitioning(true);
    audioManager.stopSpeech();
    setIsSpeaking(false);
    setTimeout(() => {
      setCurrentIndex(newIdx);
      setIsTransitioning(false);
    }, 450);
  };

  const toggleMusicPlayback = () => {
    const playing = audioManager.toggleMusic();
    setIsMusicActive(playing);
  };

  const speakCurrent = () => {
    const textToSpeak = lang === 'ar' 
      ? `${currentLocation.titleAr}. ${currentLocation.descriptionAr}`
      : `${currentLocation.titleEn}. ${currentLocation.descriptionEn}`;
    
    if (isSpeaking) {
      audioManager.stopSpeech();
      setIsSpeaking(false);
    } else {
      audioManager.speak(textToSpeak, lang);
      setIsSpeaking(true);
    }
  };

  const handleAnswerSelect = (quizId: string, optionIdx: number, correctIdx: number) => {
    setSelectedAnswers(prev => ({ ...prev, [quizId]: optionIdx }));
    setShowExplanation(prev => ({ ...prev, [quizId]: true }));
    if (optionIdx === correctIdx) {
      try {
        confetti({ particleCount: 40, spread: 50, origin: { y: 0.7 } });
      } catch {}
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white font-sans relative overflow-x-hidden pb-24">
      
      {/* Background Glows & Map Aesthetic */}
      <div className="absolute inset-0 -z-10 opacity-30 bg-[radial-gradient(#10b981_1px,transparent_1px)] [background-size:32px_32px]"></div>
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-emerald-950/20 blur-[120px] rounded-full -z-10 pointer-events-none"></div>

      {/* Top Header / Status Bar */}
      <header className="sticky top-0 z-40 backdrop-blur-xl bg-slate-900/60 border-b border-white/10 px-4 py-3 flex items-center justify-between flex-wrap gap-3">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-2xl p-1">
            <a
              href="/index.html"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-emerald-600 text-white shadow-md shadow-emerald-900/50"
            >
              <Compass className="w-4 h-4" />
              <span>{lang === 'ar' ? 'خريطة الجولة' : 'Map Explorer'}</span>
            </a>
            <a
              href="/quiz.html"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium text-white/70 hover:text-white transition"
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

        {/* Audio, Language & CMS Controls */}
        <div className="flex items-center gap-2">
          <button
            onClick={toggleMusicPlayback}
            className={`p-2 rounded-xl border transition flex items-center gap-1.5 text-xs ${
              isMusicActive ? 'bg-emerald-600/30 border-emerald-500/50 text-emerald-300' : 'bg-white/5 border-white/10 text-white/70 hover:bg-white/10'
            }`}
            title="Toggle City 5 Music"
          >
            <Music className="w-4 h-4" />
            <span className="hidden sm:inline">{isMusicActive ? 'Playing Music' : 'Music'}</span>
          </button>

          <button
            onClick={onToggleLang}
            className="px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-xs font-bold transition"
          >
            {lang === 'ar' ? 'English' : 'العربية'}
          </button>

          <button
            onClick={onOpenCms}
            className="p-2 rounded-xl bg-white/10 hover:bg-white/25 border border-white/20 text-white/90 transition"
            title="CMS Editor Modal"
          >
            <Settings className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-4xl mx-auto px-4 pt-6 space-y-6">
        
        {/* Live Map Mini Bar & Progress */}
        <div className="backdrop-blur-xl bg-slate-900/40 border border-white/10 rounded-2xl p-4 shadow-xl">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold text-emerald-400 flex items-center gap-1.5">
              <MapPin className="w-4 h-4" />
              {lang === 'ar' ? 'خريطة شارع الأشراف الحية (من مسجد السيدة نفيسة إلى سبيل أم عباس)' : 'El Ashraf Street Live Map (Start to Sabil Umm Abbas)'}
            </span>
            <span className="text-xs text-white/60">
              {Math.round(((currentIndex + 1) / locations.length) * 100)}%
            </span>
          </div>

          {/* Horizontal Scroller Map Nodes */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-thin">
            {locations.map((loc, idx) => (
              <button
                key={loc.id}
                onClick={() => triggerTransition(idx)}
                className={`flex-shrink-0 px-3 py-1.5 rounded-xl text-xs font-semibold transition flex items-center gap-1.5 ${
                  currentIndex === idx 
                    ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-900/50 scale-105 border border-emerald-400/50' 
                    : idx < currentIndex 
                      ? 'bg-emerald-950/40 border border-emerald-500/20 text-emerald-300/80' 
                      : 'bg-white/5 border border-white/10 text-white/60 hover:bg-white/10'
                }`}
              >
                <span>#{loc.order}</span>
                <span className="truncate max-w-[100px]">{lang === 'ar' ? loc.titleAr.replace(/^\d+\.\s*/, '') : loc.titleEn.replace(/^\d+\.\s*/, '')}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Motion Blur Transition Wrapper */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentLocation.id}
            initial={{ opacity: 0, filter: 'blur(12px)', y: 20 }}
            animate={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
            exit={{ opacity: 0, filter: 'blur(12px)', y: -20 }}
            transition={{ duration: 0.4 }}
            className={`space-y-6 ${isTransitioning ? 'pointer-events-none' : ''}`}
          >
            
            {/* Landmark Card (Liquid Glass) */}
            <div className="backdrop-blur-2xl bg-slate-900/60 border border-white/15 rounded-3xl overflow-hidden shadow-2xl relative">
              
              {/* Image banner */}
              <div className="relative h-64 sm:h-80 w-full overflow-hidden bg-black">
                <img 
                  src={currentLocation.imageUrl} 
                  alt={currentLocation.titleEn}
                  className="w-full h-full object-cover"
                  onError={(e)=>{(e.target as HTMLImageElement).src='/public/assets/aistudio/IMG-20261101-WA0019_b9ea31c7.jpg'}}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent"></div>
                
                {/* Floating Marwan Badge */}
                <div className="absolute top-4 left-4 bg-slate-900/80 backdrop-blur-md border border-white/25 rounded-2xl p-3 flex items-center gap-3 shadow-xl">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-500 to-teal-400 p-0.5">
                    <img 
                      src="/public/assets/aistudio/8_sin_t_tulo_20260818074431_fc01e848.png" 
                      alt="Marwan Guide" 
                      className="w-full h-full object-cover rounded-[10px]"
                    />
                  </div>
                  <div>
                    <h3 className="text-xs font-bold text-white">
                      {lang === 'ar' ? 'مروان المقنع يوضح:' : 'Marwan Explains:'}
                    </h3>
                    <p className="text-[10px] text-emerald-300">
                      {lang === 'ar' ? currentLocation.subtitleAr : currentLocation.subtitleEn}
                    </p>
                  </div>
                </div>

                {/* Voice Narration Button */}
                <button
                  onClick={speakCurrent}
                  className={`absolute top-4 right-4 backdrop-blur-md border rounded-2xl px-4 py-2.5 flex items-center gap-2 text-xs font-bold shadow-xl transition ${
                    isSpeaking ? 'bg-red-600/80 border-red-400 text-white animate-pulse' : 'bg-emerald-600/80 hover:bg-emerald-500 border-emerald-400 text-white'
                  }`}
                >
                  <Volume2 className="w-4 h-4" />
                  <span>{isSpeaking ? (lang === 'ar' ? 'إيقاف الصوت' : 'Stop Voice') : (lang === 'ar' ? 'استمع بالشرح الصوتي' : 'Bilingual Voice Guide')}</span>
                </button>
              </div>

              {/* Content body */}
              <div className="p-6 sm:p-8 space-y-4" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
                    {lang === 'ar' ? `المحطة رقم ${currentLocation.order}` : `Stop #${currentLocation.order}`}
                  </span>
                  <span className="text-xs text-white/50">
                    {lang === 'ar' ? 'شارع الأشراف - السيدة نفيسة' : 'El Ashraf Street - El Sayeda Nafisah'}
                  </span>
                </div>

                <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                  {lang === 'ar' ? currentLocation.titleAr : currentLocation.titleEn}
                </h2>

                <p className="text-slate-300 leading-relaxed text-sm sm:text-base">
                  {lang === 'ar' ? currentLocation.descriptionAr : currentLocation.descriptionEn}
                </p>
              </div>

            </div>

            {/* Quizzes Section (3 MCQ between locations) */}
            {currentLocation.quizzes && currentLocation.quizzes.length > 0 && (
              <div className="backdrop-blur-2xl bg-slate-900/60 border border-white/15 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
                <div className="flex items-center gap-3 border-b border-white/10 pb-4">
                  <Award className="w-6 h-6 text-emerald-400" />
                  <div>
                    <h3 className="text-lg font-bold text-white">
                      {lang === 'ar' ? 'اختبر معلوماتك: 3 أسئلة لهذا الموقع' : 'Knowledge Quiz: 3 MCQs for this Landmark'}
                    </h3>
                    <p className="text-xs text-white/60">
                      {lang === 'ar' ? 'أجب عن الأسئلة لتعرف تصحيح الأخطاء واختبار استيعابك للجولة' : 'Answer quizzes with instant correction and feedback'}
                    </p>
                  </div>
                </div>

                <div className="space-y-6">
                  {currentLocation.quizzes.map((q, qIdx) => {
                    const selectedOpt = selectedAnswers[q.id];
                    const hasAnswered = selectedOpt !== undefined;
                    const isCorrect = selectedOpt === q.correctIndex;

                    return (
                      <div key={q.id} className="bg-black/30 border border-white/10 rounded-2xl p-5 space-y-4">
                        <div className="flex items-start justify-between gap-3">
                          <span className="text-xs font-bold text-emerald-400 px-2.5 py-1 rounded-lg bg-emerald-950/50 border border-emerald-500/30">
                            {lang === 'ar' ? `السؤال ${qIdx + 1}` : `Question ${qIdx + 1}`}
                          </span>
                          <span className="text-xs text-white/70 font-medium">
                            {lang === 'ar' ? q.questionAr : q.questionEn}
                          </span>
                        </div>

                        {/* Options */}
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
                                onClick={() => handleAnswerSelect(q.id, optIdx, q.correctIndex)}
                                className={`p-3 rounded-xl border text-xs sm:text-sm font-medium transition text-left flex items-center justify-between ${btnStyle}`}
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

                        {/* Explanation */}
                        {hasAnswered && (
                          <motion.div 
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className={`p-4 rounded-xl border text-xs space-y-1 ${
                              isCorrect 
                                ? 'bg-emerald-950/40 border-emerald-500/40 text-emerald-200' 
                                : 'bg-amber-950/40 border-amber-500/40 text-amber-200'
                            }`}
                          >
                            <div className="font-bold flex items-center gap-2">
                              {isCorrect ? (
                                <>
                                  <CheckCircle className="w-4 h-4 text-emerald-400" />
                                  <span>{lang === 'ar' ? 'إجابة صحيحة بارك الله فيك!' : 'Correct Answer! Great job!'}</span>
                                </>
                              ) : (
                                <>
                                  <ShieldAlert className="w-4 h-4 text-amber-400" />
                                  <span>{lang === 'ar' ? 'إجابة خاطئة، التصحيح والشرح:' : 'Incorrect. Here is the correct explanation:'}</span>
                                </>
                              )}
                            </div>
                            <p className="text-white/80">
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

            {/* Bottom Navigation Buttons */}
            <div className="flex items-center justify-between pt-4 pb-12">
              <button
                onClick={handlePrev}
                disabled={currentIndex === 0}
                className={`flex items-center gap-2 px-6 py-3 rounded-2xl font-bold text-sm transition shadow-lg ${
                  currentIndex === 0 
                    ? 'bg-white/5 text-white/30 cursor-not-allowed border border-white/5' 
                    : 'bg-white/10 hover:bg-white/20 border border-white/20 text-white'
                }`}
              >
                <ChevronLeft className="w-5 h-5" />
                <span>{lang === 'ar' ? 'المحطة السابقة' : 'Previous Stop'}</span>
              </button>

              <button
                onClick={handleNext}
                disabled={currentIndex === locations.length - 1}
                className={`flex items-center gap-2 px-8 py-3.5 rounded-2xl font-bold text-sm transition shadow-xl ${
                  currentIndex === locations.length - 1 
                    ? 'bg-emerald-900/30 text-emerald-400/50 border border-emerald-500/20 cursor-not-allowed' 
                    : 'bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-500 hover:to-teal-400 text-white shadow-emerald-950/60'
                }`}
              >
                <span>{currentIndex === locations.length - 1 ? (lang === 'ar' ? 'نهاية الجولة' : 'End of Tour') : (lang === 'ar' ? 'المحطة التالية (قفزة سريعة)' : 'Next Stop (Fly Over)')}</span>
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

          </motion.div>
        </AnimatePresence>

      </main>

    </div>
  );
};
