import { lessons, type Lesson, type Exercise } from './content';
import { progress, type StudyEvent } from './domain';

/**
 * Review only mistakes from the most recent attempt at each lesson.
 * Corrected answers must not remain in the error queue forever.
 * Ignore synthetic review sessions, whose indices do not map to a source lesson.
 */
export type ReviewSkill = 'all' | Exercise['kind'];
export function reviewPlan(events: StudyEvent[], skill:ReviewSkill='all'): Lesson | null {
  const p = progress(events);
  const latest = new Map<string, Extract<StudyEvent, { kind: 'lesson' }>>();

  // progress() returns attempts in chronological order, with stable ID tie-breaking.
  for (const attempt of p.attempts) {
    if (attempt.lesson !== 'review') latest.set(attempt.lesson, attempt);
  }

  const exercises = lessons.flatMap(lesson => {
    const mistakes = new Set(latest.get(lesson.id)?.mistakes ?? []);
    return lesson.exercises.filter((exercise, index) => mistakes.has(index) && (skill==='all'||exercise.kind===skill));
  }).slice(0, 8);

  if (!exercises.length) {
    exercises.push(
      ...lessons
        .filter(lesson => p.completed.includes(lesson.id))
        .flatMap(lesson => lesson.exercises.filter(exercise => skill==='all'||exercise.kind===skill))
        .slice(0, 6)
    );
  }

  if (!exercises.length) return null;

  return {
    id: 'review',
    level: 'A1',
    title: skill==='all'?'Повторение и работа над ошибками':'Тренировка навыка',
    description: 'Закрепим сложные места',
    explanation: 'Эти задания выбраны из твоих последних ошибок. Если ошибок пока нет — повторяем освоенные темы. Ошибка не мешает учиться: прочитай подсказку и попробуй снова.',
    words: [],
    exercises,
  };
}
