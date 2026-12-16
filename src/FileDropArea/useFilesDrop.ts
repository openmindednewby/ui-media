import { useEffect, useState } from 'react';
import type { RefObject } from 'react';

import { allFiles } from './fileAccept';
import { pastedText } from './pastedText';

export interface FilesDropOptions {
  offer: (files: File[]) => void;
  offerText?: (text: string) => void;
  busy?: boolean;
}

function asElement(node: unknown): HTMLElement | null {
  const el = node as HTMLElement | null;
  return el !== null && typeof el.addEventListener === 'function' ? el : null;
}

/** Web: offers every file dropped on the host or pasted anywhere on the page, and pasted page text to `offerText`; nothing while `busy`. True while a drag is over. */
export function useFilesDrop(host: RefObject<unknown>, { offer, offerText, busy = false }: FilesDropOptions): boolean {
  const [dragging, setDragging] = useState(false);

  useEffect(() => {
    const el = asElement(host.current);
    if (el === null || typeof document === 'undefined') return undefined;
    const over = (event: DragEvent): void => {
      event.preventDefault();
      if (busy && event.dataTransfer !== null) event.dataTransfer.dropEffect = 'none';
      setDragging(!busy);
    };
    const leave = (): void => setDragging(false);
    const drop = (event: DragEvent): void => {
      event.preventDefault();
      setDragging(false);
      const files = allFiles(event.dataTransfer?.files);
      if (files.length > 0 && !busy) offer(files);
    };
    const paste = (event: ClipboardEvent): void => {
      const files = allFiles(event.clipboardData?.files);
      if (files.length === 0) {
        const data = event.clipboardData;
        const text = pastedText({ target: event.target, text: typeof data?.getData === 'function' ? data.getData('text/plain') : '' });
        if (text !== '' && !busy) offerText?.(text);
        return;
      }
      event.preventDefault();
      if (!busy) offer(files);
    };
    el.addEventListener('dragover', over);
    el.addEventListener('dragleave', leave);
    el.addEventListener('drop', drop);
    document.addEventListener('paste', paste);
    return () => {
      el.removeEventListener('dragover', over);
      el.removeEventListener('dragleave', leave);
      el.removeEventListener('drop', drop);
      document.removeEventListener('paste', paste);
    };
  }, [host, offer, offerText, busy]);

  return dragging && !busy;
}
