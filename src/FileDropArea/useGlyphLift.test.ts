import { renderHook } from '@testing-library/react';
import { Animated } from 'react-native';

import { useGlyphLift } from './useGlyphLift';

describe('useGlyphLift', () => {
  afterEach(() => { jest.restoreAllMocks(); });

  it('while dragged over with motion allowed, starts the lift loop', () => {
    const loop = jest.spyOn(Animated, 'loop');

    renderHook(() => useGlyphLift(true, false));

    expect(loop).toHaveBeenCalledTimes(1);
  });

  it('with reduced motion, holds the glyph still', () => {
    const loop = jest.spyOn(Animated, 'loop');

    renderHook(() => useGlyphLift(true, true));

    expect(loop).not.toHaveBeenCalled();
  });

  it('at rest, holds the glyph still', () => {
    const loop = jest.spyOn(Animated, 'loop');

    renderHook(() => useGlyphLift(false, false));

    expect(loop).not.toHaveBeenCalled();
  });
});
