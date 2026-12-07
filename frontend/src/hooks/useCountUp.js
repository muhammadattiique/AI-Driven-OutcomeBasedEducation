import { useEffect, useRef, useState } from 'react';

export function useCountUp(target, { duration = 900, decimals = 0, enabled = true } = {}) {
  const [value, setValue] = useState(enabled ? 0 : target);
  const rafRef = useRef(null);
  const startRef = useRef(null);

  useEffect(() => {
    if (!enabled) {
      setValue(target);
      return undefined;
    }

    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduced || duration <= 0) {
      setValue(target);
      return undefined;
    }

    const from = 0;
    const to = Number(target) || 0;
    startRef.current = null;

    const tick = (ts) => {
      if (startRef.current == null) startRef.current = ts;
      const progress = Math.min((ts - startRef.current) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // easeOutCubic
      const next = from + (to - from) * eased;
      setValue(next);
      if (progress < 1) rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [target, duration, decimals, enabled]);

  const factor = 10 ** decimals;
  const rounded = Math.round((Number(value) || 0) * factor) / factor;
  return rounded;
}
