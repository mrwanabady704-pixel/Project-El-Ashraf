/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { Language, LocationItem } from './types';
import { initialLocations } from './data/initialData';
import { TourApp } from './components/TourApp';
import { QuizApp } from './pages/quiz/QuizApp';
import { audioManager, NarrationState } from './utils/audio';
import { Compass, Award, Music, VolumeX } from 'lucide-react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import confetti from 'canvas-confetti';

export type AppView = 'tour' | 'quiz';

interface AppProps {
  initialView?: AppView;
}

function getLocationAudioUrl(location: LocationItem | undefined, lang: Language): string | undefined {
  return lang === 'ar' ? location?.audioUrl : location?.audioUrlEn;
}

function resolveInitialView(propView?: AppView): AppView {
  if (propView) return propView;
  if (typeof window === 'undefined') return 'tour';

  const hash = window.location.hash.toLowerCase();
  const params = new URLSearchParams(window.location.search);
  const path = window.location.pathname.toLowerCase();

  if (hash === '#quiz' || params.get('view') === 'quiz' || path.endsWith('/quiz.html')) {
    return 'quiz';
  }
  return 'tour';
}

const viewVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 36 : -36,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (direction: number) => ({
    x: direction > 0 ? -36 : 36,
    opacity: 0,
  }),
};

export default function App({ initialView }: AppProps) {
  const [activeView, setActiveView] = useState<AppView>(() => resolveInitialView(initialView));
  const [slideDirection, setSlideDirection] = useState<number>(1);
  const [lang, setLang] = useState<Language>('ar');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [isMusicMuted, setIsMusicMuted] = useState<boolean>(audioManager.isMusicMuted);
  const [narrationState, setNarrationState] = useState<NarrationState>(() =>
    audioManager.getNarrationState()
  );

  const activeLocation = initialLocations[currentIndex] || initialLocations[0];
  const activeAudioUrl = getLocationAudioUrl(activeLocation, lang);

  // Initialize persistent background music & subscribe to narration state once on mount
  useEffect(() => {
    audioManager.startMusic();
    return audioManager.subscribeNarration(setNarrationState);
  }, []);

  // Automatically sync landmark narration when active stop or language changes (persists across Tour <-> Quiz)
  useEffect(() => {
    audioManager.syncLandmarkNarration(activeAudioUrl, Boolean(activeAudioUrl));
  }, [activeAudioUrl]);

  // Support browser back/forward or hash changes smoothly
  useEffect(() => {
    const handleHashChange = () => {
      const target: AppView = window.location.hash.toLowerCase() === '#quiz' ? 'quiz' : 'tour';
      if (target !== activeView) {
        setSlideDirection(target === 'quiz' ? 1 : -1);
        setActiveView(target);
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, [activeView]);

  const switchView = (nextView: AppView) => {
    audioManager.ensurePlaying();
    if (nextView === activeView) return;

    setSlideDirection(nextView === 'quiz' ? 1 : -1);
    setActiveView(nextView);

    if (typeof window !== 'undefined') {
      const nextHash = nextView === 'quiz' ? '#quiz' : '#tour';
      try {
        window.history.replaceState(null, '', nextHash);
      } catch {}
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const toggleLanguage = () => {
    const nextLang: Language = lang === 'ar' ? 'en' : 'ar';
    const nextAudioUrl = getLocationAudioUrl(activeLocation, nextLang);
    audioManager.syncLandmarkNarration(nextAudioUrl, Boolean(nextAudioUrl));
    audioManager.ensurePlaying();
    setLang(nextLang);
  };

  const handleToggleMusic = () => {
    audioManager.ensurePlaying();
    const muted = audioManager.toggleMusicMute();
    setIsMusicMuted(muted);
  };

  const handleSelectStop = (index: number) => {
    const nextLoc = initialLocations[index] || initialLocations[0];
    const nextAudioUrl = getLocationAudioUrl(nextLoc, lang);
    audioManager.syncLandmarkNarration(nextAudioUrl, Boolean(nextAudioUrl));
    audioManager.ensurePlaying();
    setCurrentIndex(index);
  };

  const handleToggleNarration = () => {
    audioManager.toggleNarration();
    audioManager.ensurePlaying();
  };

  const handleReplayNarration = () => {
    audioManager.replayNarration();
    audioManager.ensurePlaying();
  };

  const handleSelectAnswer = (quizId: string, optionIdx: number, correctIdx: number) => {
    audioManager.ensurePlaying();
    setSelectedAnswers(prev => ({ ...prev, [quizId]: optionIdx }));
    if (optionIdx === correctIdx) {
      try {
        confetti({ particleCount: 35, spread: 45, origin: { y: 0.7 } });
      } catch {}
    }
  };

  const handleResetQuiz = () => {
    audioManager.ensurePlaying();
    setSelectedAnswers({});
  };

  // Respect RTL reading order for horizontal slide direction
  const effectiveDirection = lang === 'ar' ? -slideDirection : slideDirection;

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen w-full bg-slate-950 text-white font-sans selection:bg-emerald-600 selection:text-white flex justify-center">
        <div className="w-full max-w-[430px] min-h-screen bg-slate-950 sm:border-x sm:border-white/10 sm:shadow-2xl sm:shadow-black/80 relative flex flex-col overflow-x-clip">

          {/* Background Glows & Map Aesthetic */}
          <div className="absolute inset-0 -z-10 opacity-25 bg-[radial-gradient(#10b981_1px,transparent_1px)] [background-size:28px_28px] pointer-events-none"></div>
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[380px] h-[320px] bg-emerald-950/25 blur-[90px] rounded-full -z-10 pointer-events-none"></div>

          {/* Shared Persistent Smartphone Top Header */}
          <header className="sticky top-0 z-40 backdrop-blur-xl bg-slate-900/85 border-b border-white/10 px-3 py-1.5 flex items-center justify-between gap-2">
            <nav
              aria-label={lang === 'ar' ? 'التنقل الرئيسي' : 'Primary Navigation'}
              className="flex items-center gap-1 bg-white/5 border border-white/10 rounded-xl p-1 min-w-0"
            >
              <button
                type="button"
                onClick={() => switchView('tour')}
                aria-current={activeView === 'tour' ? 'page' : undefined}
                className={`flex items-center gap-1.5 px-3 min-h-[44px] rounded-lg text-xs font-bold transition-colors whitespace-nowrap shrink-0 ${
                  activeView === 'tour'
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'text-white/75 hover:text-white hover:bg-white/5 font-medium'
                }`}
              >
                <Compass className="w-3.5 h-3.5" />
                <span>{lang === 'ar' ? 'الجولة' : 'Tour'}</span>
              </button>
              <button
                type="button"
                onClick={() => switchView('quiz')}
                aria-current={activeView === 'quiz' ? 'page' : undefined}
                className={`flex items-center gap-1.5 px-3 min-h-[44px] rounded-lg text-xs font-bold transition-colors whitespace-nowrap shrink-0 ${
                  activeView === 'quiz'
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'text-white/75 hover:text-white hover:bg-white/5 font-medium'
                }`}
              >
                <Award className="w-3.5 h-3.5" />
                <span>{lang === 'ar' ? 'الاختبار' : 'Quiz'}</span>
              </button>
            </nav>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={handleToggleMusic}
                aria-label={isMusicMuted ? 'Unmute background music' : 'Mute background music'}
                className={`flex items-center gap-1.5 px-2.5 min-h-[44px] rounded-xl border text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  isMusicMuted
                    ? 'bg-white/5 border-white/10 text-white/55 hover:bg-white/10'
                    : 'bg-emerald-600/20 border-emerald-500/40 text-emerald-300 hover:bg-emerald-600/30'
                }`}
              >
                {isMusicMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Music className="w-3.5 h-3.5" />}
                <span>{lang === 'ar' ? (isMusicMuted ? 'صامت' : 'موسيقى') : (isMusicMuted ? 'Muted' : 'Music')}</span>
              </button>

              <button
                type="button"
                data-narration-control="true"
                onClick={toggleLanguage}
                aria-label={lang === 'ar' ? 'Switch language to English' : 'التبديل إلى اللغة العربية'}
                className="min-w-[44px] px-2.5 min-h-[44px] rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-xs font-bold transition-colors whitespace-nowrap shrink-0 flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
              >
                {lang === 'ar' ? 'EN' : 'AR'}
              </button>
            </div>
          </header>

          {/* Smooth Horizontal Slide & Fade View Switcher */}
          <div className="flex-1 flex flex-col">
            <AnimatePresence mode="wait" custom={effectiveDirection} initial={false}>
              {activeView === 'tour' ? (
                <motion.div
                  key="tour-view"
                  custom={effectiveDirection}
                  variants={viewVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                  className="flex-1 flex flex-col"
                >
                  <TourApp
                    locations={initialLocations}
                    lang={lang}
                    currentIndex={currentIndex}
                    onSelectIndex={handleSelectStop}
                    selectedAnswers={selectedAnswers}
                    onSelectAnswer={handleSelectAnswer}
                    narrationState={narrationState}
                    onToggleNarration={handleToggleNarration}
                    onReplayNarration={handleReplayNarration}
                  />
                </motion.div>
              ) : (
                <motion.div
                  key="quiz-view"
                  custom={effectiveDirection}
                  variants={viewVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                  className="flex-1 flex flex-col"
                >
                  <QuizApp
                    locations={initialLocations}
                    lang={lang}
                    selectedAnswers={selectedAnswers}
                    onSelectAnswer={handleSelectAnswer}
                    onResetQuiz={handleResetQuiz}
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>
      </div>
    </MotionConfig>
  );
}
