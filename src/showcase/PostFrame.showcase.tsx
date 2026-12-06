import React from 'react';

import { StyleSheet, View } from 'react-native';

import { Button } from '@dloizides/ui-buttons';
import { FeedbackUiProvider } from '@dloizides/ui-feedback';
import { SplitLayout, SplitPanes } from '@dloizides/ui-layout';

import { PostFrame } from '../PostFrame/PostFrame';
import { PostCaption } from '../PostFrame/PostCaption';

import type { FeedbackTheme } from '@dloizides/ui-feedback';

const GAP = 16;
const PHONE_WIDTH = 320;
const WIDE_WIDTH = 760;
const BESIDE_FRAME_WIDTH = 360;
const CAPTION_LINES = 3;
const SAMPLE_URI = 'https://ui.dloizides.com/favicon.png';
const POST = { width: 1080, height: 1350 };
const LABELS = { avatar: 'showcase.postFrame.avatar', image: 'showcase.postFrame.image' };
const CAPTION = 'showcase.postFrame.caption';
const noop = (): void => undefined;

const styles = StyleSheet.create({
  column: { gap: GAP, width: '100%' },
  phone: { gap: GAP, width: PHONE_WIDTH, maxWidth: '100%' },
  wide: { width: WIDE_WIDTH, maxWidth: '100%' },
});

const CopyAction = (): React.ReactElement => (
  <Button accessibilityHint="showcase.postFrame.copyHint" accessibilityLabel="showcase.postFrame.copy" autoLoading={false} label="showcase.postFrame.copy" testID="post-frame-copy" onPress={noop} />
);

export interface PostFrameShowcaseProps {
  theme: FeedbackTheme;
}

/** Showcase story: a stacked phone post with a cut caption, and a wide post with PostCaption beside it via SplitPanes. */
export const PostFrameShowcase = ({ theme }: PostFrameShowcaseProps): React.ReactElement => (
  <FeedbackUiProvider t={(key) => key} theme={theme}>
    <View style={styles.column}>
      <View style={styles.phone}>
        <PostFrame imageHeight={POST.height} imageUri={SAMPLE_URI} imageWidth={POST.width} labels={LABELS} profileName="profile.name" testID="post-frame-stacked" />
        <PostCaption actions={<CopyAction />} caption={CAPTION} captionLines={CAPTION_LINES} testID="post-frame-stacked-caption" />
      </View>
      <View style={styles.wide}>
        <SplitPanes
          end={<PostCaption actions={<CopyAction />} caption={CAPTION} testID="post-frame-beside-caption" />}
          layout={SplitLayout.Side}
          start={<PostFrame avatarUri={SAMPLE_URI} imageHeight={POST.height} imageUri={SAMPLE_URI} imageWidth={POST.width} labels={LABELS} profileName="profile.name" testID="post-frame-beside" />}
          startWidth={BESIDE_FRAME_WIDTH}
          testID="post-frame-beside-split"
        />
      </View>
    </View>
  </FeedbackUiProvider>
);
