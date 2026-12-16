import React from 'react';
import type { ChangeEvent } from 'react';

import { Platform } from 'react-native';

import { allFiles } from './fileAccept';

export interface HiddenFileInputProps {
  accept: readonly string[];
  multiple?: boolean;
  onFiles: (files: File[]) => void;
  testID: string;
}

/** Web: an always-mounted hidden file input, for one file or with `multiple` for several, so tours and tests can set a file; native renders nothing. */
export const HiddenFileInput = ({ accept, multiple = false, onFiles, testID }: HiddenFileInputProps): React.ReactElement | null => {
  if (Platform.OS !== 'web') return null;

  const change = (event: ChangeEvent<HTMLInputElement>): void => {
    const input = event.currentTarget;
    const files = allFiles(input.files);
    input.value = '';
    if (files.length > 0) onFiles(files);
  };

  return <input hidden accept={accept.join(',')} aria-hidden data-testid={testID} multiple={multiple} tabIndex={-1} type="file" onChange={change} />;
};
