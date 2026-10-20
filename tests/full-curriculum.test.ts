import { describe, expect, it } from 'vitest';
import { fullCurriculum } from '../src/lib/full-curriculum';
import { lessons, levels } from '../src/lib/content';
import { progress, unlocked, type StudyEvent } from '../src/lib/domain';

describe('Full-length A1-B2 curriculum', () => {
  it('contains 64 distinct topics, 256 staged lessons and 3328 scaffolded/contextual tasks', () => {
    expect(fullCurriculum).toHaveLength(256);
    expect(fullCurriculum.reduce((count, lesson) => count + lesson.exercises.length, 0)).toBe(3328);
    expect(lessons).toHaveLength(320);
    expect(lessons.reduce((count, lesson) => count + lesson.exercises.length, 0)).toBe(3804);
    expect(new Set(lessons.map(lesson => lesson.id)).size).toBe(lessons.length);
  });

  it('provides 64 new staged sessions on each level before the checkpoint', () => {
    for (const level of levels) {
      const block = lessons.filter(lesson => lesson.level === level.id);
      expect(fullCurriculum.filter(lesson => lesson.level === level.id)).toHaveLength(64);
      expect(block.at(-1)?.checkpoint).toBe(true);
      expect(block.filter(lesson => lesson.checkpoint)).toHaveLength(1);
    }
  });

  it('contains valid answers and enough activity variety for every session', () => {
    for (const lesson of fullCurriculum) {
      expect(lesson.exercises).toHaveLength(13);
      expect(new Set(lesson.exercises.map(exercise => exercise.kind))).toEqual(new Set(['choice', 'listen', 'read', 'write','dialogue']));
      for (const exercise of lesson.exercises) {
        expect(exercise.prompt.trim()).not.toBe('');
        expect(exercise.answer.trim()).not.toBe('');
        expect(exercise.explanation.trim()).not.toBe('');
        if (exercise.options) {
          expect(exercise.options).toContain(exercise.answer);
          expect(new Set(exercise.options).size).toBe(exercise.options.length);
        }
        if (exercise.kind === 'listen') expect(exercise.audio).toBeTruthy();
        if (exercise.kind === 'read') expect(exercise.passage).toBeTruthy();
      }
    }
  });

  it('uses full sentence listening and multi-sentence reading in every staged lesson', () => {
    for (const lesson of fullCurriculum) {
      const listening = lesson.exercises.slice(0,10).filter(e => e.kind === 'listen');
      const reading = lesson.exercises.find(e => e.kind === 'read');
      expect(listening).toHaveLength(2);
      for (const e of listening) {
        expect(e.audio?.split(/\s+/).length).toBeGreaterThanOrEqual(3);
        expect(e.options).toContain(e.audio);
        expect(e.options?.length).toBe(3);
      }
      expect(reading?.passage?.split(/[.!?](?:\s|$)/).filter(Boolean).length).toBeGreaterThanOrEqual(4);
      expect(reading?.options).toContain(reading?.answer);
      expect(reading?.passage).toContain(reading?.answer);
    }
  });

  it('preserves legacy completion events and unlocks only the immediately following lesson', () => {
    const legacy: StudyEvent = { id:'00000000-0000-4000-8000-000000000001', user:'learner', at:'2026-10-19T10:00:00.000Z', kind:'lesson', lesson:'a1-greetings', score:1, mistakes:[], seconds:90 };
    const completed = progress([legacy]).completed;
    expect(completed).toContain('a1-greetings');
    expect(unlocked(lessons[1].id,completed)).toBe(true);
    expect(unlocked('a1-check',completed)).toBe(false);
  });
});
