import React, { useMemo } from 'react';

import { Image, StyleSheet, Text, View } from 'react-native';

import { useUi } from '@dloizides/ui-feedback';

import { PostFrameLayout } from './PostFrameLayout';
import { resolvePostFrameView } from './resolvePostFrameView';

export interface PostFrameLabels {
  avatar: string;
  image: string;
}

export interface PostFrameProps {
  /** Account name shown in the header, e.g. the profile handle. */
  profileName: string;
  avatarUri?: string | null;
  imageUri?: string | null;
  /** Image size in pixels; the image box keeps this ratio. */
  imageWidth: number;
  imageHeight: number;
  caption?: string;
  /** Caption lines shown before it is cut; all lines when omitted. */
  captionLines?: number;
  labels: PostFrameLabels;
  /** Actions slot under the caption, e.g. Copy and open. */
  actions?: React.ReactNode;
  layout?: PostFrameLayout;
  testID?: string;
}

const GAP = 12;
const HEADER_GAP = 8;
const HEADER_PADDING = 10;
const AVATAR_SIZE = 32;
const RADIUS = 12;
const BESIDE_FRAME_WIDTH = 360;
const CAPTION_LINE_HEIGHT = 20;
const CAPTION_SIZE = 14;
const NAME_SIZE = 14;

const styles = StyleSheet.create({
  stacked: { gap: GAP, width: '100%' },
  beside: { flexDirection: 'row', alignItems: 'flex-start', gap: GAP, width: '100%' },
  frame: { overflow: 'hidden', borderRadius: RADIUS, borderWidth: 1, width: '100%' },
  besideFrame: { width: BESIDE_FRAME_WIDTH, maxWidth: '50%', flexShrink: 0 },
  header: { flexDirection: 'row', alignItems: 'center', gap: HEADER_GAP, padding: HEADER_PADDING },
  avatar: { width: AVATAR_SIZE, height: AVATAR_SIZE, borderRadius: AVATAR_SIZE / 2, alignItems: 'center', justifyContent: 'center', overflow: 'hidden' },
  name: { fontSize: NAME_SIZE, fontWeight: '700', flexShrink: 1 },
  image: { width: '100%' },
  aside: { flex: 1, minWidth: 0, gap: HEADER_GAP },
  caption: { fontSize: CAPTION_SIZE, lineHeight: CAPTION_LINE_HEIGHT },
});

/** A social post preview: profile header, the post image at its true ratio, its caption and an actions slot. */
export const PostFrame = ({
  profileName,
  avatarUri,
  imageUri,
  imageWidth,
  imageHeight,
  caption,
  captionLines,
  labels,
  actions,
  layout = PostFrameLayout.Stacked,
  testID = 'post-frame',
}: PostFrameProps): React.ReactElement => {
  const { theme } = useUi();
  const view = useMemo(() => resolvePostFrameView(imageWidth, imageHeight, profileName, avatarUri), [imageWidth, imageHeight, profileName, avatarUri]);
  const isBeside = layout === PostFrameLayout.Beside;
  const hasImage = imageUri !== undefined && imageUri !== null && imageUri !== '';
  const hasCaption = caption !== undefined && caption !== '';
  const { colors } = theme;

  return (
    <View style={isBeside ? styles.beside : styles.stacked} testID={testID}>
      <View style={[styles.frame, isBeside ? styles.besideFrame : null, { borderColor: colors.border, backgroundColor: colors.surface }]} testID={`${testID}-frame`}>
        <View style={styles.header}>
          <View style={[styles.avatar, { backgroundColor: colors.border }]}>
            {view.showAvatarImage ? (
              <Image accessibilityLabel={labels.avatar} resizeMode="cover" source={{ uri: avatarUri ?? '' }} style={StyleSheet.absoluteFill} testID={`${testID}-avatar`} />
            ) : (
              <Text style={{ color: colors.text }} testID={`${testID}-initial`}>{view.initial}</Text>
            )}
          </View>
          <Text numberOfLines={1} style={[styles.name, { color: colors.text }]}>{profileName}</Text>
        </View>
        <View style={[styles.image, { aspectRatio: view.aspectRatio, backgroundColor: colors.border }]}>
          {hasImage ? (
            <Image accessibilityLabel={labels.image} resizeMode="cover" source={{ uri: imageUri }} style={StyleSheet.absoluteFill} testID={`${testID}-image`} />
          ) : null}
        </View>
      </View>
      <View style={isBeside ? styles.aside : styles.stacked} testID={`${testID}-aside`}>
        {hasCaption ? (
          <Text selectable numberOfLines={captionLines} style={[styles.caption, { color: colors.text }]} testID={`${testID}-caption`}>
            {caption}
          </Text>
        ) : null}
        {actions}
      </View>
    </View>
  );
};
