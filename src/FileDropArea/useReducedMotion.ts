import { useEffect, useState } from 'react';

import { AccessibilityInfo } from 'react-native';

interface Subscription {
  remove: () => void;
}

/** True while the device or browser asks for reduced motion; false until it has answered. */
export function useReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    let live = true;
    AccessibilityInfo.isReduceMotionEnabled().then((on) => { if (live) setReduced(on); }, () => undefined);
    const subscription: Subscription | undefined = AccessibilityInfo.addEventListener('reduceMotionChanged', setReduced);
    return () => {
      live = false;
      subscription?.remove();
    };
  }, []);

  return reduced;
}
