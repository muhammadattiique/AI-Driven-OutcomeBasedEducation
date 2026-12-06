import React, { Component, useEffect, useMemo, useRef, useState } from 'react';

/**
 * Feature-detect WebGL once so pages can default to a 2D view on weak devices.
 */
export function supportsWebGL() {
  if (typeof window === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') || canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    );
  } catch {
    return false;
  }
}

class SceneBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { failed: false };
  }

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error) {
    if (import.meta.env.DEV) {
      // A rejected shader or lost context must never take the page down.
      console.warn('[Scene3D] Scene failed, showing fallback.', error);
    }
  }

  render() {
    if (this.state.failed) return this.props.fallback;
    return this.props.children;
  }
}

/**
 * Generic lazy WebGL mount. Loads a scene module on demand, pauses the render
 * loop while off-screen, and swaps to a CSS fallback when WebGL is missing or
 * the scene crate fails to load.
 *
 * `load` must be a stable module-scope function (e.g. ` => import('./MyScene')`)
 * so it never retriggers the dynamic import on unrelated re-renders.
 */
export function LazyScene3D({
  load,
  fallback = null,
  className,
  style,
  height,
  sceneProps,
  ariaLabel,
}) {
  const holderRef = useRef(null);
  const [active, setActive] = useState(true);
  const [SceneComponent, setSceneComponent] = useState(null);
  const webgl = useState(supportsWebGL)[0];
  const lowQuality = useMemo(() => {
    if (typeof navigator === 'undefined') return false;
    // navigator.deviceMemory is in GB (e.g. 4, 8). Treat only very low-memory devices as low quality.
    const lowMemory = typeof navigator.deviceMemory === 'number' && navigator.deviceMemory > 0 && navigator.deviceMemory <= 2;
    const weakCpu = typeof navigator.hardwareConcurrency === 'number' && navigator.hardwareConcurrency > 0 && navigator.hardwareConcurrency <= 2;
    const mobileLike = typeof window !== 'undefined' && window.matchMedia?.('(max-width: 767px)').matches;
    return Boolean(lowMemory || weakCpu || mobileLike);
  }, []);

  useEffect(() => {
    if (!webgl) return undefined;
    let cancelled = false;

    load()
      .then((mod) => {
        if (cancelled) return;
        const Component =
          mod.default || Object.values(mod).find((value) => typeof value === 'function');
        if (Component) setSceneComponent(() => Component);
      })
      .catch((error) => {
        if (import.meta.env.DEV) {
          console.warn('[Scene3D] Failed to load the 3D scene module.', error);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [webgl, load]);

  useEffect(() => {
    if (!webgl || typeof IntersectionObserver === 'undefined') return undefined;
    const node = holderRef.current;
    if (!node) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => setActive(entry.isIntersecting),
      { rootMargin: '200px 0px 200px 0px', threshold: 0.01 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [webgl]);

  // Pause the render loop while the tab is hidden (cheap, accessibility-friendly).
  useEffect(() => {
    if (!webgl) return undefined;
    const handleVisibility = () => {
      // Only resume automatically when the tab is visible; intersection observer will
      // keep off-screen scenes paused when they scroll away.
      if (document.visibilityState !== 'visible') {
        setActive(false);
      } else {
        const node = holderRef.current;
        if (!node) {
          setActive(true);
          return;
        }
        const rect = node.getBoundingClientRect();
        const inView = rect.bottom >= -200 && rect.top <= window.innerHeight + 200;
        setActive(inView);
      }
    };
    document.addEventListener('visibilitychange', handleVisibility);
    return () => document.removeEventListener('visibilitychange', handleVisibility);
  }, [webgl]);

  return (
    <div
      ref={holderRef}
      className={className}
      style={{ ...style, ...(height ? { height } : null) }}
      role={ariaLabel ? 'img' : undefined}
      aria-label={ariaLabel}
    >
      {SceneComponent ? (
        <SceneBoundary fallback={fallback}>
          <SceneComponent active={active} quality={lowQuality} {...sceneProps} />
        </SceneBoundary>
      ) : (
        fallback
      )}
    </div>
  );
}

export default LazyScene3D;
