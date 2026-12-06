import React, { useMemo } from 'react';

import { Image, StyleSheet, Text, View } from 'react-native';

import { useUi } from '@dloizides/ui-feedback';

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
  labels: PostFrameLabels;
  testID?: string;
}

const HEADER_GAP = 8;
const HEADER_PADDING = 10;
const AVATAR_SIZE = 32;
const RADIUS = 12;
const NAME_SIZE = 14;

const styles = StyleSheet.create({
  frame: { overflow: 'hidden', borderRadius: RADIUS, borderWidth: 1, width: '100%' },
  header: { flexDirection: 'row', alignItems: 'center', gap: HEADER_GAP, padding: HEADER_PADDING },
  avatar: { width: AVATAR_SIZE, height: AVATAR_SIZE, borderRadius: AVATAR_SIZE / 2, alignItems: 'center', justifyContent: 'center', overflow: 'hidden' },
  name: { fontSize: NAME_SIZE, fontWeight: '700', flexShrink: 1 },
  image: { width: '100%' },
});

/** A social post card: profile header and the post image at its true ratio; compose PostCaption beside or under it. */
export const PostFrame = ({
  profileName,
  avatarUri,
  imageUri,
  imageWidth,
  imageHeight,
  labels,
  testID = 'post-frame',
}: PostFrameProps): React.ReactElement => {
  const { theme } = useUi();
  const view = useMemo(() => resolvePostFrameView(imageWidth, imageHeight, profileName, avatarUri), [imageWidth, imageHeight, profileName, avatarUri]);
  const hasImage = imageUri !== undefined && imageUri !== null && imageUri !== '';
  const { colors } = theme;

  return (
    <View style={[styles.frame, { borderColor: colors.border, backgroundColor: colors.surface }]} testID={testID}>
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
  );
};
