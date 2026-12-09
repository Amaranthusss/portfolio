export interface RichTextImageProps {
  image: {
    id?: string;
    url: string;
    width?: number;
    height?: number;
    filename?: string;
  };
  altText: string;
  ariaLabel?: string;
  caption?: string;
  maxWidth?: number;
  maxHeight?: number;
  alignment?: 'left' | 'center' | 'right';
  captionAlignment?: 'left' | 'center' | 'right';
  darkModeSrc?: {
    id?: string;
    url: string;
    width?: number;
    height?: number;
    filename?: string;
  };
  loading?: 'lazy' | 'eager';
}

export interface RichTextImagePreviewProps {
  image?: RichTextImageProps['image'];
  altText?: string;
  ariaLabel?: string;
  caption?: string;
  maxWidth?: number;
  maxHeight?: number;
  alignment?: 'left' | 'center' | 'right';
  captionAlignment?: 'left' | 'center' | 'right';
  darkModeSrc?: RichTextImageProps['darkModeSrc'];
  loading?: 'lazy' | 'eager';
}

export interface RichTextImageBlockData {
  image: {
    id?: string;
    url: string;
    width?: number;
    height?: number;
    filename?: string;
  } | null;
  altText?: string;
  ariaLabel?: string | null;
  caption?: string | null;
  maxWidth?: number | null;
  maxHeight?: number | null;
  alignment?: 'left' | 'center' | 'right' | null;
  captionAlignment?: 'left' | 'center' | 'right' | null;
  darkModeSrc?: {
    id?: string;
    url: string;
    width?: number;
    height?: number;
    filename?: string;
  } | null;
  loading?: 'lazy' | 'eager' | null;
}
