import { act, fireEvent, render, screen } from '@testing-library/react';
import { Text } from 'react-native';

import type { TextProps } from 'react-native';

import { FileDropArea } from './FileDropArea';
import { FileDropLayout } from './FileDropLayout';
import { FIELD_MIN_WIDTH, fieldDropStyles } from './fieldDropStyles';
import { pickWebFile } from '../pickWebFile/pickWebFile';

jest.mock('../pickWebFile/pickWebFile', () => ({ pickWebFile: jest.fn() }));
jest.mock('react-native', () => {
  const actual = jest.requireActual<typeof import('react-native')>('react-native');
  const react = jest.requireActual<typeof import('react')>('react');
  return { ...actual, Text: jest.fn((props: TextProps) => react.createElement(actual.Text, props)) };
});

const LABELS = {
  prompt: 'Drop a file here',
  dropPrompt: 'Drop to add',
  hint: 'or choose one, PDF, PNG, JPEG',
  choose: 'Choose file',
  chooseHint: 'Opens the file picker',
  paste: 'Paste',
  pasteHint: 'Pastes from the clipboard',
  remove: 'Remove',
  removeHint: 'Removes the file',
  preview: 'Chosen file',
};
const PNG = new File(['x'], 'shot.png', { type: 'image/png' });
const ONE_LINE = 1;
const MIN_WIDTH = 160;
const TOUCH_MIN = 44;

function renderField(): jest.Mock {
  const onFile = jest.fn();
  render(<FileDropArea accept={['image/png']} file={null} labels={LABELS} layout={FileDropLayout.Field} testID="area" onFile={onFile} onReject={jest.fn()} onRemove={jest.fn()} />);
  return onFile;
}

describe('FileDropArea field layout', () => {
  beforeEach(() => {
    jest.mocked(pickWebFile).mockResolvedValue(PNG);
  });

  it('when the field is pressed, picks a file and offers it', async () => {
    const onFile = renderField();

    await act(async () => { fireEvent.click(screen.getByTestId('area-zone-choose')); });

    expect(onFile).toHaveBeenCalledWith(PNG);
  });

  it('when an accepted file is dropped, offers it', () => {
    const onFile = renderField();

    fireEvent.drop(screen.getByTestId('area'), { dataTransfer: { files: [PNG] } });

    expect(onFile).toHaveBeenCalledWith(PNG);
  });

  it('for screen readers, names the field as the choose button with the prompt and hint', () => {
    renderField();

    const field = screen.getByTestId('area-zone-choose');

    expect([field.getAttribute('role'), field.getAttribute('aria-label')]).toEqual(['button', 'Choose file. Drop a file here. or choose one, PDF, PNG, JPEG']);
  });

  it('while a file is dragged over, shows the drop prompt in place of the prompt', () => {
    renderField();

    fireEvent.dragOver(screen.getByTestId('area'), { dataTransfer: { files: [] } });

    expect(screen.getByTestId('area-zone-prompt').textContent).toBe('Drop to add');
  });

  it('with a long prompt, keeps the text on one line with an ellipsis', () => {
    renderField();

    const props = (Text as unknown as jest.Mock<unknown, [TextProps]>).mock.calls.map(([p]) => p).find((p) => p.testID === 'area-zone-prompt');

    expect([props?.numberOfLines, props?.ellipsizeMode]).toEqual([ONE_LINE, 'tail']);
  });

  it('at narrow widths, keeps a minimum width and a 44px hit box', () => {
    const field = fieldDropStyles.field;

    expect([FIELD_MIN_WIDTH, field.minWidth, field.minHeight]).toEqual([MIN_WIDTH, MIN_WIDTH, TOUCH_MIN]);
  });
});
