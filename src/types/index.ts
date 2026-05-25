export type DimensionCode = 'S' | 'D' | 'N' | 'F' | 'G' | 'B' | 'W' | 'A';

export type DimensionName = 'Load' | 'Anchor' | 'Pace' | 'Strategy';

export interface PersonalityType {
  code: string;
  formalName: string;
  nickname: string;
  oneLiner: string;
  description: string;
  traits: string[];
  quote: string;
  momentsCopy: string;
  imageFile: string;
}

export interface Question {
  id: number;
  text: string;
  dimension: DimensionName;
  options: QuestionOption[];
}

export interface QuestionOption {
  text: string;
  value: string;
}

export interface QuizState {
  currentIndex: number;
  answers: Record<number, string>;
  selectedQuestionIds: number[];
  result: string | null;
  status: 'idle' | 'in-progress' | 'finished';
}

export type QuizAction =
  | { type: 'START_QUIZ'; questionIds: number[] }
  | { type: 'ANSWER_QUESTION'; questionId: number; value: string }
  | { type: 'GO_TO_QUESTION'; index: number }
  | { type: 'FINISH_QUIZ'; result: string }
  | { type: 'SET_RESULT'; result: string }
  | { type: 'RESTORE_PROGRESS'; state: Partial<QuizState> }
  | { type: 'RESET_QUIZ' };

export interface FAQItemData {
  id: string;
  question: string;
  answer: string;
  category: 'model' | 'test' | 'result' | 'general';
}

export interface SitePageMeta {
  title: string;
  description: string;
  path?: string;
  ogImage?: string;
}
