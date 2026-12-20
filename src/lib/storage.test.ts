import { describe, it, expect } from 'vitest';
import {
  STORAGE_KEYS,
  writeJSON,
  readJSON,
  listStoredKeys,
  clearAllData,
} from './storage';

describe('local storage wrapper', () => {
  it('stores, reads, lists, and clears prefixed keys only', () => {
    window.localStorage.setItem('other-app', 'keep');
    writeJSON(STORAGE_KEYS.lifeStage, 'pelajar');
    writeJSON(STORAGE_KEYS.challenges, ['peduli-diri']);

    expect(readJSON(STORAGE_KEYS.lifeStage, null)).toBe('pelajar');
    expect(listStoredKeys()).toEqual(['challenges', 'life-stage']);

    const removed = clearAllData();
    expect(removed).toBe(2);
    expect(listStoredKeys()).toEqual([]);
    expect(window.localStorage.getItem('other-app')).toBe('keep');
  });
});
