import { useLayoutEffect, useRef } from 'react';

import type { MenuItem } from '../homepage-extra-card.interface';

const topPadding = 14;
const mobileWidthBreatpoint = 500;

export function useScrollToMenuButtons(currentMenuItem: MenuItem) {
  const previousMenuItemRef = useRef<MenuItem>(currentMenuItem);
  const previousScrollTopRef = useRef<number | null>(null);
  const menuButtonsRef = useRef<HTMLDivElement | null>(null);

  useLayoutEffect((): void => {
    if (previousMenuItemRef.current === currentMenuItem) return;

    previousMenuItemRef.current = currentMenuItem;

    const menuButtons: HTMLDivElement | null = menuButtonsRef.current;
    const content: HTMLElement | null = menuButtons?.closest('main') ?? null;
    const previousScrollTop: number | null = previousScrollTopRef.current;

    previousScrollTopRef.current = null;

    if (menuButtons == null || content == null || previousScrollTop == null) {
      return;
    }

    const originalScrollBehavior: string = content.style.scrollBehavior;

    content.style.scrollBehavior = 'auto';
    content.scrollTop = previousScrollTop;
    content.style.scrollBehavior = originalScrollBehavior;

    if (!window.matchMedia(`(max-width: ${mobileWidthBreatpoint}px)`).matches)
      return;

    window.requestAnimationFrame((): void => {
      const menuTop: number = menuButtons.getBoundingClientRect().top;
      const contentTop: number = content.getBoundingClientRect().top;

      content.scrollTo({
        top: content.scrollTop + menuTop - contentTop - topPadding,
        behavior: 'smooth',
      });
    });
  }, [currentMenuItem]);

  return { menuButtonsRef, previousScrollTopRef };
}
