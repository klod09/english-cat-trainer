import { lessons, type Lesson } from './content';
import { progress, type StudyEvent } from './domain';

/**
 * Review only mistakes from the most recent attempt at each lesson.
 * Corrected answers must not remain in the error queue forever.
 * Ignore synthetic review sessions, whose indices do not map to a source lesson.
 */
export function reviewPlan(events: StudyEvent[]): Lesson | null {
  const p = progress(events);
  const latest = new Map<string, Extract<StudyEvent, { kind: 'lesson' }>>();

  // progress() returns attempts in chronological order, with stable ID tie-breaking.
  for (const attempt of p.attempts) {
    if (attempt.lesson !== 'review') latest.set(attempt.lesson, attempt);
  }

  const exercises = lessons.flatMap(lesson => {
    const mistakes = new Set(latest.get(lesson.id)?.mistakes ?? []);
    return lesson.exercises.filter((_, index) => mistakes.has(index));
  }).slice(0, 8);

  if (!exercises.length) {
    exercises.push(
      ...lessons
        .filter(lesson => p.completed.includes(lesson.id))
        .flatMap(lesson => lesson.exercises)
        .slice(0, 6)
    );
  }

  if (!exercises.length) return null;

  return {
    id: 'review',
    level: 'A1',
    title: 'Повторение и работа над ошибками',
    description: 'Закрепим сложные места',
    explanation: 'Эти задания выбраны из твоих последних ошибок. Если ошибок пока нет — повторяем освоенные темы. Ошибка не мешает учиться: прочитай подсказку и попробуй снова.',
    words: [],
    exercises,
  };
}
