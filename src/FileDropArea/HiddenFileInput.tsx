import React from 'react';
import type { ChangeEvent } from 'react';

import { Platform } from 'react-native';

import { firstFile } from './fileAccept';

export interface HiddenFileInputProps {
  accept: readonly string[];
  onFile: (file: File) => void;
  testID: string;
}

/** Web: an always-mounted hidden single-file input, so tours and tests can set a file; native renders nothing. */
export const HiddenFileInput = ({ accept, onFile, testID }: HiddenFileInputProps): React.ReactElement | null => {
  if (Platform.OS !== 'web') return null;

  const change = (event: ChangeEvent<HTMLInputElement>): void => {
    const input = event.currentTarget;
    const file = firstFile(input.files);
    input.value = '';
    if (file !== null) onFile(file);
  };

  return <input hidden accept={accept.join(',')} aria-hidden data-testid={testID} tabIndex={-1} type="file" onChange={change} />;
};
