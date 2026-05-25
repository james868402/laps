import { useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useQuiz } from '../context/QuizContext';
import { getQuestionsByIds } from '../utils/questionSelector';
import ProgressBar from '../components/ProgressBar';
import QuestionCard from '../components/QuestionCard';
import SEOHead from '../components/SEOHead';
import { pageMeta } from '../data/pageMeta';

export default function QuizPage() {
  const navigate = useNavigate();
  const { state, answerQuestion, goToPrev, goToNext, finishQuiz, restoreProgress, startQuiz } = useQuiz();

  const questions = useMemo(
    () => getQuestionsByIds(state.selectedQuestionIds),
    [state.selectedQuestionIds],
  );

  // Auto-restore or start new quiz
  useEffect(() => {
    if (state.status === 'idle') {
      const restored = restoreProgress();
      if (!restored) {
        startQuiz();
      }
    } else if (state.status === 'finished') {
      startQuiz();
    }
  }, []);

  // Navigate to result when finished
  useEffect(() => {
    if (state.status === 'finished' && state.result) {
      navigate(`/result/${state.result}`, { replace: true });
    }
  }, [state.status, state.result]);

  const currentQuestion = questions[state.currentIndex];

  if (!currentQuestion) {
    return (
      <div className="min-h-screen bg-cream flex items-center justify-center">
        <p className="text-mid-brown text-lg">正在准备测试...</p>
      </div>
    );
  }

  const currentAnswer = state.answers[currentQuestion.id];
  const hasAnswered = !!currentAnswer;
  const isLastQuestion = state.currentIndex >= questions.length - 1;
  const questionCount = questions.length;

  function handleAnswer(value: string) {
    answerQuestion(currentQuestion.id, value);
  }

  function handleNext() {
    if (isLastQuestion) {
      finishQuiz();
      // Navigation handled by useEffect when status becomes 'finished'
    } else {
      goToNext();
    }
  }

  return (
    <div className="min-h-screen bg-cream flex flex-col">
      <SEOHead title={pageMeta.test.title} description={pageMeta.test.description} />

      <div className="max-w-2xl mx-auto w-full px-5 pt-8 pb-12 flex flex-col flex-1">
        <ProgressBar current={state.currentIndex + 1} total={questionCount} />

        <div className="flex-1">
          <QuestionCard
            key={currentQuestion.id}
            question={currentQuestion}
            selectedValue={currentAnswer}
            onAnswer={handleAnswer}
          />
        </div>

        {/* Navigation Buttons */}
        <div className="flex items-center justify-between mt-8 gap-4 max-w-lg mx-auto w-full">
          <button
            onClick={goToPrev}
            disabled={state.currentIndex === 0}
            className="px-6 py-3 border-2 border-warm-brown text-mid-brown rounded-xl font-medium
                       hover:border-forest hover:text-forest transition-colors
                       disabled:opacity-30 disabled:cursor-not-allowed"
          >
            ← 上一题
          </button>

          <span className="text-sm text-muted">
            {state.currentIndex + 1} / {questionCount}
          </span>

          <button
            onClick={handleNext}
            disabled={!hasAnswered}
            className="px-6 py-3 bg-forest text-cream rounded-xl font-medium
                       hover:bg-forest-dark transition-all shadow-md hover:shadow-lg active:scale-[0.98]
                       disabled:opacity-40 disabled:cursor-not-allowed"
          >
            {isLastQuestion ? '查看结果' : '下一题 →'}
          </button>
        </div>
      </div>
    </div>
  );
}
