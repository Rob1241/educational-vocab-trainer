export type LearningStyle = 'visual' | 'auditory' | 'kinesthetic';

export interface User {
  username: string;
  learningStyle: LearningStyle;
  createdAtIso: string;
}

export interface Chapter {
  id: number;              // 1..3
  title: string;
  goal: string;
  vocab: Array<{ el: string; en: string; note?: string }>;
  theory: {
    visual: string[];      // bullet points (English)
    auditory: string[];    // bullet points (English)
    kinesthetic: string[]; // bullet points (English)
  };
}

export type QuestionType = 'mcq' | 'truefalse' | 'fill';

export interface QuestionBase {
  id: string;
  type: QuestionType;
  prompt: string;
  explanation: string;
  points: number;
}

export interface McqQuestion extends QuestionBase {
  type: 'mcq';
  options: string[];
  correctIndex: number;
}

export interface TrueFalseQuestion extends QuestionBase {
  type: 'truefalse';
  correct: boolean;
}

export interface FillQuestion extends QuestionBase {
  type: 'fill';
  correctAnswer: string; // case-insensitive compare
}

export type Question = McqQuestion | TrueFalseQuestion | FillQuestion;

export interface TestAttempt {
  chapterId: number;
  attemptedAtIso: string;
  score: number;
  maxScore: number;
  percent: number; // 0..100
}

export interface ProgressData {
  unlockedChapters: number; // highest unlocked chapter (1..3)
  viewsByChapter: Record<number, number>;
  attemptsByChapter: Record<number, TestAttempt[]>;
  flashcardStatsByChapter: Record<number, { known: number; unknown: number }>;
}
