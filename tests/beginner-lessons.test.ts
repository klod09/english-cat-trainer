import { describe, expect, it } from 'vitest';
import { lessons } from '../src/lib/content';
import { unlocked } from '../src/lib/domain';

describe('Extended beginner curriculum', () => {
  it('adds six A1/A2 lessons without changing persisted lesson IDs', () => {
    const ids = lessons.map(lesson => lesson.id);
    expect(new Set(ids).size).toBe(ids.length);
    expect(ids).toContain('a1-greetings');
    expect(ids).toContain('a2-travel');
    expect(ids).toContain('a1-articles');
    expect(ids).toContain('a2-future-plans');
    expect(lessons.length).toBe(280);
  });

  it('places new lessons before their level checkpoint', () => {
    for (const level of ['A1', 'A2', 'B1', 'B2'] as const) {
      const scoped = lessons.filter(lesson => lesson.level === level);
      expect(scoped.at(-1)?.checkpoint).toBe(true);
      expect(scoped.slice(0, -1).every(lesson => !lesson.checkpoint)).toBe(true);
    }
  });

  it('requires all prior lessons to unlock a checkpoint', () => {
    const checkpoint = lessons.find(lesson => lesson.id === 'a1-check')!;
    const previous = lessons.slice(0, lessons.indexOf(checkpoint)).map(lesson => lesson.id);
    expect(unlocked(checkpoint.id, previous)).toBe(true);
    expect(unlocked(checkpoint.id, previous.slice(0, -1))).toBe(false);
  });

  it('provides complete exercises with answer choices and explanations', () => {
    for (const lesson of lessons) {
      expect(lesson.exercises.length).toBeGreaterThan(0);
      for (const exercise of lesson.exercises) {
        expect(exercise.explanation.trim().length).toBeGreaterThan(0);
        if (exercise.options) expect(exercise.options).toContain(exercise.answer);
        if (exercise.kind === 'listen') expect(exercise.audio).toBeTruthy();
        if (exercise.kind === 'read') expect(exercise.passage).toBeTruthy();
      }
    }
  });
});
