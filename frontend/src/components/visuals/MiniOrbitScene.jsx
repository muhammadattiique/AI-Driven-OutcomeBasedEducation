import React, { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';

function useReducedMotion() {
  return useMemo(
    () =>
      typeof window !== 'undefined' &&
      Boolean(window.matchMedia) &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    []
  );
}

function Rig({ reduced }) {
  const root = useRef(null);
  const inner = useRef(null);
  const ringA = useRef(null);
  const ringB = useRef(null);

  useFrame((state, delta) => {
    if (reduced) return;
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    if (root.current) {
      root.current.rotation.y += dt * 0.28;
      root.current.rotation.x = Math.sin(t * 0.35) * 0.18;
      root.current.position.y = Math.sin(t * 0.8) * 0.08;
    }
    if (inner.current) {
      inner.current.rotation.y -= dt * 0.45;
      inner.current.rotation.z += dt * 0.15;
    }
    if (ringA.current) ringA.current.rotation.z += dt * 0.22;
    if (ringB.current) ringB.current.rotation.z -= dt * 0.16;
  });

  const nodes = useMemo(() => {
    const pts = [];
    const count = 6;
    for (let i = 0; i < count; i += 1) {
      const a = (i / count) * Math.PI * 2;
      pts.push([Math.cos(a) * 1.55, Math.sin(a) * 1.55, (i % 2 === 0 ? 1 : -1) * 0.18]);
    }
    return pts;
  }, []);

  return (
    <group ref={root}>
      <mesh>
        <sphereGeometry args={[0.72, 28, 28]} />
        <meshStandardMaterial color="#6366F1" emissive="#818CF8" emissiveIntensity={0.9} roughness={0.25} metalness={0.35} transparent opacity={0.55} />
      </mesh>
      <mesh ref={inner}>
        <icosahedronGeometry args={[0.95, 0]} />
        <meshBasicMaterial color="#A5B4FC" wireframe transparent opacity={0.55} toneMapped={false} />
      </mesh>
      <mesh>
        <sphereGeometry args={[0.2, 16, 16]} />
        <meshBasicMaterial color="#E0E7FF" toneMapped={false} />
      </mesh>

      <group ref={ringA} rotation={[Math.PI / 2.2, 0.2, 0]}>
        <mesh>
          <torusGeometry args={[1.55, 0.018, 10, 120]} />
          <meshBasicMaterial color="#818CF8" transparent opacity={0.7} toneMapped={false} />
        </mesh>
      </group>
      <group ref={ringB} rotation={[Math.PI / 1.8, -0.35, 0.4]}>
        <mesh>
          <torusGeometry args={[1.2, 0.012, 10, 120]} />
          <meshBasicMaterial color="#38BDF8" transparent opacity={0.55} toneMapped={false} />
        </mesh>
      </group>

      {nodes.map((p, i) => (
        <mesh key={i} position={p}>
          <sphereGeometry args={[0.07, 12, 12]} />
          <meshBasicMaterial color={['#34D399', '#38BDF8', '#A78BFA', '#FBBF24', '#818CF8', '#22D3EE'][i % 6]} toneMapped={false} />
        </mesh>
      ))}
    </group>
  );
}

function SceneContent({ reduced }) {
  return (
    <>
      <ambientLight intensity={0.8} />
      <pointLight position={[3, 4, 5]} intensity={18} color="#A5B4FC" />
      <pointLight position={[-4, -2, 3]} intensity={10} color="#38BDF8" />
      <Rig reduced={reduced} />
    </>
  );
}

export function MiniOrbitScene({ active = true, quality = false, className = '' }) {
  const reduced = useReducedMotion();
  return (
    <div className={`relative h-full w-full ${className}`} aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0, 5.2], fov: 45 }}
        dpr={quality ? [1, 1.2] : [1, 1.5]}
        gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
        style={{ background: 'transparent' }}
        frameloop={reduced || !active ? 'demand' : 'always'}
      >
        <SceneContent reduced={reduced} />
      </Canvas>
    </div>
  );
}

export default MiniOrbitScene;
