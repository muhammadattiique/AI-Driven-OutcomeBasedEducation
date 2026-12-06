import React, { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { useTheme } from '@/context/ThemeContext';
import { makeLabelTexture } from './sceneLabel';

const CLO_X = -3.55;
const PLO_X = 3.55;
const SPAN = 2.4;
const COURSE_PALETTE = ['#34D399', '#38BDF8', '#FBBF24', '#F472B6', '#A78BFA'];
const GAP_COLOR = '#F59E0B';
const PREVIEW_COLOR = '#FBBF24';

const WEIGHT_STYLE = {
  3: { color: '#818CF8', radius: 0.045, opacity: 0.95 },
  2: { color: '#38BDF8', radius: 0.03, opacity: 0.8 },
  1: { color: '#34D399', radius: 0.021, opacity: 0.62 },
};

function ResponsiveCamera() {
  const { camera, size } = useThree();

  useEffect(() => {
    const width = Math.max(1, size.width);
    const height = Math.max(1, size.height);
    const aspect = width / height;
    const z = Math.min(16, Math.max(9.8, 3.9 / (0.414 * Math.max(aspect, 0.5))));
    camera.position.set(0, 0, z);
    camera.lookAt(0, 0, 0);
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

function spread(index, count) {
  if (count <= 1) return 0;
  return (index / (count - 1) - 0.5) * SPAN * 2;
}

function attainmentColor(value) {
  if (value >= 80) return '#34D399';
  if (value >= 65) return '#38BDF8';
  return '#F59E0B';
}

const edgeKey = (mapping) => `${mapping.cloId}-${mapping.ploCode}`;

function buildCurve(from, to, lift) {
  const start = new THREE.Vector3(...from);
  const end = new THREE.Vector3(...to);
  const mid = start.clone().add(end).multiplyScalar(0.5);
  mid.z += lift;
  return new THREE.CatmullRomCurve3([start, mid, end]);
}

function LabelSprite({ text, subtext, position, dark, accent, scale = 0.34, opacity = 1 }) {
  const label = useMemo(() => makeLabelTexture({ text, subtext, dark, accent }),
    [text, subtext, dark, accent]
  );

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

function GuideLine({ from, to, color, opacity = 0.16 }) {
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

function CurvedEdge({ curve, color, radius, opacity }) {
  return (
    <mesh renderOrder={1}>
      <tubeGeometry args={[curve, 32, radius, 6, false]} />
      <meshBasicMaterial
        color={color}
        transparent
        opacity={opacity}
        depthWrite={false}
        toneMapped={false}
      />
    </mesh>
  );
}

function DashedEdge({ curve, color, opacity, active }) {
  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry().setFromPoints(curve.getPoints(44));
    // BufferGeometry has no computeLineDistances; Line applies it to the geometry.
    new THREE.Line(geo).computeLineDistances();
    return geo;
  }, [curve]);

  useEffect(() => () => geometry.dispose(), [geometry]);

  return (
    <line geometry={geometry} renderOrder={2}>
      <lineDashedMaterial
        color={color}
        dashSize={active ? 0.18 : 0.12}
        gapSize={0.09}
        transparent
        opacity={opacity}
        toneMapped={false}
        depthWrite={false}
      />
    </line>
  );
}

function FlowArrow({ curve, color, opacity }) {
  const { position, quaternion } = useMemo(() => {
    const point = curve.getPoint(0.56);
    const tangent = curve.getTangent(0.56).normalize;
    const quat = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), tangent);
    return { position: point.toArray, quaternion: quat };
  }, [curve]);

  return (
    <mesh position={position} quaternion={quaternion} renderOrder={3}>
      <coneGeometry args={[0.055, 0.15, 10]} />
      <meshBasicMaterial
        color={color}
        transparent
        opacity={opacity}
        toneMapped={false}
        depthWrite={false}
      />
    </mesh>
  );
}

function EdgeFlow({ curve, color, size = 0.055, opacity = 0.65, speed = 0.22, seed = 0 }) {
  const meshRef = useRef(null);
  const target = useMemo(() => new THREE.Vector3(), []);

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = (state.clock.elapsedTime * speed + seed) % 1;
    curve.getPoint(t, target);
    meshRef.current.position.copy(target);
  });

  return (
    <mesh ref={meshRef} renderOrder={4}>
      <sphereGeometry args={[size, 12, 12]} />
      <meshBasicMaterial
        color={color}
        transparent
        opacity={opacity}
        toneMapped={false}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </mesh>
  );
}

function GapRing({ radius, color, reduced }) {
  const groupRef = useRef(null);
  const arc = (Math.PI * 2) / 3 - 0.28;

  useFrame((state, delta) => {
    if (reduced || !groupRef.current) return;
    groupRef.current.rotation.z += delta * 0.32;
    const pulse = 1 + Math.sin(state.clock.elapsedTime * 2.4) * 0.05;
    groupRef.current.scale.setScalar(pulse);
  });

  return (
    <group ref={groupRef}>
      {[0, 1, 2].map((segment) => (
        <mesh key={segment} rotation={[0, 0, (segment * Math.PI * 2) / 3]}>
          <torusGeometry args={[radius, 0.014, 8, 26, arc]} />
          <meshBasicMaterial
            color={color}
            transparent
            opacity={0.85}
            toneMapped={false}
            depthWrite={false}
          />
        </mesh>
      ))}
    </group>
  );
}

function MappingNode({
  kind,
  nodeKey,
  position,
  label,
  sublabel,
  color,
  progress,
  gap,
  projected,
  dark,
  selected,
  dimmed,
  reduced,
  index,
  onSelect,
}) {
  const groupRef = useRef(null);
  const haloRef = useRef(null);
  const scaleRef = useRef(reduced ? 1 : 0.001);
  const radius = 0.23;

  useFrame((state, delta) => {
    if (!reduced && groupRef.current) {
      const targetScale = selected ? 1.18 : 1;
      const delay = index * 0.05;
      const grow = state.clock.elapsedTime > delay ? targetScale : 0.001;
      scaleRef.current = THREE.MathUtils.damp(scaleRef.current, grow, 5, delta);
      groupRef.current.scale.setScalar(scaleRef.current);
    }
    if (haloRef.current) {
      const pulse = selected && !reduced ? 1 + Math.sin(state.clock.elapsedTime * 3) * 0.08 : 1;
      haloRef.current.scale.setScalar(pulse);
    }
  });

  const handleSelect = (event) => {
    event.stopPropagation();
    document.body.style.cursor = '';
    onSelect(kind, nodeKey);
  };

  const opacity = dimmed ? 0.35 : 1;
  const progressColor = progress != null ? attainmentColor(progress) : color;

  return (
    <group ref={groupRef} position={position}>
      {selected && (
        <mesh>
          <torusGeometry args={[radius * 2.5, 0.014, 8, 64]} />
          <meshBasicMaterial color="#F8FAFC" transparent opacity={0.85} toneMapped={false} />
        </mesh>
      )}

      {progress != null && (
        <>
          <mesh>
            <torusGeometry args={[radius * 1.6, 0.008, 6, 48]} />
            <meshBasicMaterial
              color={dark ? '#334155' : '#CBD5E1'}
              transparent
              opacity={0.55}
              toneMapped={false}
            />
          </mesh>
          <mesh>
            <torusGeometry
              args={[radius * 1.6, 0.018, 8, 48, Math.PI * 2 * (Math.min(100, Math.max(0, progress)) / 100)]}
            />
            <meshBasicMaterial
              color={progressColor}
              transparent
              opacity={selected ? 1 : 0.85}
              toneMapped={false}
            />
          </mesh>
        </>
      )}

      {gap && <GapRing radius={radius * 2.15} color={projected ? PREVIEW_COLOR : GAP_COLOR} reduced={reduced} />}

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
        <sphereGeometry args={[radius, 22, 22]} />
        <meshBasicMaterial color={color} transparent opacity={opacity} toneMapped={false} />
      </mesh>

      <mesh ref={haloRef}>
        <sphereGeometry args={[radius * 2.6, 18, 18]} />
        <meshBasicMaterial
          color={color}
          transparent
          opacity={(selected ? 0.32 : gap ? 0.24 : 0.15) * opacity}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
          toneMapped={false}
        />
      </mesh>

      <LabelSprite
        text={label}
        subtext={sublabel}
        position={[0, 0.62, 0.08]}
        dark={dark}
        accent={color}
        scale={0.33}
        opacity={dimmed ? 0.35 : 1}
      />

      {gap && (
        <LabelSprite
          text={projected ? 'PREVIEW' : 'GAP'}
          subtext={projected ? 'Simulated CLO link' : 'No CLO mapped'}
          position={[0, -0.64, 0.1]}
          dark={dark}
          accent={projected ? PREVIEW_COLOR : GAP_COLOR}
          scale={0.22}
          opacity={dimmed ? 0.3 : 0.96}
        />
      )}
    </group>
  );
}

function GraphContent({
  clos,
  plos,
  mappings,
  drafts,
  recommendations,
  showGaps,
  selection,
  dark,
  reduced,
  onSelect,
}) {
  const rigRef = useRef(null);

  const courseColorMap = useMemo(() => {
    const map = new Map();
    clos.forEach((clo) => {
      if (!map.has(clo.courseCode)) {
        map.set(clo.courseCode, COURSE_PALETTE[map.size % COURSE_PALETTE.length]);
      }
    });
    return map;
  }, [clos]);

  const cloPositions = useMemo(() => {
    const map = new Map();
    clos.forEach((clo, index) => {
      map.set(clo.id, [CLO_X, spread(index, clos.length), 0]);
    });
    return map;
  }, [clos]);

  const ploPositions = useMemo(() => {
    const map = new Map();
    plos.forEach((plo, index) => {
      map.set(plo.code, [PLO_X, spread(index, plos.length), 0]);
    });
    return map;
  }, [plos]);

  const draftKeySet = useMemo(() => new Set((drafts || []).map(edgeKey)), [drafts]);

  // Actual mappings plus any simulated (draft) links, without duplicates.
  const effectiveMappings = useMemo(() => {
    const seen = new Set(mappings.map(edgeKey));
    const merged = [...mappings];
    (drafts || []).forEach((draft) => {
      const key = edgeKey(draft);
      if (!seen.has(key)) {
        seen.add(key);
        merged.push(draft);
      }
    });
    return merged;
  }, [mappings, drafts]);

  const actualMappedPlos = useMemo(() => new Set(mappings.map((mapping) => mapping.ploCode)), [mappings]);
  const effectiveMappedPlos = useMemo(() => new Set(effectiveMappings.map((mapping) => mapping.ploCode)),
    [effectiveMappings]
  );

  const { relatedClos, relatedPlos } = useMemo(() => {
    const closSet = new Set();
    const plosSet = new Set();
    if (!selection) return { relatedClos: closSet, relatedPlos: plosSet };
    effectiveMappings.forEach((mapping) => {
      if (selection.kind === 'clo' && mapping.cloId === selection.id) {
        closSet.add(mapping.cloId);
        plosSet.add(mapping.ploCode);
      }
      if (selection.kind === 'plo' && mapping.ploCode === selection.code) {
        closSet.add(mapping.cloId);
        plosSet.add(mapping.ploCode);
      }
    });
    return { relatedClos: closSet, relatedPlos: plosSet };
  }, [effectiveMappings, selection]);

  const edges = useMemo(() =>
      effectiveMappings
        .map((mapping) => {
          const from = cloPositions.get(mapping.cloId);
          const to = ploPositions.get(mapping.ploCode);
          if (!from || !to) return null;
          const lift = 0.32 + (mapping.weight || 1) * 0.04;
          return {
            mapping,
            curve: buildCurve(from, to, lift),
            isDraft: draftKeySet.has(edgeKey(mapping)),
          };
        })
        .filter(Boolean),
    [effectiveMappings, cloPositions, ploPositions, draftKeySet]
  );

  // Suggested links for gap PLOs: drawn dashed until the user previews/applies them.
  const recommendationEdges = useMemo(() => {
    if (!showGaps) return [];
    const taken = new Set(effectiveMappings.map(edgeKey));
    return (recommendations || [])
      .map((recommendation) => {
        if (taken.has(edgeKey(recommendation))) return null;
        const from = cloPositions.get(recommendation.cloId);
        const to = ploPositions.get(recommendation.ploCode);
        if (!from || !to) return null;
        return { recommendation, curve: buildCurve(from, to, 0.2) };
      })
      .filter(Boolean);
  }, [recommendations, effectiveMappings, cloPositions, ploPositions, showGaps]);

  useFrame((state, delta) => {
    if (reduced || !rigRef.current) return;
    rigRef.current.rotation.x = THREE.MathUtils.damp(rigRef.current.rotation.x, state.pointer.y * 0.03, 2.5, delta);
    rigRef.current.rotation.y = THREE.MathUtils.damp(rigRef.current.rotation.y, state.pointer.x * 0.06, 2.5, delta);
  });

  const hasSelection = Boolean(selection);
  const edgeActive = (mapping) => {
    if (!hasSelection) return false;
    if (selection.kind === 'clo') return mapping.cloId === selection.id;
    return mapping.ploCode === selection.code;
  };

  return (
    <>
      <ambientLight intensity={1} />
      <group ref={rigRef}>
        <GuideLine from={[CLO_X, -3.15, 0]} to={[CLO_X, 3.15, 0]} color={dark ? '#34D399' : '#059669'} opacity={0.16} />
        <GuideLine from={[PLO_X, -3.15, 0]} to={[PLO_X, 3.15, 0]} color={dark ? '#818CF8' : '#4F46E5'} opacity={0.18} />

        <LabelSprite
          text="CLO"
          subtext="Course outcomes"
          position={[CLO_X, 3.55, 0.1]}
          dark={dark}
          accent="#34D399"
          scale={0.29}
        />
        <LabelSprite
          text="PLO"
          subtext="Program outcomes"
          position={[PLO_X, 3.55, 0.1]}
          dark={dark}
          accent="#818CF8"
          scale={0.29}
        />
        <LabelSprite
          text="Feeds forward"
          subtext="CLO → PLO alignment"
          position={[0, -3.5, 0.1]}
          dark={dark}
          accent="#38BDF8"
          scale={0.27}
        />

        {recommendationEdges.map(({ recommendation, curve }) => {
          const active =
            hasSelection &&
            ((selection.kind === 'clo' && recommendation.cloId === selection.id) ||
              (selection.kind === 'plo' && recommendation.ploCode === selection.code));
          const dim = hasSelection && !active;
          return (
            <group key={`rec-${edgeKey(recommendation)}`}>
              <DashedEdge
                curve={curve}
                color={GAP_COLOR}
                opacity={active ? 0.95 : dim ? 0.1 : 0.55}
                active={active}
              />
              {!dim && (
                <EdgeFlow
                  curve={curve}
                  color={GAP_COLOR}
                  size={active ? 0.06 : 0.038}
                  opacity={active ? 0.95 : 0.45}
                  speed={active ? 0.3 : 0.12}
                  seed={0.4}
                />
              )}
            </group>
          );
        })}

        {edges.map(({ mapping, curve, isDraft }) => {
          const style = WEIGHT_STYLE[mapping.weight] || WEIGHT_STYLE[1];
          const active = edgeActive(mapping);
          const related = !hasSelection || active || isDraft;
          const color = isDraft ? PREVIEW_COLOR : style.color;
          return (
            <group key={edgeKey(mapping)}>
              <CurvedEdge
                curve={curve}
                color={color}
                radius={(isDraft ? 0.038 : style.radius) * (active ? 1.6 : 1)}
                opacity={related ? (isDraft ? 0.98 : style.opacity) : 0.05}
              />
              {related && (
                <>
                  <FlowArrow curve={curve} color={color} opacity={active ? 0.95 : isDraft ? 0.7 : 0.4} />
                  <EdgeFlow
                    curve={curve}
                    color={color}
                    size={active ? 0.085 : isDraft ? 0.065 : 0.05}
                    opacity={active ? 1 : isDraft ? 0.8 : 0.55}
                    speed={active ? 0.42 : isDraft ? 0.34 : 0.16 + (mapping.weight || 1) * 0.04}
                    seed={(mapping.weight || 1) * 0.21}
                  />
                </>
              )}
            </group>
          );
        })}

        {clos.map((clo, index) => {
          const position = cloPositions.get(clo.id);
          if (!position) return null;
          const selected = selection?.kind === 'clo' && selection.id === clo.id;
          const dimmed = hasSelection && !selected && !relatedClos.has(clo.id);
          return (
            <MappingNode
              key={clo.id}
              kind="clo"
              nodeKey={clo.id}
              index={index}
              position={position}
              label={clo.code}
              sublabel={`${clo.courseCode} · ${clo.bloomLevel}`}
              color={courseColorMap.get(clo.courseCode) || '#34D399'}
              dark={dark}
              selected={selected}
              dimmed={dimmed}
              reduced={reduced}
              onSelect={onSelect}
            />
          );
        })}

        {plos.map((plo, index) => {
          const position = ploPositions.get(plo.code);
          if (!position) return null;
          const selected = selection?.kind === 'plo' && selection.code === plo.code;
          const dimmed = hasSelection && !selected && !relatedPlos.has(plo.code);
          const gap = showGaps && !actualMappedPlos.has(plo.code);
          const projected = gap && effectiveMappedPlos.has(plo.code);
          const linkCount = effectiveMappings.filter((mapping) => mapping.ploCode === plo.code).length;
          const attainment = Math.round(plo.attainment ?? 0);
          return (
            <MappingNode
              key={plo.code}
              kind="plo"
              nodeKey={plo.code}
              index={index}
              position={position}
              label={plo.code}
              sublabel={
                gap
                  ? `${attainment}% · ${projected ? 'preview link' : 'no CLO mapped'}`
                  : `${attainment}% · ${linkCount} link${linkCount === 1 ? '' : 's'}`
              }
              color={gap ? (projected ? PREVIEW_COLOR : GAP_COLOR) : '#818CF8'}
              progress={plo.attainment ?? 0}
              gap={gap}
              projected={projected}
              dark={dark}
              selected={selected}
              dimmed={dimmed}
              reduced={reduced}
              onSelect={onSelect}
            />
          );
        })}
      </group>
    </>
  );
}

/**
 * WebGL CLO↔PLO mapping graph. Curved, weighted links flow from course outcomes
 * into programme outcomes with directional arrowheads. Gap PLOs pulse with a
 * warning ring and dashed "suggested link" arcs; simulated drafts render as
 * solid amber links so a what-if fix can be previewed before it is applied.
 * Clicking a node traces every related outcome while dimming the rest, and the
 * editable matrix stays available as the 2D view.
 */
export function MappingGraphScene({
  clos = [],
  plos = [],
  mappings = [],
  drafts = [],
  recommendations = [],
  showGaps = true,
  quality = false,
  selection = null,
  onSelect =() => {},
  active = true,
}) {
  const { isDark } = useTheme();
  const reduced = useReducedMotion();

  return (
    <div className="relative h-full w-full" aria-hidden="true">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-[16%] top-1/2 h-40 w-40 -translate-y-1/2 rounded-full bg-emerald-500/10 blur-3xl" />
        <div className="absolute right-[16%] top-1/2 h-44 w-44 -translate-y-1/2 rounded-full bg-indigo-500/15 blur-3xl" />
        <div className="absolute left-1/2 top-1/2 h-36 w-36 -translate-x-1/2 -translate-y-1/2 rounded-full bg-sky-400/10 blur-3xl" />
      </div>

      <Canvas
        camera={{ position: [0, 0, 13], fov: 45 }}
        dpr={[1, 1.75]}
        gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
        style={{ background: 'transparent' }}
        frameloop={reduced || !active || quality ? 'demand' : 'always'}
      >
        <GraphContent
          clos={clos}
          plos={plos}
          mappings={mappings}
          drafts={drafts}
          recommendations={recommendations}
          showGaps={showGaps}
          selection={selection}
          dark={isDark}
          reduced={reduced}
          onSelect={onSelect}
        />
        <ResponsiveCamera />
      </Canvas>
    </div>
  );
}

export default MappingGraphScene;
