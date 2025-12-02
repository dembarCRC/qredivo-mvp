import { useEffect, useRef } from 'react';

export function useEasterEgg(callback: () => void) {
  const elementRef = useRef<HTMLElement>(null);
  const touchTimerRef = useRef<NodeJS.Timeout>();

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    // Desktop: Option/Alt + Click
    const handleClick = (e: MouseEvent) => {
      if (e.altKey || e.metaKey) {
        e.preventDefault();
        callback();
      }
    };

    // Desktop: Right-click (context menu)
    const handleContextMenu = (e: MouseEvent) => {
      e.preventDefault();
      callback();
    };

    // Mobile: Long press
    const handleTouchStart = (e: TouchEvent) => {
      touchTimerRef.current = setTimeout(() => {
        e.preventDefault();
        callback();
      }, 500);
    };

    const handleTouchEnd = () => {
      if (touchTimerRef.current) {
        clearTimeout(touchTimerRef.current);
      }
    };

    element.addEventListener('click', handleClick);
    element.addEventListener('contextmenu', handleContextMenu);
    element.addEventListener('touchstart', handleTouchStart, { passive: false });
    element.addEventListener('touchend', handleTouchEnd);

    return () => {
      element.removeEventListener('click', handleClick);
      element.removeEventListener('contextmenu', handleContextMenu);
      element.removeEventListener('touchstart', handleTouchStart);
      element.removeEventListener('touchend', handleTouchEnd);
    };
  }, [callback]);

  return elementRef;
}
