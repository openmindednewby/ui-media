import { useCallback } from 'react';
import type { RefObject } from 'react';

import { firstFile } from './fileAccept';
import { useFilesDrop } from './useFilesDrop';

/** Web: offers a file dropped on the host or pasted anywhere on the page, and pasted page text to `offerText`; true while a drag is over. */
export function useFileDrop(host: RefObject<unknown>, offer: (file: File) => void, offerText?: (text: string) => void): boolean {
  const offerFirst = useCallback((files: File[]): void => {
    const file = firstFile(files);
    if (file !== null) offer(file);
  }, [offer]);

  return useFilesDrop(host, { offer: offerFirst, offerText });
}
