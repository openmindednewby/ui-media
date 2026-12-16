function openDialog(accept: string, multiple: boolean): Promise<File[]> {
  if (typeof document === 'undefined') return Promise.resolve([]);
  return new Promise((resolve) => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = accept;
    input.multiple = multiple;
    input.addEventListener('change', () => resolve(Array.from(input.files ?? [])), { once: true });
    input.addEventListener('cancel', () => resolve([]), { once: true });
    input.click();
  });
}

/**
 * Opens the browser's file dialog for ONE file of any type matching `accept`.
 * Resolves `null` on cancel, and where there is no DOM (native).
 */
export async function pickWebFile(accept: string): Promise<File | null> {
  const [file] = await openDialog(accept, false);
  return file ?? null;
}

/** Opens the browser's file dialog for any number of files matching `accept`; empty on cancel and where there is no DOM (native). */
export function pickWebFiles(accept: string): Promise<File[]> {
  return openDialog(accept, true);
}
