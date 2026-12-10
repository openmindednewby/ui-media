import { render, screen } from '@testing-library/react';

import { PhoneFrame } from './PhoneFrame';
import { PHONE_FRAME_MIN_WIDTH, PHONE_FRAME_WIDTH, resolvePhoneFrameSize } from './resolvePhoneFrameSize';

const LABEL = 'Applicant screen preview';
const HINT = 'Shows the screen the applicant is on';

describe('resolvePhoneFrameSize', () => {
  it('with 240 px, keeps 240 px and a 456 px phone height', () => {
    const width = 240;

    const size = resolvePhoneFrameSize(width);

    expect(size).toEqual({ width: 240, minHeight: 456 });
  });

  it('with a width under the minimum, raises it to the minimum', () => {
    const width = 90;

    const size = resolvePhoneFrameSize(width);

    expect(size.width).toBe(PHONE_FRAME_MIN_WIDTH);
  });

  it('with an unusable width, falls back to the default width', () => {
    const width = Number.NaN;

    const size = resolvePhoneFrameSize(width);

    expect(size.width).toBe(PHONE_FRAME_WIDTH);
  });
});

describe('PhoneFrame', () => {
  it('with a label, hint and child, names the frame and shows the child', () => {
    const child = <span data-testid="phone-child">screen</span>;

    render(<PhoneFrame accessibilityHint={HINT} accessibilityLabel={LABEL} testID="phone">{child}</PhoneFrame>);

    expect([screen.getByTestId('phone').getAttribute('aria-label'), screen.queryByTestId('phone-child') !== null]).toEqual([LABEL, true]);
  });
});
