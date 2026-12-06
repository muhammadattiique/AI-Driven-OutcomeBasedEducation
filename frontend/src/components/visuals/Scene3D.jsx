import React, { Component, useEffect, useRef, useState } from 'react';
import { HeroSceneFallback } from './HeroSceneFallback';

function supportsWebGL() {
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
      // Keep the page usable if a GPU driver rejects a shader.
      console.warn('[HeroScene] WebGL scene failed, using CSS fallback.', error);
    }
  }

  render() {
    if (this.state.failed) return this.props.fallback;
    return this.props.children;
  }
}

/**
 * Loads the three.js hero scene on demand and pauses its render loop whenever
 * the stage leaves the viewport. Falls back to a CSS orb while loading, when
 * WebGL is missing, or if the GPU context is lost.
 */
export function Scene3D({ className, height }) {
  const holderRef = useRef(null);
  const [active, setActive] = useState(true);
  const [SceneComponent, setSceneComponent] = useState(null);
  const webgl = useState(supportsWebGL)[0];

  useEffect(() => {
    if (!webgl) return undefined;
    let cancelled = false;
    import('./HeroScene')
      .then((mod) => {
        if (!cancelled) setSceneComponent(() => mod.HeroScene);
      })
      .catch((error) => {
        if (import.meta.env.DEV) {
          console.warn('[HeroScene] Failed to load the 3D scene.', error);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [webgl]);

  useEffect(() => {
    if (!webgl || typeof IntersectionObserver === 'undefined') return undefined;
    const node = holderRef.current;
    if (!node) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => setActive(entry.isIntersecting),
      { rootMargin: '240px 0px 240px 0px', threshold: 0.01 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [webgl]);

  const fallback = <HeroSceneFallback />;

  return (
    <div ref={holderRef} className={className} style={height ? { height } : undefined}>
      {SceneComponent ? (
        <SceneBoundary fallback={<HeroSceneFallback />}>
          <SceneComponent active={active} />
        </SceneBoundary>
      ) : (
        fallback
      )}
    </div>
  );
}

export default Scene3D;
