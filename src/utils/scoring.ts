import type { DimensionScores, IntensityMap, ScoringResult, DimensionName } from '../types';
import { questions as allQuestions } from '../data/questions-v2';

function emptyScores(): DimensionScores {
  return {
    Load: { S: 0, D: 0 },
    Anchor: { N: 0, F: 0 },
    Pace: { G: 0, B: 0 },
    Strategy: { W: 0, A: 0 },
  };
}

/** 累加所有已答题的加权分数 */
export function calculateRawScores(
  answers: Record<number, number>,
): DimensionScores {
  const questionMap = new Map(allQuestions.map(q => [q.id, q]));
  const scores = emptyScores();

  for (const [qIdStr, optIdx] of Object.entries(answers)) {
    const qId = Number(qIdStr);
    const question = questionMap.get(qId);
    if (!question || optIdx < 0 || optIdx >= question.options.length) continue;

    const w = question.options[optIdx].weights;
    scores.Load.S += w.Load.S;
    scores.Load.D += w.Load.D;
    scores.Anchor.N += w.Anchor.N;
    scores.Anchor.F += w.Anchor.F;
    scores.Pace.G += w.Pace.G;
    scores.Pace.B += w.Pace.B;
    scores.Strategy.W += w.Strategy.W;
    scores.Strategy.A += w.Strategy.A;
  }

  return scores;
}

/** 从原始分数判定赢家、计算强度 */
export function determineResult(rawScores: DimensionScores): ScoringResult {
  const code = [
    rawScores.Load.S >= rawScores.Load.D ? 'S' : 'D',
    rawScores.Anchor.N >= rawScores.Anchor.F ? 'N' : 'F',
    rawScores.Pace.G >= rawScores.Pace.B ? 'G' : 'B',
    rawScores.Strategy.W >= rawScores.Strategy.A ? 'W' : 'A',
  ].join('');

  const intensities: IntensityMap = {
    Load: calcIntensity(rawScores.Load.S, rawScores.Load.D),
    Anchor: calcIntensity(rawScores.Anchor.N, rawScores.Anchor.F),
    Pace: calcIntensity(rawScores.Pace.G, rawScores.Pace.B),
    Strategy: calcIntensity(rawScores.Strategy.W, rawScores.Strategy.A),
  };

  return { code, scores: rawScores, intensities };
}

/** 主入口：answers → 完整的 ScoringResult */
export function calculateResult(answers: Record<number, number>): ScoringResult {
  return determineResult(calculateRawScores(answers));
}

function calcIntensity(a: number, b: number): number {
  const total = a + b;
  if (total === 0) return 0;
  return Math.abs(a - b) / total;
}

export type IntensityLabel = '轻微倾向' | '中等倾向' | '强烈倾向';

export function getIntensityLabel(intensity: number): IntensityLabel {
  if (intensity < 0.2) return '轻微倾向';
  if (intensity <= 0.5) return '中等倾向';
  return '强烈倾向';
}

export function getDimensionName(dimension: DimensionName): string {
  const names: Record<DimensionName, string> = {
    Load: '承载方式',
    Anchor: '安全锚点',
    Pace: '启动节奏',
    Strategy: '压力策略',
  };
  return names[dimension];
}

export function getDimensionLabel(code: string): string {
  const parts = code.split('');
  const labels: Record<string, string> = {
    S: '省电型',
    D: '驱动型',
    N: '内巢型',
    F: '外场型',
    G: '缓启型',
    B: '爆启型',
    W: '撤离型',
    A: '迎击型',
  };
  const dimNames = ['承载方式', '安全锚点', '启动节奏', '压力策略'];
  return parts.map((c, i) => `${dimNames[i]}: ${labels[c] || c}`).join(' · ');
}
