import React, { useEffect, useRef, useState } from 'react';
import { useTheme } from '@/context/ThemeContext';
import { cn } from '@/utils/helpers';

const OBE_NODES = [
  { label: 'CLO-1', color: '#10B981', radius: 6.5 },
  { label: 'CLO-2', color: '#2563EB', radius: 6.5 },
  { label: 'CLO-3', color: '#F59E0B', radius: 7 },
  { label: 'CLO-4', color: '#5B54F0', radius: 6.5 },
  { label: 'PLO-1', color: '#4F46E5', radius: 7.5 },
  { label: 'PLO-3', color: '#0EA5E9', radius: 7 },
  { label: 'PLO-4', color: '#8B5CF6', radius: 7 },
  { label: 'PLO-5', color: '#10B981', radius: 7.5 },
  { label: 'Bloom C6', color: '#6366F1', radius: 6 },
  { label: 'NLP Parser', color: '#22D3EE', radius: 6.5 },
  { label: 'NCEAC SAR', color: '#34D399', radius: 7.5 },
  { label: 'CQI Loop', color: '#FBBF24', radius: 6.5 },
  { label: 'AI RAG', color: '#A78BFA', radius: 7 },
  { label: 'Predictive AI', color: '#3B82F6', radius: 6.5 },
];

// Fibonacci sphere distribution for balanced 3D placement
function generateSpherePoints(count) {
  const pts = [];
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const theta = goldenAngle * i;
    pts.push({
      x: Math.cos(theta) * r,
      y,
      z: Math.sin(theta) * r,
      ...OBE_NODES[i],
    });
  }
  return pts;
}

/**
 * Interactive 3D Outcome Intelligence Lattice rendered on HTML5 Canvas
 * Supports drag-to-orbit, depth-sorted nodes/edges, and Light/Dark theme polarity.
 */
export function OutcomeLattice3D({ className, compact = false, showLabels = true, height = 360 }) {
  const canvasRef = useRef(null);
  const { isDark } = useTheme();
  const [dragging, setDragging] = useState(false);

  const rotRef = useRef({ rx: 0.35, ry: 0.4, vx: 0.0022, vy: 0.0045 });
  const dragRef = useRef({ active: false, lastX: 0, lastY: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const nodes = generateSpherePoints(OBE_NODES.length);
    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let rafId;
    const resize =() => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const render =() => {
      const rect = canvas.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;
      ctx.clearRect(0, 0, w, h);

      if (!dragRef.current.active && !prefersReduced) {
        rotRef.current.ry += rotRef.current.vy;
        rotRef.current.rx += Math.sin(Date.now() * 0.0004) * 0.0008;
      }

      const { rx, ry } = rotRef.current;
      const cosX = Math.cos(rx);
      const sinX = Math.sin(rx);
      const cosY = Math.cos(ry);
      const sinY = Math.sin(ry);

      const sphereRadius = Math.min(w, h) * (compact ? 0.34 : 0.35);
      const fov = sphereRadius * 3.1;
      const cx = w / 2;
      const cy = h / 2;

      const projected = nodes.map((n, idx) => {
        // Rotate around Y then X
        const x1 = n.x * cosY - n.z * sinY;
        const z1 = n.x * sinY + n.z * cosY;
        const y2 = n.y * cosX - z1 * sinX;
        const z2 = n.y * sinX + z1 * cosX;

        const scale = fov / (fov + z2 * sphereRadius + sphereRadius * 0.5);
        return {
          idx,
          sx: cx + x1 * sphereRadius * scale,
          sy: cy + y2 * sphereRadius * scale,
          z: z2,
          scale,
          ...n,
        };
      });

      // Draw subtle orbital wire ring
      ctx.save();
      ctx.beginPath();
      ctx.ellipse(cx, cy, sphereRadius * 1.06, sphereRadius * 0.34, 0.25, 0, Math.PI * 2);
      ctx.strokeStyle = isDark ? 'rgba(99, 102, 241, 0.16)' : 'rgba(79, 70, 229, 0.14)';
      ctx.lineWidth = 1.2;
      ctx.stroke();
      ctx.restore();

      // Draw 3D edges between nearby nodes
      for (let i = 0; i < projected.length; i++) {
        for (let j = i + 1; j < projected.length; j++) {
          const a = projected[i];
          const b = projected[j];
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const dz = nodes[i].z - nodes[j].z;
          const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
          if (dist < 1.28) {
            const avgZ = (a.z + b.z) / 2;
            const alpha = Math.max(0.06, Math.min(0.45, (1 - avgZ) * 0.24));
            ctx.beginPath();
            ctx.moveTo(a.sx, a.sy);
            ctx.lineTo(b.sx, b.sy);
            ctx.strokeStyle = isDark
              ? `rgba(129, 140, 248, ${alpha})`
              : `rgba(79, 70, 229, ${alpha * 0.85})`;
            ctx.lineWidth = 1.1;
            ctx.stroke();
          }
        }
      }

      // Depth-sort nodes back to front (painter's algorithm)
      const sorted = [...projected].sort((a, b) => b.z - a.z);

      for (const p of sorted) {
        const depthAlpha = Math.max(0.32, Math.min(1, 0.72 - p.z * 0.35));
        const r = p.radius * p.scale * (compact ? 0.85 : 1.05);

        // Soft outer glow
        const grad = ctx.createRadialGradient(p.sx, p.sy, 0, p.sx, p.sy, r * 2.8);
        grad.addColorStop(0, `${p.color}55`);
        grad.addColorStop(1, 'transparent');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(p.sx, p.sy, r * 2.8, 0, Math.PI * 2);
        ctx.fill();

        // Core sphere dot
        ctx.globalAlpha = depthAlpha;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.sx, p.sy, r, 0, Math.PI * 2);
        ctx.fill();

        // Specular highlight dot
        ctx.fillStyle = 'rgba(255,255,255,0.7)';
        ctx.beginPath();
        ctx.arc(p.sx - r * 0.3, p.sy - r * 0.3, r * 0.28, 0, Math.PI * 2);
        ctx.fill();

        if (showLabels && p.z < 0.55) {
          ctx.font = `600 ${Math.round(10.5 * p.scale)}px Inter, system-ui, sans-serif`;
          ctx.textAlign = 'center';
          ctx.fillStyle = isDark
            ? `rgba(241, 245, 249, ${depthAlpha})`
            : `rgba(16, 27, 53, ${depthAlpha})`;
          ctx.fillText(p.label, p.sx, p.sy - r - 6);
        }
        ctx.globalAlpha = 1;
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [isDark, compact, showLabels]);

  const handlePointerDown = (e) => {
    dragRef.current = { active: true, lastX: e.clientX, lastY: e.clientY };
    setDragging(true);
  };

  const handlePointerMove = (e) => {
    if (!dragRef.current.active) return;
    const dx = e.clientX - dragRef.current.lastX;
    const dy = e.clientY - dragRef.current.lastY;
    rotRef.current.ry += dx * 0.008;
    rotRef.current.rx += dy * 0.008;
    dragRef.current.lastX = e.clientX;
    dragRef.current.lastY = e.clientY;
  };

  const handlePointerUp =() => {
    dragRef.current.active = false;
    setDragging(false);
  };

  return (
    <div
      className={cn('relative select-none', dragging ? 'cursor-grabbing' : 'cursor-grab', className)}
      style={{ height }}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerLeave={handlePointerUp}
      role="img"
      aria-label="Interactive 3D OBE Outcome Lattice connecting CLOs, PLOs, Bloom levels, and NCEAC CQI nodes"
    >
      <canvas ref={canvasRef} className="w-full h-full block" />
      {!compact && (
        <span className="pointer-events-none absolute bottom-3 right-3 rounded-full border border-slate-200/80 dark:border-[#24365A] bg-white/80 dark:bg-[#111C33]/80 backdrop-blur-md px-3 py-1 text-[10px] font-medium text-slate-500 dark:text-slate-300">
          Drag to orbit 3D lattice
        </span>
      )}
    </div>
  );
}
