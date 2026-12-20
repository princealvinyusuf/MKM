import { STORAGE_KEYS } from '../lib/storage';
import { LIFE_STAGES, type LifeStage } from '../content/types';
import { useLocalStorage } from './useLocalStorage';

export function useLifeStage() {
  const [stage, setStage, clear] = useLocalStorage<LifeStage | null>(STORAGE_KEYS.lifeStage, null);
  const valid = LIFE_STAGES.some((s) => s.id === stage) ? stage : null;
  return { stage: valid, setStage, clear, info: LIFE_STAGES.find((s) => s.id === valid) ?? null };
}
