import React, { useMemo } from 'react';

/**
 * Deterministic PRNG (Mulberry32) so SVG motifs NEVER jump while editing text
 */
function mulberry32(seed) {
  let a = (seed >>> 0) || 1;
  return function next() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function buildEcgPath(width, baseY, amplitude, cycles, rand) {
  const step = width / cycles;
  let d = `M -20 ${baseY.toFixed(1)}`;
  for (let i = 0; i < cycles; i++) {
    const x0 = i * step;
    const amp = amplitude * (0.82 + rand() * 0.36);
    const p1 = x0 + step * 0.12;
    const p2 = x0 + step * 0.22;
    const p3 = x0 + step * 0.31;
    const q = x0 + step * 0.38;
    const r = x0 + step * 0.43;
    const s = x0 + step * 0.48;
    const st = x0 + step * 0.56;
    const t1 = x0 + step * 0.67;
    const t2 = x0 + step * 0.78;
    const end = x0 + step;

    d += ` L ${p1.toFixed(1)} ${baseY.toFixed(1)}`;
    d += ` Q ${((p1 + p2) / 2).toFixed(1)} ${(baseY - amp * 0.16).toFixed(1)}, ${p2.toFixed(1)} ${baseY.toFixed(1)}`;
    d += ` L ${p3.toFixed(1)} ${baseY.toFixed(1)}`;
    d += ` L ${q.toFixed(1)} ${(baseY + amp * 0.18).toFixed(1)}`;
    d += ` L ${r.toFixed(1)} ${(baseY - amp).toFixed(1)}`;
    d += ` L ${s.toFixed(1)} ${(baseY + amp * 0.32).toFixed(1)}`;
    d += ` L ${st.toFixed(1)} ${baseY.toFixed(1)}`;
    d += ` Q ${t1.toFixed(1)} ${(baseY - amp * 0.28).toFixed(1)}, ${t2.toFixed(1)} ${baseY.toFixed(1)}`;
    d += ` L ${end.toFixed(1)} ${baseY.toFixed(1)}`;
  }
  return d;
}

export default function BiomedicalLayers({
  motif = 'ecg-telemetry',
  seed = 42,
  opacity = 0.1,
  width = 1080,
  height = 1350,
  theme,
  isDocument = false,
  uid = 'layer',
}) {
  // Enforce BRAND_SYSTEM.md strict opacity ceiling (slightly higher ceiling for subtle festive snowflakes)
  const isFestiveMotif = motif === 'christmas-snowflakes';
  const maxOp = isDocument ? 0.055 : isFestiveMotif ? (theme.isDark ? 0.24 : 0.16) : theme.isDark ? 0.14 : 0.10;
  const clampedOpacity = Math.max(0, Math.min(opacity, maxOp));

  const primary = theme.motifColorPrimary;
  const secondary = theme.motifColorSecondary;

  const geometry = useMemo(() => {
    const rand = mulberry32(Number(seed) || 42);

    if (motif === 'ecg-telemetry') {
      const waveCount = height > 1200 ? 3 : 2;
      const waves = [];
      const peaks = [];
      for (let w = 0; w < waveCount; w++) {
        const yFrac = waveCount === 2 ? (w === 0 ? 0.24 : 0.79) : (w === 0 ? 0.18 : w === 1 ? 0.56 : 0.85);
        const baseY = height * yFrac + (rand() - 0.5) * 40;
        const cycles = Math.max(2, Math.round(width / 340));
        const amplitude = Math.min(width, height) * (0.06 + rand() * 0.025);
        const path = buildEcgPath(width, baseY, amplitude, cycles, rand);
        waves.push({
          path,
          color: w % 2 === 0 ? primary : secondary,
          strokeWidth: w === 0 ? 2 : 1.5,
        });
        const step = width / cycles;
        for (let c = 0; c < cycles; c++) {
          if (rand() > 0.35) {
            peaks.push({
              cx: c * step + step * 0.43,
              cy: baseY - amplitude * 0.92,
              r: 3.5,
              color: w % 2 === 0 ? primary : secondary,
            });
          }
        }
      }
      return { waves, peaks };
    }

    if (motif === 'clinical-grid') {
      const major = 80;
      const minor = 16;
      const crosses = [];
      for (let x = major; x < width; x += major * 2) {
        for (let y = major; y < height; y += major * 2) {
          if (rand() > 0.35) {
            crosses.push({ x, y });
          }
        }
      }
      return { major, minor, crosses };
    }

    if (motif === 'dna-helix-lattice') {
      const rungs = [];
      const isWide = width > height;
      const count = isWide ? 18 : 22;
      const phase = rand() * Math.PI * 2;
      const centerX = isWide ? width * 0.84 : width * 0.86;
      const spanAmp = Math.min(width, height) * 0.085;
      const startY = -40;
      const endY = height + 40;
      for (let i = 0; i < count; i++) {
        const t = i / (count - 1);
        const y = startY + t * (endY - startY);
        const angle = phase + t * Math.PI * 3.4;
        const dx = Math.sin(angle) * spanAmp;
        const depth = Math.cos(angle);
        const x1 = centerX - dx;
        const x2 = centerX + dx;
        rungs.push({
          x1,
          x2,
          y,
          r1: 7 + depth * 2.5,
          r2: 7 - depth * 2.5,
          showBar: Math.abs(dx) > spanAmp * 0.24,
          swap: i % 2 === 0,
        });
      }
      // Subtle mirror helix on opposite bottom-left corner
      const mirror = [];
      const mCenterX = width * 0.1;
      for (let i = 0; i < Math.floor(count * 0.55); i++) {
        const t = i / (count - 1);
        const y = height * 0.48 + t * (height * 0.58);
        const angle = phase + 1.2 + t * Math.PI * 2.8;
        const dx = Math.sin(angle) * (spanAmp * 0.65);
        mirror.push({
          x1: mCenterX - dx,
          x2: mCenterX + dx,
          y,
          showBar: Math.abs(dx) > spanAmp * 0.18,
          swap: i % 2 === 1,
        });
      }
      return { rungs, mirror };
    }

    if (motif === 'neural-cellular-mesh') {
      const nodeCount = 28;
      const nodes = [];
      for (let i = 0; i < nodeCount; i++) {
        // Bias nodes gently toward perimeter edges so central text stays calm
        let nx = rand();
        let ny = rand();
        if (nx > 0.28 && nx < 0.72 && ny > 0.28 && ny < 0.72) {
          if (rand() > 0.5) {
            nx = nx < 0.5 ? nx * 0.45 : 1 - (1 - nx) * 0.45;
          } else {
            ny = ny < 0.5 ? ny * 0.45 : 1 - (1 - ny) * 0.45;
          }
        }
        nodes.push({
          x: nx * width,
          y: ny * height,
          r: 3 + rand() * 5,
          highlight: i % 6 === 0,
          color: i % 3 === 0 ? secondary : primary,
        });
      }
      const maxDist = Math.min(width, height) * 0.26;
      const links = [];
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const dist = Math.hypot(dx, dy);
          if (dist < maxDist) {
            links.push({
              x1: nodes[i].x,
              y1: nodes[i].y,
              x2: nodes[j].x,
              y2: nodes[j].y,
              alpha: 1 - dist / maxDist,
            });
          }
        }
      }
      return { nodes, links };
    }

    if (motif === 'biosignal-contours') {
      const curves = [];
      const lineCount = 8;
      const basePhase = rand() * Math.PI * 2;
      const freq1 = 1.6 + rand() * 0.8;
      const freq2 = 3.1 + rand() * 1.1;
      for (let c = 0; c < lineCount; c++) {
        const yOffset = height * (0.64 + (c / lineCount) * 0.34);
        const amp1 = height * (0.04 + c * 0.005);
        const amp2 = height * 0.018;
        let d = '';
        const steps = 42;
        for (let s = 0; s <= steps; s++) {
          const t = s / steps;
          const x = -20 + t * (width + 40);
          const y =
            yOffset +
            Math.sin(t * Math.PI * freq1 + basePhase + c * 0.22) * amp1 +
            Math.cos(t * Math.PI * freq2 + basePhase * 0.7 - c * 0.14) * amp2;
          d += s === 0 ? `M ${x.toFixed(1)} ${y.toFixed(1)}` : ` L ${x.toFixed(1)} ${y.toFixed(1)}`;
        }
        curves.push({
          d,
          color: c % 2 === 0 ? primary : secondary,
          width: c === 0 || c === lineCount - 1 ? 2 : 1.25,
        });
      }
      // Subtle top contour ribbon
      const topCurves = [];
      for (let c = 0; c < 4; c++) {
        const yOffset = height * (0.04 + c * 0.032);
        let d = '';
        for (let s = 0; s <= 32; s++) {
          const t = s / 32;
          const x = -20 + t * (width + 40);
          const y = yOffset + Math.sin(t * Math.PI * 1.8 + basePhase + c * 0.35) * (height * 0.028);
          d += s === 0 ? `M ${x.toFixed(1)} ${y.toFixed(1)}` : ` L ${x.toFixed(1)} ${y.toFixed(1)}`;
        }
        topCurves.push({ d, color: c % 2 === 0 ? secondary : primary });
      }
      return { curves, topCurves };
    }

    if (motif === 'christmas-snowflakes') {
      const flakes = [];
      const sparkles = [];
      const bokeh = [];
      const flakeCount = 22;
      for (let i = 0; i < flakeCount; i++) {
        // Place most snowflakes around top, bottom, and sides for clean center typography
        const zone = rand();
        let x = rand() * width;
        let y = rand() * height;
        if (zone < 0.35) {
          y = rand() * height * 0.28;
        } else if (zone < 0.68) {
          y = height * (0.72 + rand() * 0.28);
        } else if (zone < 0.84) {
          x = rand() * width * 0.22;
        } else {
          x = width * (0.78 + rand() * 0.22);
        }
        const r = 10 + rand() * 20;
        const rot = rand() * 60;
        const color = i % 3 === 0 ? '#FFD480' : i % 3 === 1 ? primary : '#FFFFFF';
        flakes.push({ x, y, r, rot, color, strokeW: r > 20 ? 1.8 : 1.3 });
      }
      for (let i = 0; i < 28; i++) {
        sparkles.push({
          x: rand() * width,
          y: rand() * height,
          s: 4 + rand() * 9,
          color: i % 2 === 0 ? '#FFE3A3' : '#FFFFFF',
          alpha: 0.45 + rand() * 0.5,
        });
      }
      for (let i = 0; i < 16; i++) {
        bokeh.push({
          x: rand() * width,
          y: rand() * height,
          r: 14 + rand() * 32,
          color: i % 3 === 0 ? '#FFA300' : i % 3 === 1 ? secondary : primary,
          alpha: 0.08 + rand() * 0.14,
        });
      }
      return { flakes, sparkles, bokeh };
    }

    return null;
  }, [motif, seed, width, height, primary, secondary]);

  if (motif === 'none' || clampedOpacity <= 0.001 || !geometry) {
    return null;
  }

  const maskId = `calm-mask-${uid}-${motif}`;
  const gridMinorId = `grid-minor-${uid}`;
  const gridMajorId = `grid-major-${uid}`;

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 1,
        opacity: clampedOpacity,
      }}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={maskId} cx="50%" cy="48%" r="65%">
          <stop offset="0%" stopColor="white" stopOpacity="0.28" />
          <stop offset="55%" stopColor="white" stopOpacity="0.72" />
          <stop offset="100%" stopColor="white" stopOpacity="1" />
        </radialGradient>
        <mask id={`${maskId}-m`}>
          <rect width={width} height={height} fill={`url(#${maskId})`} />
        </mask>

        {motif === 'clinical-grid' && (
          <>
            <pattern
              id={gridMinorId}
              width={geometry.minor}
              height={geometry.minor}
              patternUnits="userSpaceOnUse"
            >
              <path
                d={`M ${geometry.minor} 0 L 0 0 0 ${geometry.minor}`}
                fill="none"
                stroke={primary}
                strokeWidth="0.7"
                strokeOpacity="0.45"
              />
            </pattern>
            <pattern
              id={gridMajorId}
              width={geometry.major}
              height={geometry.major}
              patternUnits="userSpaceOnUse"
            >
              <rect width={geometry.major} height={geometry.major} fill={`url(#${gridMinorId})`} />
              <path
                d={`M ${geometry.major} 0 L 0 0 0 ${geometry.major}`}
                fill="none"
                stroke={primary}
                strokeWidth="1.25"
                strokeOpacity="0.9"
              />
            </pattern>
          </>
        )}
      </defs>

      <g mask={`url(#${maskId}-m)`}>
        {motif === 'ecg-telemetry' && (
          <>
            {geometry.waves.map((w, idx) => (
              <path
                key={idx}
                d={w.path}
                fill="none"
                stroke={w.color}
                strokeWidth={w.strokeWidth}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            ))}
            {geometry.peaks.map((p, idx) => (
              <g key={idx}>
                <circle cx={p.cx} cy={p.cy} r={p.r * 2.4} fill="none" stroke={p.color} strokeWidth="1" strokeOpacity="0.5" />
                <circle cx={p.cx} cy={p.cy} r={p.r} fill={p.color} />
              </g>
            ))}
          </>
        )}

        {motif === 'clinical-grid' && (
          <>
            <rect width={width} height={height} fill={`url(#${gridMajorId})`} />
            {geometry.crosses.map((c, idx) => (
              <g key={idx} stroke={secondary} strokeWidth="1.4" strokeLinecap="round">
                <line x1={c.x - 6} y1={c.y} x2={c.x + 6} y2={c.y} />
                <line x1={c.x} y1={c.y - 6} x2={c.x} y2={c.y + 6} />
              </g>
            ))}
          </>
        )}

        {motif === 'dna-helix-lattice' && (
          <>
            {geometry.rungs.map((r, idx) => (
              <g key={`r-${idx}`}>
                {r.showBar && (
                  <line
                    x1={r.x1}
                    y1={r.y}
                    x2={r.x2}
                    y2={r.y}
                    stroke={r.swap ? primary : secondary}
                    strokeWidth="4"
                    strokeLinecap="round"
                    strokeOpacity="0.85"
                  />
                )}
                <circle cx={r.x1} cy={r.y} r={Math.max(4, r.r1)} fill={r.swap ? secondary : primary} />
                <circle cx={r.x2} cy={r.y} r={Math.max(4, r.r2)} fill={r.swap ? primary : secondary} />
              </g>
            ))}
            {geometry.mirror.map((r, idx) => (
              <g key={`m-${idx}`} opacity="0.65">
                {r.showBar && (
                  <line
                    x1={r.x1}
                    y1={r.y}
                    x2={r.x2}
                    y2={r.y}
                    stroke={r.swap ? primary : secondary}
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                )}
                <circle cx={r.x1} cy={r.y} r={5} fill={r.swap ? secondary : primary} />
                <circle cx={r.x2} cy={r.y} r={5} fill={r.swap ? primary : secondary} />
              </g>
            ))}
          </>
        )}

        {motif === 'neural-cellular-mesh' && (
          <>
            {geometry.links.map((l, idx) => (
              <line
                key={`l-${idx}`}
                x1={l.x1}
                y1={l.y1}
                x2={l.x2}
                y2={l.y2}
                stroke={primary}
                strokeWidth="1.2"
                strokeOpacity={0.35 + l.alpha * 0.65}
              />
            ))}
            {geometry.nodes.map((n, idx) => (
              <g key={`n-${idx}`}>
                {n.highlight && (
                  <circle cx={n.x} cy={n.y} r={n.r * 2.6} fill="none" stroke={n.color} strokeWidth="1.2" strokeOpacity="0.6" />
                )}
                <circle cx={n.x} cy={n.y} r={n.r} fill={n.color} />
              </g>
            ))}
          </>
        )}

        {motif === 'biosignal-contours' && (
          <>
            {geometry.curves.map((c, idx) => (
              <path key={`c-${idx}`} d={c.d} fill="none" stroke={c.color} strokeWidth={c.width} />
            ))}
            {geometry.topCurves.map((c, idx) => (
              <path key={`t-${idx}`} d={c.d} fill="none" stroke={c.color} strokeWidth="1.25" strokeOpacity="0.7" />
            ))}
          </>
        )}

        {motif === 'christmas-snowflakes' && (
          <>
            {geometry.bokeh.map((b, idx) => (
              <circle key={`bk-${idx}`} cx={b.x} cy={b.y} r={b.r} fill={b.color} opacity={b.alpha} />
            ))}
            {geometry.flakes.map((f, idx) => {
              const bPos = f.r * 0.58;
              const bLen = f.r * 0.28;
              return (
                <g
                  key={`fl-${idx}`}
                  transform={`translate(${f.x.toFixed(1)}, ${f.y.toFixed(1)}) rotate(${f.rot.toFixed(1)})`}
                  stroke={f.color}
                  strokeWidth={f.strokeW}
                  strokeLinecap="round"
                  fill="none"
                >
                  {[0, 60, 120].map((deg) => (
                    <g key={deg} transform={`rotate(${deg})`}>
                      <line x1={0} y1={-f.r} x2={0} y2={f.r} />
                      <polyline points={`${-bLen},${-bPos - bLen * 0.65} 0,${-bPos} ${bLen},${-bPos - bLen * 0.65}`} />
                      <polyline points={`${-bLen},${bPos + bLen * 0.65} 0,${bPos} ${bLen},${bPos + bLen * 0.65}`} />
                    </g>
                  ))}
                  <circle cx={0} cy={0} r={Math.max(1.8, f.r * 0.14)} fill={f.color} stroke="none" />
                </g>
              );
            })}
            {geometry.sparkles.map((sp, idx) => (
              <path
                key={`sp-${idx}`}
                d={`M ${sp.x} ${sp.y - sp.s} Q ${sp.x} ${sp.y} ${sp.x + sp.s} ${sp.y} Q ${sp.x} ${sp.y} ${sp.x} ${sp.y + sp.s} Q ${sp.x} ${sp.y} ${sp.x - sp.s} ${sp.y} Q ${sp.x} ${sp.y} ${sp.x} ${sp.y - sp.s} Z`}
                fill={sp.color}
                opacity={sp.alpha}
              />
            ))}
          </>
        )}
      </g>
    </svg>
  );
}
