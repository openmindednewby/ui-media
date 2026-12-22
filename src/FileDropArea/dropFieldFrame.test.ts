import { dropFieldFrame } from './dropZoneFrame';

import type { FeedbackTheme } from '@dloizides/ui-feedback';

const THEME = {
  colors: { border: 'token-border', background: 'token-background', surface: 'token-surface' },
  palette: { primary: { '50': 'token-tint', '500': 'token-accent' } },
} as unknown as FeedbackTheme;

describe('dropFieldFrame', () => {
  it('at rest, draws a dashed edge in the border colour', () => {
    const frame = dropFieldFrame(THEME, false);

    expect([frame.borderStyle, frame.borderColor, frame.backgroundColor]).toEqual(['dashed', 'token-border', 'token-background']);
  });

  it('while a file is dragged over, draws a solid accent edge on the tint', () => {
    const frame = dropFieldFrame(THEME, true);

    expect([frame.borderStyle, frame.borderColor, frame.backgroundColor]).toEqual(['solid', 'token-accent', 'token-tint']);
  });

  it('with a theme without a tint step, falls back to the surface colour', () => {
    const theme = { ...THEME, palette: { primary: { '500': 'token-accent' } } } as unknown as FeedbackTheme;

    const frame = dropFieldFrame(theme, true);

    expect(frame.backgroundColor).toBe('token-surface');
  });
});
