import { personalities } from './personalities';
import type { PersonalityType } from '../types';

export const personalityMap: Record<string, PersonalityType> = {};

for (const p of personalities) {
  personalityMap[p.code] = p;
}

export function getPersonality(code: string): PersonalityType | undefined {
  return personalityMap[code];
}

export function isValidCode(code: string): boolean {
  return code in personalityMap;
}
