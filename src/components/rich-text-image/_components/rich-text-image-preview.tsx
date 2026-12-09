'use client';
import { Button } from '../../button/button';
import { Icon } from '../../icon/icon';
import Image from 'next/image';

import { useEffect, useRef, useState } from 'react';
import { useTranslations } from 'next-intl';

import { createPortal } from 'react-dom';

import type { RichTextImagePreviewProps } from './rich-text-image-preview.interface';
import type { CSSProperties } from 'react';

import styles from './rich-text-image-preview.module.scss';

const padding = 72;
const topMargin = 72;
const defaultWidth = 1024;
const defaultHeight = 768;

export function RichTextImagePreview({
  isOpen,
  imageUrl,
  imageAlt,
  imageWidth,
  imageHeight,
  imageCaption,
  onClose,
}: RichTextImagePreviewProps): React.ReactElement | null {
  const [isMounted, setIsMounted] = useState<boolean>(false);

  const [previewDimensions, setPreviewDimensions] = useState<{
    width: number;
    height: number;
  }>({ width: 0, height: 0 });

  const t = useTranslations('common.rich-text-image');

  const previewImageRef = useRef<HTMLImageElement | null>(null);
  const modalRef = useRef<HTMLDivElement | null>(null);

  useEffect((): void => {
    setIsMounted(true);
  }, []);

  const calculateDimensions = (): void => {
    const aspectRatio: number = imageWidth / imageHeight;

    const availableWidth: number =
      typeof window !== 'undefined'
        ? window.innerWidth - padding
        : defaultWidth;

    const availableHeight: number =
      typeof window !== 'undefined'
        ? window.innerHeight - padding - topMargin
        : defaultHeight;

    let previewWidth: number = availableWidth;
    let previewHeight: number = previewWidth / aspectRatio;

    if (previewHeight > availableHeight) {
      previewHeight = availableHeight;
      previewWidth = previewHeight * aspectRatio;
    }

    setPreviewDimensions({ width: previewWidth, height: previewHeight });
  };

  useEffect((): void => {
    if (!isOpen) return;
    calculateDimensions();
  }, [isOpen, imageWidth, imageHeight]);

  useEffect((): (() => void) | void => {
    if (!isOpen) return;

    const handleResize = (): void => {
      calculateDimensions();
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('orientationchange', handleResize);

    return (): void => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('orientationchange', handleResize);
    };
  }, [isOpen]);

  useEffect((): (() => void) | void => {
    if (!isOpen) return;

    const handleEscapeKey = (event: KeyboardEvent): void => {
      if (event.key === 'Escape') onClose();
    };

    const handleBackgroundClick = (event: MouseEvent): void => {
      if (event.target === modalRef.current) onClose();
    };

    document.addEventListener('keydown', handleEscapeKey);
    document.body.style.overflow = 'hidden';

    if (modalRef.current) {
      modalRef.current.addEventListener('click', handleBackgroundClick);
    }

    return (): void => {
      document.removeEventListener('keydown', handleEscapeKey);
      document.body.style.overflow = 'unset';

      if (modalRef.current) {
        modalRef.current.removeEventListener('click', handleBackgroundClick);
      }
    };
  }, [isOpen, onClose]);

  if (!isMounted || !isOpen) return null;

  const imageContainerStyle: CSSProperties = {
    width: `${previewDimensions.width}px`,
    height: `${previewDimensions.height}px`,
  };

  const content: React.ReactElement = (
    <div
      ref={modalRef}
      className={styles.backdrop}
      role={'dialog'}
      aria-modal={'true'}
      aria-label={imageCaption ?? imageAlt}
    >
      <div className={styles.container}>
        <Button
          square
          className={styles.closeButton}
          tooltip={t('preview.close')}
          onClick={onClose}
        >
          <Icon icon={Icon.All.Close} />
        </Button>

        <div className={styles.imageWrapper} style={imageContainerStyle}>
          <Image
            fill
            priority
            ref={previewImageRef}
            src={imageUrl}
            alt={imageAlt}
            quality={100}
            sizes={'90vw'}
          />
        </div>

        {imageCaption && <div className={styles.caption}>{imageCaption}</div>}
      </div>
    </div>
  );

  return typeof document !== 'undefined'
    ? createPortal(content, document.body)
    : null;
}
