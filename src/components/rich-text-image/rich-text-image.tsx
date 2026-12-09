'use client';
import Image from 'next/image';

import { useThemeHandler } from '@/hooks/useThemeHandler';

import type { RichTextImageProps } from './rich-text-image.interface';
import type { CSSProperties } from 'react';
import type { Theme } from '@/constants/Theme';

import styles from './rich-text-image.module.scss';

export function RichTextImage({
  image,
  altText,
  caption,
  maxWidth,
  ariaLabel,
  maxHeight,
  darkModeSrc,
  alignment = 'center',
  captionAlignment = 'center',
  loading = 'eager',
}: RichTextImageProps): React.ReactElement {
  const { getTheme } = useThemeHandler();
  const theme: Theme = getTheme();

  const shouldUseDarkMode: boolean = theme === 'dark';

  const imageSrc: RichTextImageProps['image'] =
    shouldUseDarkMode && darkModeSrc != null ? darkModeSrc : image;

  const imageWidth: number = imageSrc.width || 1200;
  const imageHeight: number = imageSrc.height || 600;
  const aspectRatio: number = imageWidth / imageHeight;

  let displayWidth: number = imageWidth;
  let displayHeight: number = imageHeight;

  if (maxWidth != null && maxHeight == null) {
    displayWidth = maxWidth;
    displayHeight = Math.round(maxWidth / aspectRatio);
  } else if (maxHeight != null && maxWidth == null) {
    displayHeight = maxHeight;
    displayWidth = Math.round(maxHeight * aspectRatio);
  } else if (maxWidth != null && maxHeight != null) {
    displayWidth = maxWidth;
    displayHeight = maxHeight;
  }

  const imageContainerStyle: CSSProperties = {
    maxWidth: maxWidth ? `${maxWidth}px` : undefined,
    maxHeight: maxHeight ? `${maxHeight}px` : undefined,
  };

  const imageStyle: CSSProperties = {
    aspectRatio,
  };

  let imageSizes: string = '';

  if (maxWidth != null) {
    imageSizes = `(max-width: 640px) 100vw, ${maxWidth}px`;
  } else if (maxHeight != null) {
    const estimatedWidth: number = Math.round(maxHeight * aspectRatio);

    imageSizes = `(max-width: 640px) 100vw, ${estimatedWidth}px`;
  } else {
    imageSizes = '(max-width: 640px) 100vw, (max-width: 1024px) 90vw, 100vw';
  }

  return (
    <figure className={`${styles.figure} ${styles[alignment]}`}>
      <div className={styles.imageWrapper} style={imageContainerStyle}>
        <div className={styles.imageContainer}>
          <div style={imageStyle} className={styles.image}>
            <Image
              src={imageSrc.url}
              alt={altText}
              aria-label={ariaLabel || altText}
              width={displayWidth}
              height={displayHeight}
              quality={100}
              loading={loading}
              style={{
                width: '100%',
                height: 'auto',
                display: 'block',
              }}
              sizes={imageSizes}
            />
          </div>
        </div>

        {caption && (
          <figcaption
            className={`${styles.caption} ${styles[captionAlignment]}`}
          >
            {caption}
          </figcaption>
        )}
      </div>
    </figure>
  );
}
