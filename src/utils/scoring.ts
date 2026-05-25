import type { DimensionName } from '../types';

interface DimensionScores {
  Load: { S: number; D: number };
  Anchor: { N: number; F: number };
  Pace: { G: number; B: number };
  Strategy: { W: number; A: number };
}

export function calculateResult(answers: Record<number, string>): string {
  const scores: DimensionScores = {
    Load: { S: 0, D: 0 },
    Anchor: { N: 0, F: 0 },
    Pace: { G: 0, B: 0 },
    Strategy: { W: 0, A: 0 },
  };

  for (const [, value] of Object.entries(answers)) {
    switch (value) {
      case 'S': scores.Load.S++; break;
      case 'D': scores.Load.D++; break;
      case 'N': scores.Anchor.N++; break;
      case 'F': scores.Anchor.F++; break;
      case 'G': scores.Pace.G++; break;
      case 'B': scores.Pace.B++; break;
      case 'W': scores.Strategy.W++; break;
      case 'A': scores.Strategy.A++; break;
    }
  }

  const load: string = scores.Load.S >= scores.Load.D ? 'S' : 'D';
  const anchor: string = scores.Anchor.N >= scores.Anchor.F ? 'N' : 'F';
  const pace: string = scores.Pace.G >= scores.Pace.B ? 'G' : 'B';
  const strategy: string = scores.Strategy.W >= scores.Strategy.A ? 'W' : 'A';

  return load + anchor + pace + strategy;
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
