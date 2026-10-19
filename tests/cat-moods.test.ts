import { describe, expect, it } from 'vitest';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { Cat } from '../src/components/Cat';

describe('Ryzhik mascot moods', () => {
  it('keeps the same original cat illustration for all moods', () => {
    for (const mood of ['read', 'listen', 'award', 'cheer','think','write','rest'] as const) {
      const html = renderToStaticMarkup(createElement(Cat, { mood }));
      expect(html).toContain('/cat.svg');
      expect(html).toContain(`data-mood="${mood}"`);
    }
  });
  it('describes accessories in alternative text without duplicate speech', () => {
    const html = renderToStaticMarkup(createElement(Cat, { mood: 'listen' }));
    expect(html).toContain('наушниках');
    expect(html).toContain('aria-hidden="true"');
  });
  it('uses no extra accessory for the default reading pose', () => {
    const html = renderToStaticMarkup(createElement(Cat, {}));
    expect(html).not.toContain('cat-accessory');
  });
});
