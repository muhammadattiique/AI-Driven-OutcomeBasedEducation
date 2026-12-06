import React, { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useTheme } from '@/context/ThemeContext';
import { cn } from '@/utils/helpers';

/**
 * WebGL "Outcome Intelligence Core".
 *
 * A glowing icosahedron wrapped in orbital rings, connected to CLO/PLO/Bloom
 * nodes and drifting particles. The whole rig eases toward the pointer for a
 * real sense of depth. Rendered transparent so page gradients show through.
 */

const NODES = [
  { label: 'CLO-1', color: '#34D399' },
  { label: 'CLO-2', color: '#60A5FA' },
  { label: 'CLO-3', color: '#FBBF24' },
  { label: 'CLO-4', color: '#818CF8' },
  { label: 'PLO-1', color: '#6366F1' },
  { label: 'PLO-5', color: '#34D399' },
  { label: 'Bloom C6', color: '#A78BFA' },
  { label: 'NCEAC', color: '#38BDF8' },
  { label: 'CQI', color: '#FBBF24' },
  { label: 'RAG AI', color: '#C084FC' },
];

function fibonacciSphere(count, radius) {
  const points = [];
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < count; i += 1) {
    const y = 1 - (i / (count - 1)) * 2;
    const r = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = goldenAngle * i;
    points.push([
      Math.cos(theta) * r * radius,
      y * radius,
      Math.sin(theta) * r * radius,
    ]);
  }
  return points;
}

function GuideRing({ radius, rotation, color, opacity = 0.35 }) {
  return (
    <mesh rotation={rotation}>
      <torusGeometry args={[radius, 0.008, 8, 160]} />
      <meshBasicMaterial color={color} transparent opacity={opacity} toneMapped={false} />
    </mesh>
  );
}

function LineSegment({ from = [0, 0, 0], to, color, opacity = 0.22 }) {
  const positions = useMemo(() => new Float32Array([...from, ...to]), [from, to]);
  return (
    <line>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <lineBasicMaterial color={color} transparent opacity={opacity} toneMapped={false} depthWrite={false} />
    </line>
  );
}

function Node({ position, color }) {
  return (
    <group position={position}>
      <mesh>
        <sphereGeometry args={[0.085, 20, 20]} />
        <meshBasicMaterial color={color} toneMapped={false} />
      </mesh>
      <mesh>
        <sphereGeometry args={[0.22, 20, 20]} />
        <meshBasicMaterial
          color={color}
          transparent
          opacity={0.16}
          toneMapped={false}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>
      <LineSegment to={position} color={color} opacity={0.22} />
    </group>
  );
}

function Particles({ color, count = 260 }) {
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      const radius = 3.2 + Math.random() * 2.4;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      arr[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = radius * Math.cos(phi);
      arr[i * 3 + 2] = radius * Math.sin(phi) * Math.sin(theta);
    }
    return arr;
  }, [count]);

  return (
    <points frustumCulled>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        transparent
        color={color}
        size={0.045}
        sizeAttenuation
        depthWrite={false}
        opacity={0.7}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

/** Gentle idle bob that replaces drei's <Float>. */
function FloatingGroup({ children, reduced }) {
  const groupRef = useRef(null);
  useFrame((state) => {
    if (reduced || !groupRef.current) return;
    const t = state.clock.elapsedTime;
    groupRef.current.position.y = Math.sin(t * 0.8) * 0.16;
    groupRef.current.rotation.z = Math.sin(t * 0.45) * 0.05;
  });
  return <group ref={groupRef}>{children}</group>;
}

function OutcomeCore({ isDark, reduced }) {
  const coreRef = useRef(null);
  const innerRef = useRef(null);

  const nodePositions = useMemo(() => fibonacciSphere(NODES.length, 2.35), []);

  const accent = isDark ? '#818CF8' : '#4F46E5';
  const accentAlt = isDark ? '#38BDF8' : '#3B82F6';

  useFrame((state, delta) => {
    if (reduced) return;
    // Clamp spike-prone deltas so tab switches / resizes cannot cause jumps.
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    if (coreRef.current) {
      coreRef.current.rotation.y += dt * 0.16;
      coreRef.current.rotation.x = Math.sin(t * 0.22) * 0.18;
    }
    if (innerRef.current) {
      innerRef.current.rotation.y -= dt * 0.3;
      innerRef.current.rotation.z += dt * 0.08;
    }
  });

  return (
    <group>
      {/* Halo behind the core */}
      <mesh>
        <sphereGeometry args={[1.9, 32, 32]} />
        <meshBasicMaterial
          color={accent}
          transparent
          opacity={isDark ? 0.07 : 0.05}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>

      {/* Wireframe shell */}
      <group ref={coreRef}>
        <mesh>
          <icosahedronGeometry args={[1.42, 1]} />
          <meshBasicMaterial color={accent} wireframe transparent opacity={isDark ? 0.5 : 0.45} toneMapped={false} />
        </mesh>
        <mesh ref={innerRef}>
          <icosahedronGeometry args={[1.02, 0]} />
          <meshStandardMaterial
            color={accent}
            emissive={accent}
            emissiveIntensity={isDark ? 1.4 : 0.9}
            metalness={0.6}
            roughness={0.25}
            transparent
            opacity={0.55}
            flatShading
          />
        </mesh>
        {/* Bright nucleus */}
        <mesh>
          <sphereGeometry args={[0.26, 24, 24]} />
          <meshBasicMaterial color={isDark ? '#E0E7FF' : '#C7D2FE'} toneMapped={false} />
        </mesh>
      </group>

      <GuideRing radius={2.45} rotation={[Math.PI / 2.15, 0, 0.2]} color={accent} opacity={0.3} />
      <GuideRing radius={2.05} rotation={[Math.PI / 3.2, 0.6, 0]} color={accentAlt} opacity={0.24} />
      <GuideRing radius={2.85} rotation={[Math.PI / 1.7, -0.4, 0.9]} color={accent} opacity={0.14} />

      {nodePositions.map((position, index) => (
        <Node key={NODES[index].label} position={position} color={NODES[index].color} />
      ))}

      <Particles color={isDark ? '#818CF8' : '#6366F1'} />
    </group>
  );
}

function PointerRig({ children, reduced }) {
  const rigRef = useRef(null);

  useFrame((state, delta) => {
    if (!rigRef.current || reduced) return;
    // Damp toward pointer targets; clamp delta to stay frame-rate independent.
    const dt = Math.min(delta, 0.05);
    const targetX = state.pointer.y * 0.16;
    const targetY = state.pointer.x * 0.26;
    rigRef.current.rotation.x = THREE.MathUtils.damp(rigRef.current.rotation.x, targetX, 3, dt);
    rigRef.current.rotation.y = THREE.MathUtils.damp(rigRef.current.rotation.y, targetY, 3, dt);
  });

  return <group ref={rigRef}>{children}</group>;
}

function SceneContent({ isDark, reduced }) {
  const content = (
    <OutcomeCore isDark={isDark} reduced={reduced} />
  );

  return (
    <>
      <ambientLight intensity={0.7} />
      <pointLight position={[4, 5, 6]} intensity={isDark ? 46 : 30} color={isDark ? '#A5B4FC' : '#818CF8'} />
      <pointLight position={[-5, -3, 4]} intensity={isDark ? 30 : 20} color={isDark ? '#38BDF8' : '#60A5FA'} />
      <PointerRig reduced={reduced}>
        {reduced ? content : <FloatingGroup reduced={reduced}>{content}</FloatingGroup>}
      </PointerRig>
    </>
  );
}

/** Pure-CSS fallback lives in HeroSceneFallback.jsx so this module stays lazy-loaded. */

export function HeroScene({ className, active = true }) {
  const { isDark } = useTheme();

  const reduced = useMemo(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }, []);

  return (
    <div className={cn('relative h-full w-full', className)} aria-hidden="true">
      {/* Soft colour bed under the transparent canvas */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-indigo-500/20 blur-3xl dark:bg-indigo-500/25 sm:h-96 sm:w-96" />
        <div className="absolute right-4 top-8 h-32 w-32 rounded-full bg-sky-400/20 blur-2xl" />
        <div className="absolute bottom-6 left-6 h-28 w-28 rounded-full bg-emerald-400/20 blur-2xl" />
      </div>

      <Canvas
        camera={{ position: [0, 0, 6.9], fov: 45 }}
        dpr={[1, 1.75]}
        gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
        style={{ background: 'transparent' }}
        frameloop={reduced || !active ? 'demand' : 'always'}
      >
        <SceneContent isDark={isDark} reduced={reduced} />
      </Canvas>
    </div>
  );
}

export default HeroScene;
