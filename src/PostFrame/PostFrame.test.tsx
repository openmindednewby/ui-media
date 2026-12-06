import { render, screen } from '@testing-library/react';

import { PostCaption } from './PostCaption';
import { PostFrame } from './PostFrame';
import { resolvePostFrameView } from './resolvePostFrameView';

const POST = { width: 1080, height: 1350 };
const AVATAR = 'https://example.test/profile.png';
const LABELS = { avatar: 'Profile photo', image: 'Post image' };
const PROFILE = 'sample.profile';

describe('resolvePostFrameView', () => {
  it('with a 1080x1350 image, keeps the 1080:1350 box', () => {
    const view = resolvePostFrameView(POST.width, POST.height, PROFILE, AVATAR);

    expect(view.aspectRatio).toBe(POST.width / POST.height);
  });

  it('with an unusable size, falls back to a square box', () => {
    const view = resolvePostFrameView(0, Number.NaN, PROFILE, AVATAR);

    expect(view.aspectRatio).toBe(1);
  });

  it('without an avatar, shows the upper-case first letter of the profile name', () => {
    const view = resolvePostFrameView(POST.width, POST.height, `  ${PROFILE}`, null);

    expect(view).toMatchObject({ showAvatarImage: false, initial: 'S' });
  });

  it('with an avatar, shows the avatar image', () => {
    const view = resolvePostFrameView(POST.width, POST.height, PROFILE, AVATAR);

    expect(view.showAvatarImage).toBe(true);
  });
});

describe('PostFrame', () => {
  it('without an image or avatar, renders no image and the profile initial', () => {
    render(<PostFrame imageHeight={POST.height} imageWidth={POST.width} labels={LABELS} profileName={PROFILE} testID="post" />);

    const image = screen.queryByTestId('post-image');

    expect(image).toBeNull();
    expect(screen.getByTestId('post-initial').textContent).toBe('S');
  });
});

describe('PostCaption', () => {
  it('with a caption and an actions slot, renders the actions inside the caption block', () => {
    render(<PostCaption actions={<button data-testid="copy-open">Copy</button>} caption="Save the date" testID="caption" />);

    const actions = screen.getByTestId('copy-open');

    expect(screen.getByTestId('caption').contains(actions)).toBe(true);
    expect(screen.getByTestId('caption-text').textContent).toBe('Save the date');
  });

  it('with an empty caption, renders no caption text', () => {
    render(<PostCaption caption="" testID="caption" />);

    const text = screen.queryByTestId('caption-text');

    expect(text).toBeNull();
  });
});
