import React, { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { useTheme } from '@/context/ThemeContext';
import { makeLabelTexture } from './sceneLabel';

const RING_RADIUS = 3.05;

function ResponsiveCamera() {
  const { camera, size, invalidate } = useThree();

  useEffect(() => {
    const width = Math.max(1, size.width);
    const height = Math.max(1, size.height);
    const aspect = width / height;
    const z = Math.min(13, Math.max(8.8, 3.45 / (0.414 * Math.max(aspect, 0.5))));
    camera.position.set(0, 0.7, z);
    camera.lookAt(0, 0, 0);
    camera.updateProjectionMatrix();
    invalidate();
  }, [camera, size.width, size.height, invalidate]);

  return null;
}

function InvalidateOnActive({ active }) {
  const invalidate = useThree((state) => state.invalidate);

  useEffect(() => {
    if (active) invalidate();
  }, [active, invalidate]);

  return null;
}

function scoreColor(score, target) {
  if (score >= target + 10) return '#34D399';
  if (score >= target) return '#60A5FA';
  return '#F59E0B';
}

function LabelSprite({ text, subtext, position, dark, scale = 0.34, accent, opacity = 1 }) {
  const label = useMemo(() => makeLabelTexture({ text, subtext, dark, accent }),
    [text, subtext, dark, accent]
  );

  useEffect(() => () => label.texture.dispose(), [label]);

  return (
    <sprite position={position} scale={[label.aspect * scale, scale, 1]} renderOrder={12}>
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

function Segment({ from = [0, 0, 0], to, color, opacity = 0.24 }) {
  const positions = useMemo(() => new Float32Array([...from, ...to]), [from, to]);
  return (
    <line>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <lineBasicMaterial
        color={color}
        transparent
        opacity={opacity}
        toneMapped={false}
        depthWrite={false}
      />
    </line>
  );
}

function CloSatellite({ radius, color, phase }) {
  const angle = phase * 1.7;
  return (
    <mesh position={[Math.cos(angle) * radius, Math.sin(angle) * radius, 0.05]}>
      <sphereGeometry args={[0.048, 10, 10]} />
      <meshBasicMaterial color={color} toneMapped={false} />
    </mesh>
  );
}

function SelectedBeam({ to, color }) {
  const position = useMemo(() => [to[0] * 0.72, to[1] * 0.72, to[2] * 0.72], [to]);
  return (
    <mesh position={position}>
      <sphereGeometry args={[0.055, 10, 10]} />
      <meshBasicMaterial
        color={color}
        transparent
        opacity={0.95}
        toneMapped={false}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </mesh>
  );
}

function PloNode({ data, position, selected, dark, onSelect, index, clo, periodValue }) {
  const value = periodValue ?? data.student;
  const color = scoreColor(value, data.target);
  const radius = 0.15 + (value / 100) * 0.15;
  const ringRadius = radius * 1.9;
  const orbitRadius = radius * 2.45;
  const progressArc = Math.PI * 2 * (Math.min(100, Math.max(0, value)) / 100);
  const targetAngle = Math.PI * 2 * (data.target / 100);
  const satelliteColor = clo ? scoreColor(clo.studentScore, data.target) : color;

  const handleSelect = (event) => {
    event.stopPropagation();
    document.body.style.cursor = '';
    onSelect(data.plo);
  };

  return (
    <group position={position} scale={selected ? 1.16 : 1}>
      {selected && (
        <mesh>
          <torusGeometry args={[radius * 2.6, 0.014, 8, 64]} />
          <meshBasicMaterial color={color} transparent opacity={0.9} toneMapped={false} />
        </mesh>
      )}

      {/* Attainment arc around each outcome + target tick */}
      <mesh>
        <torusGeometry args={[ringRadius, 0.011, 6, 64]} />
        <meshBasicMaterial
          color={dark ? '#334155' : '#CBD5E1'}
          transparent
          opacity={0.6}
          toneMapped={false}
        />
      </mesh>
      <mesh>
        <torusGeometry args={[ringRadius, 0.024, 8, 64, progressArc]} />
        <meshBasicMaterial
          color={color}
          transparent
          opacity={selected ? 1 : 0.82}
          toneMapped={false}
        />
      </mesh>
      <mesh
        position={[Math.cos(targetAngle) * ringRadius, Math.sin(targetAngle) * ringRadius, 0.01]}
      >
        <sphereGeometry args={[0.03, 10, 10]} />
        <meshBasicMaterial color={dark ? '#F8FAFC' : '#0F172A'} toneMapped={false} />
      </mesh>

      <mesh
        onClick={handleSelect}
        onPointerOver={(event) => {
          event.stopPropagation();
          document.body.style.cursor = 'pointer';
        }}
        onPointerOut={() => {
          document.body.style.cursor = '';
        }}
      >
        <sphereGeometry args={[radius, 20, 20]} />
        <meshBasicMaterial color={color} toneMapped={false} />
      </mesh>

      <mesh>
        <sphereGeometry args={[radius * 2.4, 16, 16]} />
        <meshBasicMaterial
          color={color}
          transparent
          opacity={selected ? 0.3 : 0.14}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
          toneMapped={false}
        />
      </mesh>

      {clo && (
        <group>
          <mesh>
            <torusGeometry args={[orbitRadius, 0.0035, 6, 56]} />
            <meshBasicMaterial
              color={satelliteColor}
              transparent
              opacity={0.28}
              toneMapped={false}
            />
          </mesh>
          <CloSatellite radius={orbitRadius} color={satelliteColor} phase={index} />
        </group>
      )}

      <LabelSprite
        text={data.plo}
        subtext={`${Math.round(value)}% / target ${data.target}%`}
        position={[0, orbitRadius + 0.24, 0.05]}
        scale={0.31}
        dark={dark}
        accent={color}
        opacity={selected ? 1 : 0.9}
      />
    </group>
  );
}

function Particles({ color, count = 150 }) {
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      const radius = 4.2 + Math.random() * 2.8;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      arr[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = radius * Math.cos(phi) * 0.7;
      arr[i * 3 + 2] = radius * Math.sin(phi) * Math.sin(theta);
    }
    return arr;
  }, [count]);

  return (
    <points>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        transparent
        color={color}
        size={0.045}
        sizeAttenuation
        depthWrite={false}
        opacity={0.55}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

function CorePulse({ dark }) {
  return (
    <mesh scale={1.5}>
      <sphereGeometry args={[0.95, 20, 20]} />
      <meshBasicMaterial
        color={dark ? '#818CF8' : '#4F46E5'}
        transparent
        opacity={dark ? 0.16 : 0.12}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
        toneMapped={false}
      />
    </mesh>
  );
}

function ConstellationCore({ isDark, selectedScore }) {
  const accent = isDark ? '#818CF8' : '#4F46E5';
  const glow = selectedScore >= 80 ? '#34D399' : selectedScore >= 65 ? '#60A5FA' : '#F59E0B';

  return (
    <group>
      <mesh>
        <sphereGeometry args={[1.55, 24, 24]} />
        <meshBasicMaterial
          color={accent}
          transparent
          opacity={isDark ? 0.09 : 0.07}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>

      <CorePulse dark={isDark} />

      <group rotation={[0.24, 0.6, 0]}>
        <mesh>
          <icosahedronGeometry args={[0.92, 1]} />
          <meshBasicMaterial
            color={accent}
            wireframe
            transparent
            opacity={isDark ? 0.55 : 0.45}
            toneMapped={false}
          />
        </mesh>
        <mesh>
          <icosahedronGeometry args={[0.5, 0]} />
          <meshBasicMaterial
            color={glow}
            transparent
            opacity={0.9}
            toneMapped={false}
            blending={THREE.AdditiveBlending}
          />
        </mesh>
      </group>

      <mesh>
        <sphereGeometry args={[0.2, 16, 16]} />
        <meshBasicMaterial color={isDark ? '#E0E7FF' : '#C7D2FE'} toneMapped={false} />
      </mesh>
    </group>
  );
}

function RadarSweep({ dark }) {
  return (
    <group rotation={[0, 0, -0.5]}>
      <mesh position={[0, 0, -0.04]}>
        <circleGeometry args={[RING_RADIUS * 0.98, 40, 0, Math.PI / 4.5]} />
        <meshBasicMaterial
          color={dark ? '#38BDF8' : '#0EA5E9'}
          transparent
          opacity={0.09}
          side={THREE.DoubleSide}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
          toneMapped={false}
        />
      </mesh>
    </group>
  );
}

const ORBIT_SPEED = 0.25; // radians per second (~25s per revolution)
const ORBIT_FPS = 30; // capped redraw rate keeps the orbit smooth without heavy GPU load

function ConstellationContent({ plos, clos, selected, dark, active, onSelect, periodValue, quality = false }) {
  const orbitRef = useRef(null);
  const invalidate = useThree((state) => state.invalidate);

  const points = useMemo(() =>
      plos.map((item, index) => {
        const angle = (index / plos.length) * Math.PI * 2 - Math.PI / 2;
        return {
          data: item,
          index,
          clo: clos.length ? clos[index % clos.length] : null,
          position: [Math.cos(angle) * RING_RADIUS, Math.sin(angle) * RING_RADIUS, 0],
        };
      }),
    [plos, clos]
  );

  const selectedPoint = points.find((point) => point.data.plo === selected);
  const selectedData = selectedPoint?.data || plos[0] || { student: 0 };
  const selectedValue = periodValue ?? selectedData.student;

  // Demand mode only paints when something changes, so we nudge it at a capped
  // frame rate. The single useFrame below advances the orbit by the real delta,
  // which keeps the motion steady without running the GPU flat out.
  useEffect(() => {
    if (!active) return undefined;
    const interval = 1000 / ORBIT_FPS;
    let last = 0;
    let raf = requestAnimationFrame(function tick(now) {
      raf = requestAnimationFrame(tick);
      if (now - last < interval) return;
      last = now;
      invalidate();
    });
    return () => cancelAnimationFrame(raf);
  }, [active, invalidate]);

  useFrame((_, delta) => {
    if (!active || !orbitRef.current) return;
    orbitRef.current.rotation.y += Math.min(delta, 0.1) * ORBIT_SPEED;
  });

  return (
    <>
      <ambientLight intensity={0.8} />
      <ConstellationCore isDark={dark} selectedScore={selectedValue} />

      <group>
        <group ref={orbitRef} rotation={[0.5, -0.08, 0]}>
          <RadarSweep dark={dark} />

          <mesh>
            <torusGeometry args={[RING_RADIUS, 0.006, 6, 140]} />
            <meshBasicMaterial
              color={dark ? '#818CF8' : '#4F46E5'}
              transparent
              opacity={0.4}
              toneMapped={false}
            />
          </mesh>
          <mesh>
            <torusGeometry args={[RING_RADIUS * 0.58, 0.004, 6, 100]} />
            <meshBasicMaterial
              color={dark ? '#38BDF8' : '#0EA5E9'}
              transparent
              opacity={0.22}
              toneMapped={false}
            />
          </mesh>

          {points.map(({ data, position }) => {
            const color = scoreColor(periodValue ?? data.student, data.target);
            return (
              <Segment
                key={`edge-${data.plo}`}
                to={position}
                color={color}
                opacity={data.plo === selected ? 0.62 : 0.18}
              />
            );
          })}

          {selectedPoint && (
            <SelectedBeam
              to={selectedPoint.position}
              color={scoreColor(periodValue ?? selectedPoint.data.student, selectedPoint.data.target)}
            />
          )}

          {points.map(({ data, position, index, clo }) => (
            <PloNode
              key={data.plo}
              data={data}
              position={position}
              index={index}
              clo={clo}
              selected={data.plo === selected}
              dark={dark}
              onSelect={onSelect}
              periodValue={periodValue}
            />
          ))}
        </group>
      </group>

      <Particles color={dark ? '#818CF8' : '#6366F1'} count={quality ? 40 : 90} />
    </>
  );
}

/**
 * WebGL "Competency Constellation": the student sits at the centre of a slowly
 * orbiting ring of PLOs. Each node carries an attainment arc, a target tick,
 * and a CLO satellite, so the scene reads as an OBE outcome map rather than a
 * generic star field. Clicking a node syncs the surrounding HTML detail panel.
 */
export function CompetencyConstellationScene({
  plos = [],
  clos = [],
  selected,
  onSelect =() => {},
  active = true,
  quality = false,
  periodValue = null,
}) {
  const { isDark } = useTheme();

  return (
    <div className="relative h-full w-full" aria-hidden="true">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-indigo-500/15 blur-3xl dark:bg-indigo-500/20" />
        <div className="absolute right-6 top-6 h-24 w-24 rounded-full bg-sky-400/15 blur-2xl" />
        <div className="absolute bottom-6 left-8 h-24 w-24 rounded-full bg-emerald-400/15 blur-2xl" />
      </div>

      <Canvas
        camera={{ position: [0, 0, 9.6], fov: 46 }}
        dpr={quality ? [1, 1] : [1, 1.5]}
        gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
        style={{ background: 'transparent' }}
        frameloop="demand"
      >
        <ConstellationContent
          plos={plos}
          clos={clos}
          selected={selected}
          dark={isDark}
          active={active}
          onSelect={onSelect}
          periodValue={periodValue}
          quality={quality}
        />
        <ResponsiveCamera />
        <InvalidateOnActive active={active} />
      </Canvas>
    </div>
  );
}

export default CompetencyConstellationScene;
