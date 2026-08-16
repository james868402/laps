import { createContext, useContext, useReducer, useEffect, type ReactNode } from 'react';
import type { QuizState, QuizAction, ScoringResult } from '../types';
import { calculateResult } from '../utils/scoring';
import { selectQuestions } from '../utils/questionSelector';

const STORAGE_KEY = 'laps_quiz_state_v2';
const SCORES_STORAGE_KEY = 'laps_quiz_scores';

const initialState: QuizState = {
  currentIndex: 0,
  answers: {},
  selectedQuestionIds: [],
  result: null,
  status: 'idle',
};

function quizReducer(state: QuizState, action: QuizAction): QuizState {
  switch (action.type) {
    case 'START_QUIZ':
      return {
        currentIndex: 0,
        answers: {},
        selectedQuestionIds: action.questionIds,
        result: null,
        status: 'in-progress',
      };
    case 'ANSWER_QUESTION': {
      const newAnswers = { ...state.answers, [action.questionId]: action.value };
      return { ...state, answers: newAnswers };
    }
    case 'GO_TO_QUESTION':
      return { ...state, currentIndex: action.index };
    case 'SET_RESULT':
      return { ...state, result: action.result, status: 'finished' };
    case 'RESTORE_PROGRESS':
      return { ...state, ...action.state, status: 'in-progress' };
    case 'RESET_QUIZ':
      return { ...initialState };
    default:
      return state;
  }
}

interface QuizContextValue {
  state: QuizState;
  startQuiz: () => void;
  answerQuestion: (questionId: number, value: number) => void;
  goToPrev: () => void;
  goToNext: () => void;
  finishQuiz: () => ScoringResult;
  resetQuiz: () => void;
  restoreProgress: () => boolean;
  hasUnfinished: () => boolean;
  getStoredScores: () => ScoringResult | null;
}

const QuizContext = createContext<QuizContextValue | null>(null);

function loadFromStorage(): Partial<QuizState> | null {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    if (data) return JSON.parse(data);
  } catch { /* ignore */ }
  return null;
}

function saveToStorage(state: QuizState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      currentIndex: state.currentIndex,
      answers: state.answers,
      selectedQuestionIds: state.selectedQuestionIds,
      status: state.status,
    }));
  } catch { /* ignore */ }
}

function saveScoresToStorage(result: ScoringResult): void {
  try {
    localStorage.setItem(SCORES_STORAGE_KEY, JSON.stringify(result));
  } catch { /* ignore */ }
}

function getStoredScores(): ScoringResult | null {
  try {
    const data = localStorage.getItem(SCORES_STORAGE_KEY);
    return data ? JSON.parse(data) : null;
  } catch { return null; }
}

export function QuizProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(quizReducer, initialState);

  useEffect(() => {
    if (state.status === 'in-progress') {
      saveToStorage(state);
    } else if (state.status === 'finished') {
      localStorage.removeItem(STORAGE_KEY);
    }
  }, [state]);

  function startQuiz() {
    const questions = selectQuestions();
    const questionIds = questions.map(q => q.id);
    dispatch({ type: 'START_QUIZ', questionIds });
  }

  function answerQuestion(questionId: number, value: number) {
    dispatch({ type: 'ANSWER_QUESTION', questionId, value });
  }

  function goToPrev() {
    if (state.currentIndex > 0) {
      dispatch({ type: 'GO_TO_QUESTION', index: state.currentIndex - 1 });
    }
  }

  function goToNext() {
    const questionCount = state.selectedQuestionIds.length;
    const nextIndex = state.currentIndex + 1;
    if (nextIndex >= questionCount) {
      finishQuiz();
    } else {
      dispatch({ type: 'GO_TO_QUESTION', index: nextIndex });
    }
  }

  function finishQuiz(): ScoringResult {
    const result = calculateResult(state.answers);
    dispatch({ type: 'SET_RESULT', result });
    saveScoresToStorage(result);
    return result;
  }

  function resetQuiz() {
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem(SCORES_STORAGE_KEY);
    dispatch({ type: 'RESET_QUIZ' });
  }

  function restoreProgress(): boolean {
    const saved = loadFromStorage();
    if (saved && saved.answers && Object.keys(saved.answers).length > 0
      && saved.selectedQuestionIds && saved.selectedQuestionIds.length > 0) {
      dispatch({ type: 'RESTORE_PROGRESS', state: saved });
      return true;
    }
    return false;
  }

  function hasUnfinished(): boolean {
    const saved = loadFromStorage();
    return !!(saved && saved.answers && Object.keys(saved.answers).length > 0 && saved.status !== 'finished');
  }

  return (
    <QuizContext.Provider value={{
      state, startQuiz, answerQuestion, goToPrev, goToNext, finishQuiz,
      resetQuiz, restoreProgress, hasUnfinished, getStoredScores,
    }}>
      {children}
    </QuizContext.Provider>
  );
}

export function useQuiz(): QuizContextValue {
  const ctx = useContext(QuizContext);
  if (!ctx) throw new Error('useQuiz must be used within QuizProvider');
  return ctx;
}

export { getStoredScores };
