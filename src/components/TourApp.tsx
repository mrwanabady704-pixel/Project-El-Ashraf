import React, { useEffect, useState } from 'react';
import { LocationItem, Language } from '../types';
import { audioManager } from '../utils/audio';
import { ASSETS } from '../data/assetManifest';
import {
  MapPin, ChevronLeft, ChevronRight,
  CheckCircle, XCircle, Award, Settings, ShieldAlert, Compass,
  Music, Volume2, VolumeX, Play, Square, SlidersHorizontal
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';

interface TourAppProps {
  locations: LocationItem[];
  lang: Language;
  onOpenCms: () => void;
  onToggleLang: () => void;
}

function buildVoiceScript(loc: LocationItem, lang: Language): string {
  if (lang === 'ar') {
    if (loc.voiceScriptAr && loc.voiceScriptAr.trim()) {
      return loc.voiceScriptAr.trim();
    }
    const cleanTitle = loc.titleAr.replace(/^\d+\.\s*/, '');
    return `${cleanTitle}. ${loc.descriptionAr}`;
  }

  if (loc.voiceScriptEn && loc.voiceScriptEn.trim()) {
    return loc.voiceScriptEn.trim();
  }
  const cleanTitle = loc.titleEn.replace(/^\d+\.\s*/, '');
  return `${cleanTitle}. ${loc.descriptionEn}`;
}

export const TourApp: React.FC<TourAppProps> = ({
  locations,
  lang,
  onOpenCms,
  onToggleLang
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [showExplanation, setShowExplanation] = useState<Record<string, boolean>>({});
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [isMusicMuted, setIsMusicMuted] = useState<boolean>(audioManager.isMusicMuted);
  const [isVoiceMuted, setIsVoiceMuted] = useState<boolean>(audioManager.isVoiceMuted);
  const [isSpeaking, setIsSpeaking] = useState<boolean>(audioManager.isSpeaking);
  const [showVoiceSettings, setShowVoiceSettings] = useState<boolean>(false);
  const [voiceRate, setVoiceRate] = useState<number>(() => audioManager.getVoicePrefs().rate);
  const [selectedVoiceUri, setSelectedVoiceUri] = useState<string>(() => {
    const prefs = audioManager.getVoicePrefs();
    return lang === 'ar' ? prefs.voiceUriAr : prefs.voiceUriEn;
  });
  const [availableVoices, setAvailableVoices] = useState<SpeechSynthesisVoice[]>(() =>
    audioManager.getAvailableVoices(lang)
  );

  const currentLocation = locations[currentIndex] || locations[0];

  // Start background music on mount and listen to speech state & available device voices
  useEffect(() => {
    audioManager.startMusic();
    const unsubSpeech = audioManager.subscribeSpeechState(setIsSpeaking);
    const unsubVoices = audioManager.subscribeVoices(() => {
      setAvailableVoices(audioManager.getAvailableVoices(lang));
    });
    return () => {
      unsubSpeech();
      unsubVoices();
      audioManager.stopSpeech();
      audioManager.stopMusic();
    };
  }, [lang]);

  // Keep voice picker list and selected URI synced when language switches
  useEffect(() => {
    setAvailableVoices(audioManager.getAvailableVoices(lang));
    const prefs = audioManager.getVoicePrefs();
    setSelectedVoiceUri(lang === 'ar' ? prefs.voiceUriAr : prefs.voiceUriEn);
  }, [lang]);

  // Auto-read location description whenever stop or language changes
  useEffect(() => {
    if (!currentLocation || isVoiceMuted) {
      return;
    }
    const script = buildVoiceScript(currentLocation, lang);
    audioManager.speak(script, lang);
  }, [currentLocation, lang, isVoiceMuted]);

  const handleToggleMusic = () => {
    const muted = audioManager.toggleMusicMute();
    setIsMusicMuted(muted);
  };

  const handleToggleVoice = () => {
    const muted = audioManager.toggleVoiceMute();
    setIsVoiceMuted(muted);
    if (!muted && currentLocation) {
      audioManager.speak(buildVoiceScript(currentLocation, lang), lang);
    }
  };

  const handleReplayOrStopVoice = () => {
    if (isSpeaking) {
      audioManager.stopSpeech();
      return;
    }
    if (isVoiceMuted) {
      const muted = audioManager.toggleVoiceMute();
      setIsVoiceMuted(muted);
    }
    if (currentLocation) {
      audioManager.speak(buildVoiceScript(currentLocation, lang), lang);
    }
  };

  const handleVoiceChange = (voiceURI: string) => {
    audioManager.setPreferredVoice(lang, voiceURI);
    setSelectedVoiceUri(voiceURI);
    if (!isVoiceMuted && currentLocation) {
      audioManager.speak(buildVoiceScript(currentLocation, lang), lang);
    }
  };

  const handleRateChange = (newRate: number) => {
    audioManager.setVoiceRate(newRate);
    setVoiceRate(newRate);
  };

  const handleRateCommit = () => {
    if (!isVoiceMuted && isSpeaking && currentLocation) {
      audioManager.speak(buildVoiceScript(currentLocation, lang), lang);
    }
  };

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
    audioManager.stopSpeech();
    audioManager.playWhoosh();
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentIndex(newIdx);
      setIsTransitioning(false);
    }, 450);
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

  const eraText = lang === 'ar' ? currentLocation.eraAr : currentLocation.eraEn;
  const patronText = lang === 'ar' ? currentLocation.patronAr : currentLocation.patronEn;
  const archText = lang === 'ar' ? currentLocation.architectureAr : currentLocation.architectureEn;
  const sourceText = lang === 'ar' ? currentLocation.sourceNoteAr : currentLocation.sourceNoteEn;

  return (
    <div className="min-h-screen bg-slate-950 text-white font-sans relative overflow-x-hidden pb-24">

      {/* Background Glows & Map Aesthetic */}
      <div className="absolute inset-0 -z-10 opacity-30 bg-[radial-gradient(#10b981_1px,transparent_1px)] [background-size:32px_32px]"></div>
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-emerald-950/20 blur-[120px] rounded-full -z-10 pointer-events-none"></div>

      {/* Top Header / Audio & Navigation Bar */}
      <header className="sticky top-0 z-40 backdrop-blur-xl bg-slate-900/70 border-b border-white/10 px-4 py-2.5 flex items-center justify-between flex-wrap gap-3">
        <div className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-2xl p-1">
          <a
            href="/index.html"
            className="flex items-center gap-1.5 px-3 min-h-[40px] rounded-xl text-xs font-bold bg-emerald-600 text-white shadow-md shadow-emerald-900/50 whitespace-nowrap shrink-0"
          >
            <Compass className="w-4 h-4" />
            <span>{lang === 'ar' ? 'خريطة الجولة' : 'Map Explorer'}</span>
          </a>
          <a
            href="/quiz.html"
            className="flex items-center gap-1.5 px-3 min-h-[40px] rounded-xl text-xs font-medium text-white/75 hover:text-white transition whitespace-nowrap shrink-0"
          >
            <Award className="w-4 h-4" />
            <span>{lang === 'ar' ? 'تحدي الكويز' : 'Quiz Hub'}</span>
          </a>
          <a
            href="/cms.html"
            className="flex items-center gap-1.5 px-3 min-h-[40px] rounded-xl text-xs font-medium text-white/75 hover:text-white transition whitespace-nowrap shrink-0"
          >
            <Settings className="w-4 h-4" />
            <span>{lang === 'ar' ? 'محرر البيانات' : 'CMS Editor'}</span>
          </a>
        </div>

        {/* Audio, Language & CMS Controls */}
        <div className="flex items-center gap-2 flex-wrap">
          <button
            type="button"
            onClick={handleToggleMusic}
            aria-label={isMusicMuted ? 'Unmute background music' : 'Mute background music'}
            className={`flex items-center gap-1.5 px-3 min-h-[44px] rounded-xl border text-xs font-semibold transition whitespace-nowrap shrink-0 ${
              isMusicMuted
                ? 'bg-white/5 border-white/10 text-white/55 hover:bg-white/10'
                : 'bg-emerald-600/20 border-emerald-500/40 text-emerald-300 hover:bg-emerald-600/30'
            }`}
          >
            {isMusicMuted ? <VolumeX className="w-4 h-4" /> : <Music className="w-4 h-4" />}
            <span>{lang === 'ar' ? (isMusicMuted ? 'موسيقى صامتة' : 'موسيقى') : (isMusicMuted ? 'Music Off' : 'Music On')}</span>
          </button>

          <button
            type="button"
            onClick={handleToggleVoice}
            aria-label={isVoiceMuted ? 'Unmute voice guide' : 'Mute voice guide'}
            className={`flex items-center gap-1.5 px-3 min-h-[44px] rounded-xl border text-xs font-semibold transition whitespace-nowrap shrink-0 ${
              isVoiceMuted
                ? 'bg-white/5 border-white/10 text-white/55 hover:bg-white/10'
                : 'bg-emerald-600/20 border-emerald-500/40 text-emerald-300 hover:bg-emerald-600/30'
            }`}
          >
            {isVoiceMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            <span>{lang === 'ar' ? (isVoiceMuted ? 'الصوت صامت' : 'المرشد الصوتي') : (isVoiceMuted ? 'Voice Off' : 'Voice On')}</span>
          </button>

          <button
            type="button"
            onClick={onToggleLang}
            className="px-3.5 min-h-[44px] rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-xs font-bold transition whitespace-nowrap shrink-0"
          >
            {lang === 'ar' ? 'English' : 'العربية'}
          </button>

          <button
            type="button"
            onClick={onOpenCms}
            className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl bg-white/10 hover:bg-white/25 border border-white/20 text-white/90 transition shrink-0"
            title="CMS Editor Modal"
            aria-label="Open CMS Editor"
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
              {lang === 'ar' ? 'خريطة شارع الأشراف الحية (من مسجد السيدة نفيسة إلى سبيل أم عباس)' : 'El Ashraf Street Live Map (Al-Sayyida Nafisa to Sabil Umm Abbas)'}
            </span>
            <span className="text-xs text-white/60 tabular-nums">
              {Math.round(((currentIndex + 1) / locations.length) * 100)}%
            </span>
          </div>

          {/* Horizontal Scroller Map Nodes */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-thin">
            {locations.map((loc, idx) => (
              <button
                key={loc.id}
                onClick={() => triggerTransition(idx)}
                className={`flex-shrink-0 px-3 min-h-[40px] rounded-xl text-xs font-semibold transition flex items-center gap-1.5 whitespace-nowrap ${
                  currentIndex === idx
                    ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-900/50 border border-emerald-400/50'
                    : idx < currentIndex
                      ? 'bg-emerald-950/40 border border-emerald-500/20 text-emerald-300/80'
                      : 'bg-white/5 border border-white/10 text-white/60 hover:bg-white/10'
                }`}
              >
                <span className="tabular-nums">#{loc.order}</span>
                <span className="truncate max-w-[110px]">{lang === 'ar' ? loc.titleAr.replace(/^\d+\.\s*/, '') : loc.titleEn.replace(/^\d+\.\s*/, '')}</span>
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
                  alt={lang === 'ar' ? currentLocation.titleAr : currentLocation.titleEn}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                  onError={(e) => { (e.target as HTMLImageElement).src = ASSETS.images.loc1; }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/35 to-transparent"></div>

                {/* Floating Marwan Badge */}
                <div className="absolute top-4 left-4 bg-slate-900/80 backdrop-blur-md border border-white/20 rounded-2xl p-3 flex items-center gap-3 shadow-xl max-w-[calc(100%-2rem)]">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-500 to-teal-400 p-0.5 shrink-0">
                    <img
                      src={ASSETS.images.marwanAvatar}
                      alt="Marwan Tour Guide"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover rounded-[10px]"
                    />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-xs font-bold text-white truncate">
                      {lang === 'ar' ? 'مروان يروي لك:' : 'Marwan Guides You:'}
                    </h3>
                    <p className="text-[11px] text-emerald-300 truncate">
                      {lang === 'ar' ? currentLocation.subtitleAr : currentLocation.subtitleEn}
                    </p>
                  </div>
                </div>
              </div>

              {/* Content body */}
              <div className="p-6 sm:p-8 space-y-5" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
                <div className="flex items-center justify-between gap-3 flex-wrap">
                  <div className="flex items-center gap-2 text-xs text-slate-300">
                    <span className="font-semibold text-emerald-400 tabular-nums">
                      {lang === 'ar' ? `المحطة ${currentLocation.order} من ${locations.length}` : `Stop ${currentLocation.order} of ${locations.length}`}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="text-white/60">
                      {lang === 'ar' ? 'شارع الأشراف · حي الخليفة' : 'El Ashraf Street · Al-Khalifa'}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 flex-wrap">
                    <button
                      type="button"
                      onClick={handleReplayOrStopVoice}
                      className={`flex items-center gap-2 px-3.5 min-h-[40px] rounded-xl border text-xs font-semibold transition whitespace-nowrap shrink-0 ${
                        isSpeaking
                          ? 'bg-emerald-600 text-white border-emerald-400/60 shadow-md shadow-emerald-950/60'
                          : 'bg-white/10 hover:bg-white/20 text-white/90 border-white/15'
                      }`}
                    >
                      {isSpeaking ? <Square className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                      <span>
                        {isSpeaking
                          ? (lang === 'ar' ? 'إيقاف الشرح الصوتي' : 'Stop Voice Guide')
                          : (lang === 'ar' ? 'استمع إلى مروان' : 'Listen to Marwan')}
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setShowVoiceSettings(prev => !prev)}
                      aria-expanded={showVoiceSettings}
                      className={`flex items-center gap-1.5 px-3 min-h-[40px] rounded-xl border text-xs font-semibold transition whitespace-nowrap shrink-0 ${
                        showVoiceSettings
                          ? 'bg-emerald-600/25 border-emerald-500/45 text-emerald-200'
                          : 'bg-white/5 hover:bg-white/15 text-white/75 border-white/10'
                      }`}
                    >
                      <SlidersHorizontal className="w-3.5 h-3.5" />
                      <span>{lang === 'ar' ? 'ضبط الصوت' : 'Voice Tuning'}</span>
                    </button>
                  </div>
                </div>

                {/* Voice Tuning Drawer (Voice Picker & Speaking Pace Slider) */}
                {showVoiceSettings && (
                  <div className="rounded-2xl bg-black/35 border border-white/10 p-4 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                    <div className="space-y-1.5">
                      <label htmlFor="voice-picker" className="block font-semibold text-emerald-400">
                        {lang === 'ar' ? 'اختيار نبرة الصوت على جهازك' : 'Device Voice Selection'}
                      </label>
                      <select
                        id="voice-picker"
                        value={selectedVoiceUri}
                        onChange={(e) => handleVoiceChange(e.target.value)}
                        className="w-full min-h-[40px] rounded-xl bg-slate-900/90 border border-white/15 px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500"
                      >
                        <option value="">
                          {lang === 'ar' ? 'تلقائي (أوضح صوت متاح)' : 'Auto (Clearest Voice)'}
                        </option>
                        {availableVoices.map(voice => (
                          <option key={voice.voiceURI} value={voice.voiceURI}>
                            {voice.name} ({voice.lang})
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between">
                        <label htmlFor="voice-pace" className="font-semibold text-emerald-400">
                          {lang === 'ar' ? 'سرعة الإلقاء' : 'Speaking Pace'}
                        </label>
                        <span className="text-white/80 font-mono tabular-nums">
                          {voiceRate.toFixed(2)}x
                        </span>
                      </div>
                      <input
                        id="voice-pace"
                        type="range"
                        min={0.75}
                        max={1.15}
                        step={0.05}
                        value={voiceRate}
                        onChange={(e) => handleRateChange(parseFloat(e.target.value))}
                        onMouseUp={handleRateCommit}
                        onTouchEnd={handleRateCommit}
                        className="w-full accent-emerald-500 cursor-pointer"
                      />
                      <div className="flex justify-between text-[10px] text-white/50">
                        <span>{lang === 'ar' ? 'هادئ ومتمهل' : 'Calm'}</span>
                        <span>{lang === 'ar' ? 'متوازن' : 'Guided'}</span>
                        <span>{lang === 'ar' ? 'سريع' : 'Crisp'}</span>
                      </div>
                    </div>
                  </div>
                )}

                <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight [text-wrap:balance]">
                  {lang === 'ar' ? currentLocation.titleAr : currentLocation.titleEn}
                </h2>

                {/* Verified Historical Summary Grid */}
                {(eraText || patronText || archText) && (
                  <dl className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-y border-white/10 py-4 text-xs sm:text-sm">
                    {eraText && (
                      <div className="space-y-1">
                        <dt className="text-[11px] font-semibold text-emerald-400">
                          {lang === 'ar' ? 'العصر والتاريخ الموثق' : 'Verified Era & Date'}
                        </dt>
                        <dd className="text-slate-200 leading-relaxed">{eraText}</dd>
                      </div>
                    )}
                    {patronText && (
                      <div className="space-y-1">
                        <dt className="text-[11px] font-semibold text-emerald-400">
                          {lang === 'ar' ? 'المنشئ والتأسيس' : 'Patron & Lineage'}
                        </dt>
                        <dd className="text-slate-200 leading-relaxed">{patronText}</dd>
                      </div>
                    )}
                    {archText && (
                      <div className="space-y-1">
                        <dt className="text-[11px] font-semibold text-emerald-400">
                          {lang === 'ar' ? 'السمات المعمارية' : 'Architectural Highlights'}
                        </dt>
                        <dd className="text-slate-200 leading-relaxed">{archText}</dd>
                      </div>
                    )}
                  </dl>
                )}

                <p className="text-slate-300 leading-relaxed text-sm sm:text-base">
                  {lang === 'ar' ? currentLocation.descriptionAr : currentLocation.descriptionEn}
                </p>

                {sourceText && (
                  <p className="text-xs text-slate-400 pt-1">
                    {sourceText}
                  </p>
                )}
              </div>

            </div>

            {/* Quizzes Section (3 MCQ between locations) */}
            {currentLocation.quizzes && currentLocation.quizzes.length > 0 && (
              <div className="backdrop-blur-2xl bg-slate-900/60 border border-white/15 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
                <div className="flex items-center gap-3 border-b border-white/10 pb-4">
                  <Award className="w-6 h-6 text-emerald-400 shrink-0" />
                  <div>
                    <h3 className="text-lg font-bold text-white">
                      {lang === 'ar' ? 'اختبر معلوماتك: 3 أسئلة موثقة لهذا الموقع' : 'Knowledge Check: 3 Verified Questions'}
                    </h3>
                    <p className="text-xs text-white/60">
                      {lang === 'ar' ? 'أجب عن الأسئلة لمعرفة التصحيح والشرح التاريخي الموثق' : 'Answer to reveal immediate historical corrections and commentary'}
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
                        <div className="flex items-start justify-between gap-3 flex-wrap">
                          <span className="text-xs font-bold text-emerald-400 tabular-nums">
                            {lang === 'ar' ? `السؤال ${qIdx + 1}` : `Question ${qIdx + 1}`}
                          </span>
                          <span className="text-xs sm:text-sm text-white/90 font-semibold flex-1">
                            {lang === 'ar' ? q.questionAr : q.questionEn}
                          </span>
                        </div>

                        {/* Options */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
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
                                disabled={hasAnswered}
                                onClick={() => handleAnswerSelect(q.id, optIdx, q.correctIndex)}
                                className={`p-3.5 min-h-[44px] rounded-xl border text-xs sm:text-sm font-medium transition flex items-center justify-between gap-2 ${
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
                                  <span>{lang === 'ar' ? 'إجابة صحيحة!' : 'Correct Answer!'}</span>
                                </>
                              ) : (
                                <>
                                  <ShieldAlert className="w-4 h-4 text-amber-400" />
                                  <span>{lang === 'ar' ? 'إجابة خاطئة، التوضيح الموثق:' : 'Incorrect. Historical clarification:'}</span>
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
            <div className="flex items-center justify-between pt-4 pb-12 gap-3">
              <button
                onClick={handlePrev}
                disabled={currentIndex === 0}
                className={`flex items-center gap-2 px-5 min-h-[48px] rounded-2xl font-bold text-sm transition shadow-lg whitespace-nowrap ${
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
                className={`flex items-center gap-2 px-7 min-h-[48px] rounded-2xl font-bold text-sm transition shadow-xl whitespace-nowrap ${
                  currentIndex === locations.length - 1
                    ? 'bg-emerald-900/30 text-emerald-400/50 border border-emerald-500/20 cursor-not-allowed'
                    : 'bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-500 hover:to-teal-400 text-white shadow-emerald-950/60'
                }`}
              >
                <span>{currentIndex === locations.length - 1 ? (lang === 'ar' ? 'نهاية الجولة' : 'End of Tour') : (lang === 'ar' ? 'المحطة التالية' : 'Next Stop')}</span>
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

          </motion.div>
        </AnimatePresence>

      </main>

    </div>
  );
};
