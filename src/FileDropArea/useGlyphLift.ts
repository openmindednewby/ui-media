import { useEffect, useRef } from 'react';

import { Animated, Easing, Platform } from 'react-native';

const LIFT = -3;
const HALF_MS = 300;

/** Vertical offset of the upload glyph: bobs up 3 px and back while `active`, still at 0 at rest or with `reduced` motion. */
export function useGlyphLift(active: boolean, reduced: boolean): Animated.Value {
  const offset = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (!active || reduced) {
      offset.setValue(0);
      return undefined;
    }
    const step = (toValue: number): Animated.CompositeAnimation => Animated.timing(offset, { toValue, duration: HALF_MS, easing: Easing.inOut(Easing.ease), useNativeDriver: Platform.OS !== 'web' });
    const bob = Animated.loop(Animated.sequence([step(LIFT), step(0)]));
    bob.start();
    return () => {
      bob.stop();
      offset.setValue(0);
    };
  }, [active, reduced, offset]);

  return offset;
}
