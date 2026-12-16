import { useEffect } from 'react';
import type { RefObject } from 'react';

interface FocusableHost {
  querySelector?: (selector: string) => { focus?: () => void } | null;
}

/** Web: focuses the drop area's Choose button on mount when `enabled`. */
export function useFocusChoose(host: RefObject<unknown>, testID: string, enabled: boolean): void {
  useEffect(() => {
    if (!enabled) return;
    const node = host.current as FocusableHost | null;
    node?.querySelector?.(`[data-testid="${testID}-zone-choose"]`)?.focus?.();
  }, [enabled, host, testID]);
}
