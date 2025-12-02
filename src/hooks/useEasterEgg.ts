// src/hooks/useEasterEgg.ts
import { useEffect, useRef, RefObject } from 'react';

export function useEasterEgg<T extends HTMLElement = HTMLElement>(
  callback: () => void
): RefObject<T> {
  const elementRef = useRef<T>(null);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    const handleClick = (e: MouseEvent) => {
      if (e.altKey || e.metaKey) {
        e.preventDefault();
        callback();
      }
    };

    const handleContextMenu = (e: MouseEvent) => {
      e.preventDefault();
      callback();
    };

    const handleTouchStart = (e: TouchEvent) => {
      const timer = setTimeout(() => {
        e.preventDefault();
        callback();
      }, 500);

      const clear = () => clearTimeout(timer);
      element.addEventListener('touchend', clear, { once: true });
      element.addEventListener('touchcancel', clear, { once: true });
    };

    element.addEventListener('click', handleClick);
    element.addEventListener('contextmenu', handleContextMenu);
    element.addEventListener('touchstarttouch', handleTouchStart, { passive: false });

    return () => {
      element.removeEventListener('click', handleClick);
      element.removeEventListener('contextmenu', handleContextMenu);
      element.removeEventListener('touchstart', handleTouchStart);
    };
  }, [callback]);

  return elementRef;
}
