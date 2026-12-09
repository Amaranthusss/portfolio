import { RichTextImage } from './rich-text-image';

import type { RichTextImageBlockData } from './rich-text-image.interface';
import type { SerializedBlockNode } from '@payloadcms/richtext-lexical';
import type { RichTextImageProps } from './rich-text-image.interface';
import type { JSXConverterArgs } from '@payloadcms/richtext-lexical/react';
import type { JSXConverter } from '@payloadcms/richtext-lexical/react';

export const richTextImageConverter: JSXConverter<
  SerializedBlockNode<RichTextImageBlockData>
> = (args: JSXConverterArgs<SerializedBlockNode<RichTextImageBlockData>>) => {
  const {
    image,
    altText,
    loading,
    caption,
    maxWidth,
    maxHeight,
    ariaLabel,
    alignment,
    darkModeSrc,
    captionAlignment,
  } = args.node.fields;

  if (image == null || typeof altText !== 'string') {
    throw new TypeError('Invalid rich text image block data.');
  }

  if (image.url == null) {
    throw new TypeError('Invalid image data or missing URL.');
  }

  const props: RichTextImageProps = {
    image: {
      id: image.id,
      url: image.url,
      width: image.width,
      height: image.height,
      filename: image.filename,
    },
    altText,
    ariaLabel: ariaLabel || undefined,
    caption: caption || undefined,
    maxWidth: maxWidth || undefined,
    maxHeight: maxHeight || undefined,
    alignment: (alignment || 'center') as 'left' | 'center' | 'right',
    captionAlignment: (captionAlignment || 'center') as
      'left' | 'center' | 'right',
    loading: (loading || 'eager') as 'lazy' | 'eager',
  };

  if (darkModeSrc != null && darkModeSrc.url != null) {
    props.darkModeSrc = {
      id: darkModeSrc.id,
      url: darkModeSrc.url,
      width: darkModeSrc.width,
      height: darkModeSrc.height,
      filename: darkModeSrc.filename,
    };
  }

  return <RichTextImage {...props} />;
};
