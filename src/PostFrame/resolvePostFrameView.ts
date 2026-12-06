export interface PostFrameView {
  aspectRatio: number;
  showAvatarImage: boolean;
  initial: string;
}

const SQUARE = 1;

const isUsableSize = (value: number): boolean => Number.isFinite(value) && value > 0;

/** The image box keeps the post's true width:height; without an avatar the header shows the name's first letter. */
export function resolvePostFrameView(width: number, height: number, profileName: string, avatarUri?: string | null): PostFrameView {
  const aspectRatio = isUsableSize(width) && isUsableSize(height) ? width / height : SQUARE;
  const showAvatarImage = avatarUri !== undefined && avatarUri !== null && avatarUri !== '';
  return { aspectRatio, showAvatarImage, initial: profileName.trim().charAt(0).toUpperCase() };
}
