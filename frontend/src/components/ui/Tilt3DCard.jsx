import React, { useRef, useState } from 'react';
import { cn } from '@/utils/helpers';

/**
 * Hardware-accelerated 3D perspective card with cursor-tracked tilt, a moving
 * glare highlight and an optional indigo rim that follows the pointer.
 * Stays perfectly flat when the user prefers reduced motion.
 */
export function Tilt3DCard({
  children,
  className,
  maxTilt = 7,
  glare = true,
  scaleOnHover = 1.015,
  spotlight = true,
}) {
  const cardRef = useRef(null);
  const [tilt, setTilt] = useState({
    rx: 0,
    ry: 0,
    active: false,
  });
  const [glarePos, setGlarePos] = useState({ x: 50, y: 50, opacity: 0 });

  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const handleMouseMove = (e) => {
    if (prefersReducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rotateY = (px - 0.5) * (maxTilt * 2);
    const rotateX = (0.5 - py) * (maxTilt * 2);

    setTilt({ rx: rotateX, ry: rotateY, active: true });
    if (glare) {
      setGlarePos({ x: px * 100, y: py * 100, opacity: 1 });
    }
  };

  const handleMouseLeave =() => {
    setTilt({ rx: 0, ry: 0, active: false });
    setGlarePos((g) => ({ ...g, opacity: 0 }));
  };

  const scale = tilt.active ? scaleOnHover : 1;

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(1100px) rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(
          2
        )}deg) scale3d(${scale}, ${scale}, ${scale})`,
        transformStyle: 'preserve-3d',
        transition: `transform ${tilt.active ? 120 : 420}ms cubic-bezier(0.22, 1, 0.36, 1)`,
      }}
      className={cn('relative will-change-transform', className)}
    >
      {spotlight && !prefersReducedMotion && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-px rounded-[inherit] z-10 transition-opacity duration-300"
          style={{
            opacity: glarePos.opacity,
            background: `radial-gradient(320px circle at ${glarePos.x}% ${glarePos.y}%, rgba(139, 92, 246, 0.22), transparent 60%)`,
          }}
        />
      )}
      {glare && !prefersReducedMotion && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300 z-20 mix-blend-overlay"
          style={{
            opacity: glarePos.opacity * 0.9,
            background: `radial-gradient(circle at ${glarePos.x}% ${glarePos.y}%, rgba(255, 255, 255, 0.55), transparent 45%)`,
          }}
        />
      )}
      {children}
    </div>
  );
}

export default Tilt3DCard;
