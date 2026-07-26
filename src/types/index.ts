export type Role = 'student' | 'teacher';

export type ModuleId = 'moji' | 'goi' | 'bunpou' | 'dokkai' | 'choukai';
export type ReviewPondasiId = 'partikel' | 'kata-kerja' | 'kosakata' | 'bunpou-review' | 'kaiwa';

export const quizAxes = ['Moji', 'Goi', 'Bunpou', 'Dokkai', 'Choukai'] as const;
export type QuizAxis = (typeof quizAxes)[number];

export const reviewPondasiAxes = ['Partikel', 'Perubahan Kata Kerja', 'Pengelompokkan Kosakata', 'Bunpou Review', 'Kaiwa Hyougen'] as const;
export type ReviewPondasiAxis = (typeof reviewPondasiAxes)[number];

export interface QuizOption {
  id: string;
  label: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: QuizOption[];
  correctOptionId: string;
  audioUrl?: string;
}

export interface MondaiConfig {
  id: string;
  label: string;
  range: [number, number];
  scroll?: boolean;
}

export interface LearningModule {
  id: ModuleId;
  title: string;
  titleJp: string;
  description: string;
  icon: string;
  totalQuestions: number;
  passingScore: number;
  mondai: MondaiConfig[];
}

export interface QuizPartConfig {
  id: string;
  label: string;
  week: number;
  part: number;
}

export interface ReviewPartConfig {
  id: string;
  label: string;
  questionCount: number;
}

export interface ReviewPondasiModule {
  id: ReviewPondasiId;
  title: string;
  titleJp: string;
  description: string;
  icon: string;
  parts: ReviewPartConfig[];
}

export interface ModuleProgress {
  moduleId: ModuleId;
  partId?: string;
  label: string;
  completed: number;
  total: number;
  accuracy: number;
  lastScore?: number;
  passed?: boolean;
}

export interface Student {
  id: string;
  name: string;
  email: string;
  className: string;
  role: Role;
}
