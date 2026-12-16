export interface QuizQuestion {
  id: string;
  questionEn: string;
  questionAr: string;
  optionsEn: string[];
  optionsAr: string[];
  correctIndex: number;
  explanationEn: string;
  explanationAr: string;
}

export interface LocationItem {
  id: string;
  order: number;
  titleEn: string;
  titleAr: string;
  subtitleEn: string;
  subtitleAr: string;
  eraEn?: string;
  eraAr?: string;
  patronEn?: string;
  patronAr?: string;
  architectureEn?: string;
  architectureAr?: string;
  sourceNoteEn?: string;
  sourceNoteAr?: string;
  voiceScriptEn?: string;
  voiceScriptAr?: string;
  descriptionEn: string;
  descriptionAr: string;
  imageUrl: string;
  audioUrl?: string;
  videoUrl?: string;
  coordinates: { x: number; y: number }; // percentage on map
  quizzes: QuizQuestion[];
}

export interface WaitlistSubscriber {
  id: string;
  name: string;
  email: string;
  tier: string;
  createdAt: string;
}

export type AppMode = 'tour' | 'coffee';
export type Language = 'en' | 'ar';
