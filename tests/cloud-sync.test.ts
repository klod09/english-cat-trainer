import {beforeEach, afterEach, describe, expect, it, vi} from 'vitest';
import type {StudyEvent} from '../src/lib/domain';

const mocks = vi.hoisted(() => ({
  getUser: vi.fn(), from: vi.fn(), upsert: vi.fn(), range: vi.fn(),
  readEvents: vi.fn(), saveEvents: vi.fn(),
}));
vi.mock('@supabase/supabase-js', () => ({createClient: () => ({
  auth: {getUser: mocks.getUser}, from: mocks.from,
})}));
vi.mock('../src/lib/storage', () => ({
  readEvents: mocks.readEvents, saveEvents: mocks.saveEvents, cachedSource: vi.fn(),
}));

const user = 'learner-one';
function event(owner = user): StudyEvent {
  return {id: crypto.randomUUID(), user: owner, at: '2026-10-19T10:00:00.000Z',
    kind: 'settings', name: 'Рыжик', goal: 30, theme: 'light', sound: true, motion: true};
}
let sync: typeof import('../src/lib/cloud').sync;
beforeEach(async () => {
  vi.resetModules();
  vi.resetAllMocks();
  vi.stubEnv('VITE_SUPABASE_URL', 'https://example.supabase.co');
  vi.stubEnv('VITE_SUPABASE_PUBLISHABLE_KEY', 'test-publishable-key');
  vi.stubGlobal('navigator', {onLine: true});
  mocks.getUser.mockResolvedValue({data: {user: {id: user}}, error: null});
  mocks.readEvents.mockResolvedValue([]);
  mocks.saveEvents.mockResolvedValue(undefined);
  mocks.upsert.mockResolvedValue({error: null});
  mocks.range.mockResolvedValue({data: [], error: null});
  mocks.from.mockImplementation(() => ({
    upsert: mocks.upsert,
    select: (columns: string) => {
      expect(columns).toBe('event');
      return {eq: (column: string, owner: string) => {
        expect(column).toBe('user_id'); expect(owner).toBe(user);
        return {order: (column: string) => {
          expect(column).toBe('id'); return {range: mocks.range};
        }};
      }};
    },
  }));
  ({sync} = await import('../src/lib/cloud'));
});
afterEach(() => {vi.unstubAllEnvs(); vi.unstubAllGlobals();});

describe('Синхронизация журнала', () => {
  it('не обращается к облаку и не меняет локальные данные офлайн', async () => {
    vi.stubGlobal('navigator', {onLine: false});
    await sync(user);
    expect(mocks.getUser).not.toHaveBeenCalled();
    expect(mocks.readEvents).not.toHaveBeenCalled();
    expect(mocks.saveEvents).not.toHaveBeenCalled();
  });

  it('работает локально при отсутствии настройки облака', async () => {
    vi.stubEnv('VITE_SUPABASE_URL', ''); vi.resetModules();
    const local = await import('../src/lib/cloud');
    await local.sync(user);
    expect(mocks.getUser).not.toHaveBeenCalled();
  });

  it.each(['expired', 'another-user'])('отклоняет сессию %s до чтения и отправки данных', async reason => {
    mocks.getUser.mockResolvedValue({data: {user: reason === 'expired' ? null : {id: 'other'}},
      error: reason === 'expired' ? new Error('expired') : null});
    await expect(sync(user)).rejects.toThrow('войдите повторно');
    expect(mocks.readEvents).not.toHaveBeenCalled();
    expect(mocks.from).not.toHaveBeenCalled();
  });

  it('отправляет большой журнал порциями и загружает все страницы', async () => {
    const local = Array.from({length: 205}, () => event());
    const remote = Array.from({length: 1001}, () => ({event: event()}));
    mocks.readEvents.mockResolvedValue(local);
    mocks.range.mockImplementation(async (start: number, end: number) => ({
      data: remote.slice(start, end + 1), error: null,
    }));
    await sync(user);
    expect(mocks.upsert.mock.calls.map(([rows]) => rows.length)).toEqual([100, 100, 5]);
    expect(mocks.upsert.mock.calls.flatMap(([rows]) => rows)).toEqual(
      local.map(event => ({id: event.id, user_id: user, event})));
    for (const [, options] of mocks.upsert.mock.calls) {
      expect(options).toEqual({onConflict: 'id', ignoreDuplicates: true});
    }
    expect(mocks.range.mock.calls).toEqual([[0, 499], [500, 999], [1000, 1499]]);
    expect(mocks.saveEvents.mock.calls.flatMap(([events]) => events)).toEqual(remote.map(row => row.event));
  });

  it('после полной последней страницы проверяет окончание журнала', async () => {
    mocks.range.mockResolvedValueOnce({data: Array.from({length: 500}, () => ({event: event()})), error: null});
    await sync(user);
    expect(mocks.range.mock.calls).toEqual([[0, 499], [500, 999]]);
  });

  it('выполняет одновременные запросы последовательно и дочитывает новые события', async () => {
    let release!: () => void;
    const firstEvent = event(), newEvent = event();
    const reading = new Promise(resolve => {release = () => resolve([firstEvent]);});
    mocks.readEvents.mockReturnValueOnce(reading).mockResolvedValueOnce([firstEvent, newEvent]);
    const first = sync(user), second = sync(user);
    expect(second).toBe(first);
    await vi.waitFor(() => expect(mocks.readEvents).toHaveBeenCalled());
    expect(mocks.getUser).toHaveBeenCalledTimes(1);
    expect(mocks.upsert).not.toHaveBeenCalled();
    release();
    await Promise.all([first, second]);
    expect(mocks.getUser).toHaveBeenCalledTimes(2);
    expect(mocks.readEvents).toHaveBeenCalledTimes(2);
    expect(mocks.upsert.mock.calls.map(([rows]) => rows.map((row: {id: string}) => row.id)))
      .toEqual([[firstEvent.id], [firstEvent.id, newEvent.id]]);
  });

  it('повторяет неизменяемые записи после обрыва отправки без потери локального журнала', async () => {
    const local = Array.from({length: 105}, () => event());
    mocks.readEvents.mockResolvedValue(local);
    mocks.upsert.mockResolvedValueOnce({error: null}).mockResolvedValueOnce({error: new Error('network')});
    await expect(sync(user)).rejects.toThrow('network');
    expect(mocks.range).not.toHaveBeenCalled();
    expect(mocks.saveEvents).not.toHaveBeenCalled();
    await sync(user);
    expect(mocks.upsert.mock.calls.map(([rows]) => rows.length)).toEqual([100, 5, 100, 5]);
  });

  it('возвращает ошибку чтения и разрешает следующий запуск', async () => {
    mocks.range.mockResolvedValueOnce({data: null, error: new Error('network')});
    await expect(sync(user)).rejects.toThrow('network');
    await expect(sync(user)).resolves.toBeUndefined();
    expect(mocks.getUser).toHaveBeenCalledTimes(2);
  });

  it('передаёт общую ошибку всем ожидающим и освобождает следующий запуск', async () => {
    let reject!: (error: Error) => void;
    mocks.readEvents.mockReturnValueOnce(new Promise((_, fail) => {reject = fail;}));
    const results = Promise.allSettled([sync(user), sync(user)]);
    await vi.waitFor(() => expect(mocks.readEvents).toHaveBeenCalled());
    reject(new Error('local storage unavailable'));
    const settled = await results;
    expect(settled.map(result => result.status)).toEqual(['rejected', 'rejected']);
    for (const result of settled) {
      if (result.status === 'rejected') expect(result.reason.message).toBe('local storage unavailable');
    }
    await expect(sync(user)).resolves.toBeUndefined();
    expect(mocks.getUser).toHaveBeenCalledTimes(2);
  });

  it('отправляет накопленный прогресс после возвращения сети', async () => {
    const local = event(); mocks.readEvents.mockResolvedValue([local]);
    vi.stubGlobal('navigator', {onLine: false});
    await sync(user);
    vi.stubGlobal('navigator', {onLine: true});
    await sync(user);
    expect(mocks.upsert).toHaveBeenCalledExactlyOnceWith(
      [{id: local.id, user_id: user, event: local}], {onConflict: 'id', ignoreDuplicates: true});
  });

  it('после успешного запуска заново читает журнал с новыми событиями', async () => {
    const first = event(), second = event();
    mocks.readEvents.mockResolvedValueOnce([first]).mockResolvedValueOnce([first, second]);
    await sync(user); await sync(user);
    expect(mocks.upsert.mock.calls.map(([rows]) => rows.map((row: {id: string}) => row.id)))
      .toEqual([[first.id], [first.id, second.id]]);
  });

  it('не сохраняет страницу, содержащую чужое событие', async () => {
    mocks.range.mockResolvedValueOnce({data: [{event: event()}, {event: event('other')}], error: null});
    await expect(sync(user)).rejects.toThrow('Неверный владелец');
    expect(mocks.saveEvents).not.toHaveBeenCalled();
  });

  it('не сохраняет страницу с повреждённым событием', async () => {
    mocks.range.mockResolvedValueOnce({data: [{event: event()}, {event: {kind: 'settings'}}], error: null});
    await expect(sync(user)).rejects.toThrow();
    expect(mocks.saveEvents).not.toHaveBeenCalled();
  });

  it('передаёт конфликт локального хранилища вызывающему коду', async () => {
    mocks.range.mockResolvedValueOnce({data: [{event: event()}], error: null});
    mocks.saveEvents.mockRejectedValueOnce(new Error('Конфликт неизменяемой записи'));
    await expect(sync(user)).rejects.toThrow('Конфликт неизменяемой записи');
  });
});
