import { useEffect, useRef } from 'react';
import type { RefObject } from 'react';

/** Web: a focused control inside the host loses focus when `busy` turns it off; gives it back when `busy` ends, unless focus went elsewhere. */
export function useKeepFocus(host: RefObject<unknown>, busy: boolean): void {
  const held = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (typeof document === 'undefined') return undefined;
    const remember = ({ target }: FocusEvent): void => {
      const root = host.current;
      held.current = root instanceof HTMLElement && target instanceof HTMLElement && root.contains(target) ? target : null;
    };
    document.addEventListener('focusin', remember);
    return () => document.removeEventListener('focusin', remember);
  }, [host]);

  useEffect(() => {
    if (busy || typeof document === 'undefined') return;
    const active = document.activeElement;
    if (active === null || active === document.body) held.current?.focus({ preventScroll: true });
  }, [busy]);
}
