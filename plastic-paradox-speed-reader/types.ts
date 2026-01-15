
export type QuestionType = 'matching' | 'choice' | 'true-false' | 'gap-fill';

export interface Question {
  id: number;
  type: QuestionType;
  question: string;
  options?: string[];
  correctAnswer: string;
  feedback?: string | null;
}

export interface QuizState {
  answers: Record<number, string>;
  results: Record<number, boolean | null>;
  score: number | null;
}
