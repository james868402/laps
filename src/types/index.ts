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

// ---- 加权计分相关类型 ----

export interface OptionWeights {
  Load: { S: number; D: number };
  Anchor: { N: number; F: number };
  Pace: { G: number; B: number };
  Strategy: { W: number; A: number };
}

export interface DimensionScores {
  Load: { S: number; D: number };
  Anchor: { N: number; F: number };
  Pace: { G: number; B: number };
  Strategy: { W: number; A: number };
}

export interface IntensityMap {
  Load: number;
  Anchor: number;
  Pace: number;
  Strategy: number;
}

export interface ScoringResult {
  code: string;
  scores: DimensionScores;
  intensities: IntensityMap;
}

// ---- 题目相关类型 ----

export interface QuestionOption {
  text: string;
  weights: OptionWeights;
}

export interface Question {
  id: number;
  category: 'core' | 'cross';
  dimension?: DimensionName;
  text: string;
  options: [QuestionOption, QuestionOption, QuestionOption, QuestionOption];
}

// ---- 测试状态相关类型 ----

export interface QuizState {
  currentIndex: number;
  answers: Record<number, number>;
  selectedQuestionIds: number[];
  result: ScoringResult | null;
  status: 'idle' | 'in-progress' | 'finished';
}

export type QuizAction =
  | { type: 'START_QUIZ'; questionIds: number[] }
  | { type: 'ANSWER_QUESTION'; questionId: number; value: number }
  | { type: 'GO_TO_QUESTION'; index: number }
  | { type: 'SET_RESULT'; result: ScoringResult }
  | { type: 'RESTORE_PROGRESS'; state: Partial<QuizState> }
  | { type: 'RESET_QUIZ' };

// ---- 辅助类型 ----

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
