import { describe, expect, it } from 'vitest';
import { lessons } from '../src/lib/content';
import { reviewPlan } from '../src/lib/review-plan';
import type { StudyEvent } from '../src/lib/domain';

const user = 'review-tester';
function attempt(lesson: string, at: string, mistakes: number[], score = 0.5): StudyEvent {
  return { id: crypto.randomUUID(), user, at, kind: 'lesson', lesson, mistakes, score, seconds: 30 };
}

describe('Adaptive review based on latest lesson attempts', () => {
  it('uses mistakes from the latest attempt regardless of event input order', () => {
    const lesson = lessons[0];
    const older = attempt(lesson.id, '2026-10-18T10:00:00.000Z', [0]);
    const newer = attempt(lesson.id, '2026-10-19T10:00:00.000Z', [1]);
    const plan = reviewPlan([newer, older]);
    expect(plan?.exercises).toEqual([lesson.exercises[1]]);
  });

  it('stops repeating corrected errors and falls back to mastered lessons', () => {
    const lesson = lessons[0];
    const older = attempt(lesson.id, '2026-10-18T10:00:00.000Z', [1]);
    const newer = attempt(lesson.id, '2026-10-19T10:00:00.000Z', [], 1);
    const plan = reviewPlan([older, newer]);
    expect(plan?.exercises).toEqual(lesson.exercises.slice(0, 6));
  });

  it('ignores synthetic review indices and invalid mistake indices', () => {
    const lesson = lessons[0];
    const passed = attempt(lesson.id, '2026-10-18T10:00:00.000Z', [], 1);
    const invalid = attempt(lesson.id, '2026-10-19T10:00:00.000Z', [999], 1);
    const review = attempt('review', '2026-10-20T10:00:00.000Z', [0]);
    expect(reviewPlan([passed, invalid, review])?.exercises).toEqual(lesson.exercises.slice(0, 6));
  });

  it('returns null when no lesson has been attempted', () => {
    expect(reviewPlan([])).toBeNull();
  });
});
