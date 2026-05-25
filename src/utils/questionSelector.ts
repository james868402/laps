import type { Question } from '../types';
import { questions as allQuestions } from '../data/questions';

/**
 * 从100道题中随机选取20道，每维度恰好5道。
 * 每维度内使用 Fisher-Yates 洗牌，最后将20道题混合打乱。
 */
export function selectQuestions(): Question[] {
  const dimensions = ['Load', 'Anchor', 'Pace', 'Strategy'] as const;
  const selected: Question[] = [];

  for (const dim of dimensions) {
    const pool = allQuestions.filter(q => q.dimension === dim);
    const shuffled = [...pool];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    selected.push(...shuffled.slice(0, 5));
  }

  // 打乱最终的20道题，混合维度顺序
  for (let i = selected.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [selected[i], selected[j]] = [selected[j], selected[i]];
  }

  return selected;
}

export function getQuestionById(id: number): Question | undefined {
  return allQuestions.find(q => q.id === id);
}

export function getQuestionsByIds(ids: number[]): Question[] {
  return ids.map(id => allQuestions.find(q => q.id === id)!).filter(Boolean);
}
