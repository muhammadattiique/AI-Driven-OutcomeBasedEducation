import React, { useEffect, useRef, useState } from 'react';
import { cn } from '@/utils/helpers';

/**
 * Scroll-triggered entrance with a subtle 3D lift. Content is revealed once the
 * element enters the viewport; reduced-motion users see it immediately.
 */
export function Reveal({ children, className, delay = 0, y = 32, as: Tag = 'div' }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(media.matches);
    if (media.matches) setShown(true);
  }, []);

  useEffect(() => {
    if (reduced || shown) return undefined;
    const node = ref.current;
    if (!node) return undefined;

    // Reveal instantly if the element is already in the first viewport, even if
    // IntersectionObserver callbacks are throttled (e.g. restored background tabs).
    const rect = node.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.98 && rect.bottom > 0) {
      setShown(true);
      return undefined;
    }

    if (typeof IntersectionObserver === 'undefined') {
      setShown(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          observer.unobserve(node);
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -64px 0px' }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [reduced, shown]);

  return (
    <Tag
      ref={ref}
      className={cn('preserve-3d', className)}
      style={{
        opacity: shown ? 1 : 0,
        transform: shown
          ? 'perspective(1200px) translate3d(0, 0, 0) rotateX(0deg)'
          : `perspective(1200px) translate3d(0, ${y}px, -40px) rotateX(7deg)`,
        transition: `opacity 700ms cubic-bezier(0.22, 1, 0.36, 1) ${delay}ms, transform 800ms cubic-bezier(0.22, 1, 0.36, 1) ${delay}ms`,
        willChange: 'opacity, transform',
      }}
    >
      {children}
    </Tag>
  );
}

export default Reveal;
