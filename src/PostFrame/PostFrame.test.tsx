import { render, screen } from '@testing-library/react';

import { PostFrame } from './PostFrame';
import { PostFrameLayout } from './PostFrameLayout';
import { resolvePostFrameView } from './resolvePostFrameView';

const POST = { width: 1080, height: 1350 };
const AVATAR = 'https://example.test/profile.png';
const IMAGE = 'https://example.test/post.png';
const LABELS = { avatar: 'Profile photo', image: 'Post image' };

describe('resolvePostFrameView', () => {
  it('with a 1080x1350 image, keeps the 1080:1350 box', () => {
    const view = resolvePostFrameView(POST.width, POST.height, 'kizombaunion', AVATAR);

    expect(view.aspectRatio).toBe(POST.width / POST.height);
  });

  it('with an unusable size, falls back to a square box', () => {
    const view = resolvePostFrameView(0, Number.NaN, 'kizombaunion', AVATAR);

    expect(view.aspectRatio).toBe(1);
  });

  it('without an avatar, shows the upper-case first letter of the profile name', () => {
    const view = resolvePostFrameView(POST.width, POST.height, '  kizombaunion', null);

    expect(view).toMatchObject({ showAvatarImage: false, initial: 'K' });
  });

  it('with an avatar, shows the avatar image', () => {
    const view = resolvePostFrameView(POST.width, POST.height, 'kizombaunion', AVATAR);

    expect(view.showAvatarImage).toBe(true);
  });
});

describe('PostFrame', () => {
  it('with an actions slot, renders the actions inside the frame beside the caption', () => {
    render(
      <PostFrame
        actions={<button data-testid="copy-open">Copy</button>}
        avatarUri={AVATAR}
        caption="Save the date"
        imageHeight={POST.height}
        imageUri={IMAGE}
        imageWidth={POST.width}
        labels={LABELS}
        layout={PostFrameLayout.Beside}
        profileName="kizombaunion"
        testID="post"
      />,
    );

    const actions = screen.getByTestId('copy-open');

    expect(screen.getByTestId('post-aside').contains(actions)).toBe(true);
    expect(screen.getByTestId('post-caption').textContent).toBe('Save the date');
  });

  it('without a caption or image, renders no caption node and no image', () => {
    render(<PostFrame imageHeight={POST.height} imageWidth={POST.width} labels={LABELS} profileName="kizombaunion" testID="post" />);

    const caption = screen.queryByTestId('post-caption');

    expect(caption).toBeNull();
    expect(screen.queryByTestId('post-image')).toBeNull();
    expect(screen.getByTestId('post-initial').textContent).toBe('K');
  });
});
