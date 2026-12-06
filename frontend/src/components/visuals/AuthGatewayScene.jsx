import React, { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { makeLabelTexture } from './sceneLabel';

const PHASES = [
  { label: 'Plan', color: '#818CF8' },
  { label: 'Teach', color: '#34D399' },
  { label: 'Assess', color: '#38BDF8' },
  { label: 'Analyze', color: '#FBBF24' },
  { label: 'Improve', color: '#A78BFA' },
];

function ResponsiveCamera() {
  const { camera, size } = useThree();

  useEffect(() => {
    const width = Math.max(1, size.width);
    const height = Math.max(1, size.height);
    const aspect = width / height;
    const z = Math.min(13.5, Math.max(11, 3.0 / (0.414 * Math.max(aspect, 0.5))));
    camera.position.set(0, 0.15, z);
    camera.lookAt(0, 0.2, 0);
    camera.updateProjectionMatrix();
  }, [camera, size.width, size.height]);

  return null;
}

function useReducedMotion() {
  return useMemo(() =>
      typeof window !== 'undefined' &&
      Boolean(window.matchMedia) &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    []
  );
}

function LabelSprite({ text, position, dark = true, accent, scale = 0.24, opacity = 1 }) {
  const label = useMemo(() => makeLabelTexture({ text, dark, accent }), [text, dark, accent]);

  useEffect(() => () => label.texture.dispose(), [label]);

  return (
    <sprite position={position} scale={[label.aspect * scale, scale, 1]} renderOrder={14}>
      <spriteMaterial
        map={label.texture}
        transparent
        opacity={opacity}
        depthTest={false}
        depthWrite={false}
        toneMapped={false}
      />
    </sprite>
  );
}

function GuideRing({ radius, tube = 0.008, color, opacity = 0.35, rotation = [0, 0, 0] }) {
  return (
    <mesh rotation={rotation}>
      <torusGeometry args={[radius, tube, 8, 180]} />
      <meshBasicMaterial color={color} transparent opacity={opacity} toneMapped={false} />
    </mesh>
  );
}

function PhaseOrbit({ reduced }) {
  const groupRef = useRef(null);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    if (reduced || !groupRef.current) return;
    groupRef.current.rotation.z += dt * 0.13;
  });

  return (
    <group ref={groupRef}>
      {PHASES.map((phase, index) => {
        const angle = (index / PHASES.length) * Math.PI * 2 + Math.PI / 2;
        const nodePosition = [Math.cos(angle) * 2.24, Math.sin(angle) * 2.24, Math.sin(angle * 2) * 0.1];
        const labelPosition = [Math.cos(angle) * 2.62, Math.sin(angle) * 2.62, 0.14];
        return (
          <group key={phase.label}>
            <mesh position={nodePosition}>
              <sphereGeometry args={[0.072, 14, 14]} />
              <meshBasicMaterial color={phase.color} toneMapped={false} />
            </mesh>
            <mesh position={nodePosition}>
              <sphereGeometry args={[0.2, 12, 12]} />
              <meshBasicMaterial
                color={phase.color}
                transparent
                opacity={0.16}
                blending={THREE.AdditiveBlending}
                depthWrite={false}
                toneMapped={false}
              />
            </mesh>
            <LabelSprite
              text={phase.label}
              position={labelPosition}
              accent={phase.color}
              scale={0.23}
              opacity={0.92}
            />
          </group>
        );
      })}
    </group>
  );
}

function GraduationCap({ reduced }) {
  const groupRef = useRef(null);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    if (reduced || !groupRef.current) return;
    groupRef.current.rotation.y += dt * 0.18;
    groupRef.current.position.y = 1.52 + Math.sin(state.clock.elapsedTime * 0.8) * 0.06;
  });

  return (
    <group ref={groupRef} position={[0, 1.52, 0.1]}>
      {/* Mortarboard */}
      <mesh rotation={[0, Math.PI / 4, 0]}>
        <boxGeometry args={[0.92, 0.055, 0.92]} />
        <meshBasicMaterial color="#A5B4FC" transparent opacity={0.72} toneMapped={false} />
      </mesh>
      <mesh rotation={[0, 0, 0]} position={[0, -0.09, 0]}>
        <cylinderGeometry args={[0.27, 0.34, 0.16, 4]} />
        <meshBasicMaterial color="#6366F1" transparent opacity={0.5} toneMapped={false} />
      </mesh>
      {/* Tassel */}
      <mesh position={[0.44, 0.015, 0.44]}>
        <sphereGeometry args={[0.038, 10, 10]} />
        <meshBasicMaterial color="#FBBF24" toneMapped={false} />
      </mesh>
      <mesh position={[0.5, -0.15, 0.5]} rotation={[0.22, 0, 0.3]}>
        <cylinderGeometry args={[0.011, 0.011, 0.34, 6]} />
        <meshBasicMaterial color="#FBBF24" transparent opacity={0.9} toneMapped={false} />
      </mesh>
      <mesh position={[0.54, -0.32, 0.54]}>
        <sphereGeometry args={[0.045, 10, 10]} />
        <meshBasicMaterial color="#FBBF24" toneMapped={false} />
      </mesh>
    </group>
  );
}

function CorePulse({ reduced }) {
  const meshRef = useRef(null);

  useFrame((state) => {
    if (reduced || !meshRef.current) return;
    const cycle = (state.clock.elapsedTime % 4) / 4;
    meshRef.current.scale.setScalar(0.9 + cycle * 2.4);
    meshRef.current.material.opacity = (1 - cycle) * 0.16;
  });

  return (
    <mesh ref={meshRef}>
      <sphereGeometry args={[1, 24, 24]} />
      <meshBasicMaterial
        color="#818CF8"
        transparent
        opacity={0.16}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
        toneMapped={false}
      />
    </mesh>
  );
}

function Shard({ position, color, size = 0.22, speed = 0.4, reduced }) {
  const meshRef = useRef(null);
  const seed = useMemo(() => Math.random() * Math.PI * 2, []);

  useFrame((state) => {
    if (reduced || !meshRef.current) return;
    const t = state.clock.elapsedTime;
    meshRef.current.rotation.x = t * speed + seed;
    meshRef.current.rotation.y = t * speed * 0.7;
    meshRef.current.position.y = position[1] + Math.sin(t * 0.6 + seed) * 0.18;
  });

  return (
    <mesh ref={meshRef} position={position}>
      <tetrahedronGeometry args={[size, 0]} />
      <meshBasicMaterial color={color} wireframe transparent opacity={0.4} toneMapped={false} />
    </mesh>
  );
}

function Particles({ count = 240, reduced }) {
  const groupRef = useRef(null);

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      const radius = 3.6 + Math.random() * 4.2;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      arr[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = radius * Math.cos(phi) * 0.75;
      arr[i * 3 + 2] = radius * Math.sin(phi) * Math.sin(theta) - 1;
    }
    return arr;
  }, [count]);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    if (reduced || !groupRef.current) return;
    groupRef.current.rotation.y += dt * 0.025;
  });

  return (
    <group ref={groupRef}>
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        </bufferGeometry>
        <pointsMaterial
          transparent
          color="#818CF8"
          size={0.05}
          sizeAttenuation
          depthWrite={false}
          opacity={0.6}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  );
}

function Gateway({ reduced }) {
  const portalRef = useRef(null);
  const coreRef = useRef(null);
  const haloRef = useRef(null);

  useFrame((state, delta) => {
    if (reduced) return;
    const t = state.clock.elapsedTime;
    // Clamp frame delta so tab switches / resizes cannot cause rotation jumps.
    const dt = Math.min(delta, 0.05);
    if (portalRef.current) portalRef.current.rotation.z += dt * 0.07;
    if (coreRef.current) {
      coreRef.current.rotation.y += dt * 0.28;
      coreRef.current.rotation.x = Math.sin(t * 0.35) * 0.22;
    }
    if (haloRef.current) {
      const pulse = 1 + Math.sin(t * 1.1) * 0.05;
      haloRef.current.scale.setScalar(pulse);
    }
  });

  return (
    <group position={[0, 0.35, 0]}>
      <mesh ref={haloRef}>
        <sphereGeometry args={[1.9, 28, 28]} />
        <meshBasicMaterial
          color="#6366F1"
          transparent
          opacity={0.12}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
          toneMapped={false}
        />
      </mesh>

      <CorePulse reduced={reduced} />

      <group ref={portalRef}>
        <GuideRing radius={2.02} tube={0.05} color="#818CF8" opacity={0.5} />
        <GuideRing radius={2.28} tube={0.014} color="#38BDF8" opacity={0.34} />
        <GuideRing radius={1.72} tube={0.006} color="#34D399" opacity={0.28} />
      </group>

      <PhaseOrbit reduced={reduced} />

      <group ref={coreRef}>
        <mesh>
          <icosahedronGeometry args={[1.05, 1]} />
          <meshBasicMaterial color="#818CF8" wireframe transparent opacity={0.45} toneMapped={false} />
        </mesh>
        <mesh>
          <icosahedronGeometry args={[0.58, 0]} />
          <meshBasicMaterial
            color="#A5B4FC"
            transparent
            opacity={0.72}
            toneMapped={false}
            blending={THREE.AdditiveBlending}
          />
        </mesh>
      </group>

      <GraduationCap reduced={reduced} />

      <mesh>
        <sphereGeometry args={[0.17, 20, 20]} />
        <meshBasicMaterial color="#E0E7FF" toneMapped={false} />
      </mesh>

      <Shard position={[-2.35, 1.3, -0.6]} color="#38BDF8" size={0.24} speed={0.35} reduced={reduced} />
      <Shard position={[2.4, -0.9, -0.4]} color="#34D399" size={0.2} speed={0.5} reduced={reduced} />
      <Shard position={[2.0, 1.9, -1.1]} color="#A5B4FC" size={0.16} speed={0.44} reduced={reduced} />
      <Shard position={[-2.0, -1.8, -0.9]} color="#818CF8" size={0.14} speed={0.6} reduced={reduced} />
    </group>
  );
}

/**
 * WebGL gateway for the auth brand panel: an OBE intelligence portal ringed by
 * the CQI phases (Plan → Teach → Assess → Analyze → Improve), with a graduation
 * cap, expanding accreditation pulse, drifting data motes and a receding grid.
 * Purely decorative — the form on the right is always interactive.
 */
export function AuthGatewayScene({ active = true, quality = false }) {
  const reduced = useReducedMotion();

  return (
    <div className="relative h-full w-full" aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0.15, 11.5], fov: 48 }}
        dpr={quality ? [1, 1.25] : [1, 1.6]}
        gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
        style={{ background: 'transparent' }}
        frameloop={reduced || !active ? 'demand' : 'always'}
      >
        <fog attach="fog" args={['#101B35', 9, 21]} />
        <ambientLight intensity={0.9} />
        <Gateway reduced={reduced} />
        <Particles reduced={reduced || quality} />
        <ResponsiveCamera />
        <gridHelper
          args={[44, 44, '#2A4068', '#1A2C4C']}
          position={[0, -3.15, -1.5]}
          material-transparent
          material-opacity={0.42}
        />
      </Canvas>
    </div>
  );
}

export default AuthGatewayScene;
