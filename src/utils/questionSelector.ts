import type { Question } from '../types';
import { questions as allQuestions } from '../data/questions-v2';

/**
 * 从120道题库中随机选取24道：每个维度5道核心题 + 4道跨维度题。
 * 使用 Fisher-Yates 洗牌，最后将24道题混合打乱。
 */
export function selectQuestions(): Question[] {
  const coreQuestions = allQuestions.filter(q => q.category === 'core');
  const crossQuestions = allQuestions.filter(q => q.category === 'cross');
  const dimensions = ['Load', 'Anchor', 'Pace', 'Strategy'] as const;
  const selected: Question[] = [];

  // 每维度抽5道核心题 = 20道
  for (const dim of dimensions) {
    const pool = coreQuestions.filter(q => q.dimension === dim);
    selected.push(...fyShuffle([...pool]).slice(0, 5));
  }

  // 抽4道跨维题 = 24道
  selected.push(...fyShuffle([...crossQuestions]).slice(0, 4));

  return fyShuffle(selected);
}

function fyShuffle<T>(arr: T[]): T[] {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function getQuestionById(id: number): Question | undefined {
  return allQuestions.find(q => q.id === id);
}

export function getQuestionsByIds(ids: number[]): Question[] {
  return ids
    .map(id => allQuestions.find(q => q.id === id))
    .filter((q): q is Question => q !== undefined);
}
