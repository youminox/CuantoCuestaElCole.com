"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { scrollToCalculator, scrollToSchoolFinder } from "@/lib/chat-constants";

const HERO_LINKS = [
  { href: "/colegios/", label: "COLEGIOS" },
  { href: "/calculadora/", label: "CALCULADORA" },
  { href: "/pensiones-colegios-y-presupuesto-escolar/", label: "PENSIONES" },
  { href: "/calculadoras-cientificas-y-graficas/", label: "ÚTILES Y TECH" },
  { href: "/guias/", label: "GUÍAS" },
];

type PaletteTheme = "logios" | "academia" | "pergamino";

const THEMES: Record<
  PaletteTheme,
  {
    label: string;
    bgStyle: string;
    dotRgb: string;
    textClass: string;
    accent: string;
  }
> = {
  logios: {
    label: "Logios Terracota",
    bgStyle: "radial-gradient(ellipse 74% 68% at 50% 62%, #862a1a 0%, #742215 48%, #5b180e 100%)",
    dotRgb: "239, 227, 207",
    textClass: "text-[#efe3cf]",
    accent: "#eb8228",
  },
  academia: {
    label: "Pizarra Clásica",
    bgStyle: "radial-gradient(ellipse 74% 68% at 50% 62%, #24342d 0%, #17231e 50%, #0e1613 100%)",
    dotRgb: "238, 232, 217",
    textClass: "text-[#eee8d9]",
    accent: "#e69a35",
  },
  pergamino: {
    label: "Tinta Óxido",
    bgStyle: "radial-gradient(ellipse 74% 68% at 50% 62%, #3a231c 0%, #261611 52%, #170d0a 100%)",
    dotRgb: "242, 230, 212",
    textClass: "text-[#f2e6d4]",
    accent: "#f08c2e",
  },
};

interface BustPoint {
  x: number;
  y: number;
  z: number;
  nx: number;
  ny: number;
  nz: number;
  curl: number;
}

/**
 * Generates a high-detail classical bearded philosopher bust point surface
 * (cranial dome, brow ridge, nose, cheekbones, sculpted curly beard & hair, draped shoulders)
 * rendered dynamically in 3D halftone dot-matrix at 60fps.
 */
function buildClassicalBustPoints(): BustPoint[] {
  const pts: BustPoint[] = [];

  // 1. Head & sculpted hair/beard spherical-harmonic mesh
  const latSteps = 64;
  const lonSteps = 92;
  for (let i = 2; i < latSteps - 1; i++) {
    const v = i / latSteps; // 0 = top of crown, 1 = base of chin/beard
    const phi = v * Math.PI;
    const sinP = Math.sin(phi);
    const cosP = Math.cos(phi);

    for (let j = 0; j < lonSteps; j++) {
      const u = j / lonSteps;
      const theta = u * Math.PI * 2; // 0 = front (+z)
      const sinT = Math.sin(theta);
      const cosT = Math.cos(theta);

      // Base cranium ellipsoid (taller than wide, deeper front-to-back)
      let rx = 0.78;
      let ry = 1.05;
      let rz = 0.88;

      // Sculptural anatomical modulation
      const frontFactor = Math.max(0, cosT);
      const faceCenter = Math.exp(-Math.pow(sinT / 0.42, 2));

      // Forehead slight flattening + brow ridge around v ~ 0.38
      const brow = Math.exp(-Math.pow((v - 0.39) / 0.055, 2)) * frontFactor * 0.085;
      // Eye sockets recessed around v ~ 0.45, |sinT| ~ 0.27
      const leftEye =
        Math.exp(-Math.pow((v - 0.455) / 0.045, 2)) *
        Math.exp(-Math.pow((sinT - 0.26) / 0.13, 2)) *
        frontFactor;
      const rightEye =
        Math.exp(-Math.pow((v - 0.455) / 0.045, 2)) *
        Math.exp(-Math.pow((sinT + 0.26) / 0.13, 2)) *
        frontFactor;
      const eyeRecess = (leftEye + rightEye) * 0.11;

      // Classical Greek straight nose ridge around v = 0.42..0.58
      const nose =
        Math.exp(-Math.pow((v - 0.505) / 0.075, 2)) *
        Math.exp(-Math.pow(sinT / 0.095, 2)) *
        frontFactor *
        0.19;

      // Cheekbones around v ~ 0.54
      const cheeks =
        Math.exp(-Math.pow((v - 0.54) / 0.075, 2)) *
        (Math.exp(-Math.pow((sinT - 0.36) / 0.17, 2)) +
          Math.exp(-Math.pow((sinT + 0.36) / 0.17, 2))) *
        frontFactor *
        0.065;

      // Curly hair crown & sides/back (v < 0.58 when not on central face)
      const isHairZone = v < 0.32 || (v < 0.66 && (cosT < 0.38 || Math.abs(sinT) > 0.52));
      const hairCurls = isHairZone
        ? (Math.sin(theta * 11 + v * 16) * 0.5 + Math.cos(theta * 7 - v * 21) * 0.5) * 0.075 + 0.06
        : 0;

      // Full classical philosopher beard (v > 0.57 on front & lower jaw)
      const beardMask = Math.max(0, Math.min(1, (v - 0.56) / 0.12)) * (0.35 + 0.65 * frontFactor);
      const beardVolume =
        beardMask *
        (0.14 * Math.sin((v - 0.55) * Math.PI * 1.45) +
          0.07 * (Math.sin(theta * 14 + v * 24) * 0.55 + Math.cos(theta * 9 - v * 18) * 0.45));

      // Mustache arch under nose
      const mustache =
        Math.exp(-Math.pow((v - 0.61) / 0.04, 2)) *
        Math.exp(-Math.pow(sinT / 0.32, 2)) *
        frontFactor *
        0.085;

      const radial = 1 + brow - eyeRecess + nose + cheeks + hairCurls + beardVolume + mustache;

      // Taper chin/beard gracefully downward
      const beardElong = v > 0.66 ? (v - 0.66) * 0.62 * (0.45 + 0.55 * faceCenter * frontFactor) : 0;

      const x = sinP * sinT * rx * radial;
      const y = -cosP * ry * radial - 0.46 - beardElong * 0.35;
      const z = sinP * cosT * rz * radial;

      // Approximate outward normal with micro-curl perturbation
      const curlShade = isHairZone || beardMask > 0.25 ? Math.sin(theta * 13 + v * 22) * 0.35 : 0;
      const len = Math.hypot(x, y + 0.46, z) || 1;
      pts.push({
        x,
        y: -y - 0.72, // y negative = top, positive = bottom
        z,
        nx: (sinP * sinT + curlShade * 0.25) / (len * 0.9 + 0.15),
        ny: (-cosP + curlShade * 0.15) / (len * 0.9 + 0.15),
        nz: (sinP * cosT + nose * 1.4 - eyeRecess * 1.5) / (len * 0.9 + 0.15),
        curl: Math.abs(curlShade),
      });
    }
  }

  // 2. Neck & Classical Draped Bust Shoulders (bottom-anchored like Logios)
  const torsoRows = 30;
  const torsoCols = 72;
  for (let r = 0; r < torsoRows; r++) {
    const t = r / (torsoRows - 1); // 0 = neck under beard, 1 = broad chest base
    const y = 0.68 + t * 0.98;
    // Neck widens smoothly into sculpted marble shoulders
    const widthX = 0.42 + Math.pow(t, 0.78) * 1.18;
    const depthZ = 0.42 + Math.pow(t, 0.85) * 0.52;

    for (let c = 0; c < torsoCols; c++) {
      const theta = (c / torsoCols) * Math.PI * 2;
      const sinT = Math.sin(theta);
      const cosT = Math.cos(theta);

      // Diagonal toga drapery folds across chest
      const foldWave =
        t > 0.22
          ? Math.sin(sinT * 5.2 + t * 8.5) * 0.055 * (0.4 + 0.6 * Math.max(0, cosT))
          : 0;
      const x = sinT * widthX * (1 + foldWave);
      const z = cosT * depthZ * (1 + foldWave * 1.2);

      // Slight rounded classical bust bottom edge
      if (t > 0.86 && Math.abs(sinT) > 0.82) continue;

      pts.push({
        x,
        y,
        z,
        nx: sinT * 0.85 + foldWave * 2.1,
        ny: -0.18 + t * 0.15,
        nz: cosT * 0.9 + foldWave * 1.8,
        curl: Math.abs(foldWave) * 4,
      });
    }
  }

  return pts;
}

export default function LogiosPhilosophyHero({
  publishedCount,
  schoolsCount,
}: {
  publishedCount: number;
  schoolsCount: number;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const stageRef = useRef<HTMLElement | null>(null);
  const [theme, setTheme] = useState<PaletteTheme>("logios");
  const [mobileMenu, setMobileMenu] = useState(false);

  const activeTheme = THEMES[theme];

  useEffect(() => {
    const canvas = canvasRef.current;
    const stage = stageRef.current;
    if (!canvas || !stage) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const points = buildClassicalBustPoints();
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = 0;
    let isVisible = true;

    let targetRotY = -0.22; // classic three-quarter bust orientation
    let targetRotX = 0.04;
    let currentRotY = -0.22;
    let currentRotX = 0.04;
    let pointerActive = false;

    const resize = () => {
      const rect = stage.getBoundingClientRect();
      width = Math.max(320, Math.floor(rect.width));
      height = Math.max(540, Math.floor(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
    };

    resize();
    window.addEventListener("resize", resize);

    const onPointerMove = (e: PointerEvent) => {
      const rect = stage.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
      const ny = ((e.clientY - rect.top) / Math.max(1, rect.height)) * 2 - 1;
      pointerActive = true;
      // Cursor drives smooth 3D rotation up to ~68 degrees left/right just like Logios
      targetRotY = nx * 1.18;
      targetRotX = Math.max(-0.24, Math.min(0.24, ny * 0.22));
    };

    const onPointerLeave = () => {
      pointerActive = false;
    };

    stage.addEventListener("pointermove", onPointerMove, { passive: true });
    stage.addEventListener("pointerleave", onPointerLeave, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    observer.observe(stage);

    // Ordered Bayer 4x4 threshold matrix for crisp editorial halftone stippling
    const bayer4 = [
      [0, 8, 2, 10],
      [12, 4, 14, 6],
      [3, 11, 1, 9],
      [15, 7, 13, 5],
    ];

    const dotRgb = THEMES[theme].dotRgb;
    const startTime = performance.now();

    const renderFrame = (now: number) => {
      rafId = window.requestAnimationFrame(renderFrame);
      if (!isVisible && now - startTime > 300) return;

      const elapsed = (now - startTime) * 0.001;
      if (!pointerActive && !reducedMotion) {
        targetRotY = -0.18 + Math.sin(elapsed * 0.55) * 0.42;
        targetRotX = Math.cos(elapsed * 0.38) * 0.06;
      }

      const ease = reducedMotion ? 1 : 0.075;
      currentRotY += (targetRotY - currentRotY) * ease;
      currentRotX += (targetRotX - currentRotX) * ease;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      // Halftone grid pitch scales cleanly with viewport
      const cell = width < 640 ? 5.2 : 6.0;
      const cols = Math.ceil(width / cell);
      const rows = Math.ceil(height / cell);

      // Compact z-buffer & luminance grid for crisp zero-overlap dot-matrix shading
      const zBuf = new Float32Array(cols * rows);
      const lBuf = new Float32Array(cols * rows);
      zBuf.fill(-999);

      const cosY = Math.cos(currentRotY);
      const sinY = Math.sin(currentRotY);
      const cosX = Math.cos(currentRotX);
      const sinX = Math.sin(currentRotX);

      // Position bust bottom-anchored & centered, spanning ~82% height like Logios
      const scale = Math.min(width * 0.34, height * 0.395);
      const cx = width * 0.5;
      const cy = height * 0.535;

      // Key light upper-left + soft fill rim light
      const lx = -0.45;
      const ly = -0.52;
      const lz = 0.72;

      for (let i = 0; i < points.length; i++) {
        const p = points[i];

        // Rotate Y then X
        const x1 = p.x * cosY + p.z * sinY;
        const z1 = -p.x * sinY + p.z * cosY;
        const y2 = p.y * cosX - z1 * sinX;
        const z2 = p.y * sinX + z1 * cosX;

        // Rotate normal
        const nx1 = p.nx * cosY + p.nz * sinY;
        const nz1 = -p.nx * sinY + p.nz * cosY;
        const ny2 = p.ny * cosX - nz1 * sinX;
        const nz2 = p.ny * sinX + nz1 * cosX;

        if (nz2 < -0.25) continue; // back-face cull

        const persp = 4.2 / (4.2 - z2 * 0.55);
        const sx = cx + x1 * scale * persp;
        const sy = cy + y2 * scale * persp;

        const gx = Math.round(sx / cell);
        const gy = Math.round(sy / cell);
        if (gx < 0 || gx >= cols || gy < 0 || gy >= rows) continue;

        const idx = gy * cols + gx;
        if (z2 > zBuf[idx]) {
          zBuf[idx] = z2;
          const nLen = Math.hypot(nx1, ny2, nz2) || 1;
          const diff = Math.max(0, (nx1 * lx + ny2 * ly + nz2 * lz) / nLen);
          const rim = Math.pow(Math.max(0, 1 - Math.abs(nz2 / nLen)), 2.2) * 0.38;
          const lum = Math.min(1, 0.16 + diff * 0.78 + rim + p.curl * 0.12);
          lBuf[idx] = lum;
        }
      }

      // Draw halftone & micro-grid parchment dots
      for (let gy = 0; gy < rows; gy++) {
        const py = gy * cell + cell * 0.5;
        const rowOff = gy * cols;
        const bRow = bayer4[gy & 3];
        for (let gx = 0; gx < cols; gx++) {
          const idx = rowOff + gx;
          if (zBuf[idx] < -500) continue;

          const lum = lBuf[idx];
          const threshold = (bRow[gx & 3] + 0.5) / 16;
          if (lum < threshold * 0.34) continue;

          const px = gx * cell + cell * 0.5;
          const alpha = Math.min(0.96, 0.24 + lum * 0.78);
          ctx.fillStyle = `rgba(${dotRgb}, ${alpha.toFixed(2)})`;

          if (lum > 0.72) {
            // High-density halftone square print cell
            const s = cell * (0.48 + (lum - 0.72) * 1.15);
            ctx.fillRect(px - s * 0.5, py - s * 0.5, s, s);
          } else if (lum > 0.42) {
            // Mid-tone crisp dotted print
            const r = cell * (0.2 + (lum - 0.42) * 0.58);
            ctx.beginPath();
            ctx.arc(px, py, r, 0, Math.PI * 2);
            ctx.fill();
          } else {
            // Shadow stipple cross-dot
            const s = cell * 0.28;
            ctx.fillRect(px - s * 0.5, py - s * 0.5, s, s);
          }
        }
      }

      if (reducedMotion) {
        window.cancelAnimationFrame(rafId);
      }
    };

    rafId = window.requestAnimationFrame(renderFrame);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      stage.removeEventListener("pointermove", onPointerMove);
      stage.removeEventListener("pointerleave", onPointerLeave);
      observer.disconnect();
    };
  }, [theme]);

  return (
    <section
      ref={stageRef}
      className="logios-hero-stage relative flex min-h-[670px] flex-col justify-between sm:min-h-[750px] lg:min-h-[820px]"
      style={{ background: activeTheme.bgStyle }}
    >
      <div className="logios-grain" aria-hidden="true" />

      {/* Interactive 3D Halftone Bust Canvas (Logios AI Philosophy Signature Effect) */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 h-full w-full"
      />

      {/* TOP MINIMAL CENTERED NAVBAR + RIGHT OUTLINED CTA (Exact Logios HUD) */}
      <div className="relative z-20 mx-auto flex w-full max-w-[1360px] items-center justify-between px-5 pt-6 sm:px-10 sm:pt-8">
        <Link
          href="/"
          className={`font-mono text-[11px] font-bold uppercase tracking-[0.2em] ${activeTheme.textClass} opacity-90 hover:opacity-100`}
        >
          CuantoCuestaElCole
        </Link>

        <nav
          aria-label="Navegación principal del hero"
          className="hidden items-center gap-7 md:flex"
        >
          {HERO_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`font-mono text-[11px] font-medium uppercase tracking-[0.16em] ${activeTheme.textClass} opacity-80 transition-opacity hover:opacity-100`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => scrollToCalculator()}
            className="cursor-pointer border border-[#efe3cf]/60 bg-transparent px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#efe3cf] transition-colors hover:bg-[#efe3cf] hover:text-[#5e190e]"
          >
            CALCULAR GASTO
          </button>
          <button
            type="button"
            onClick={() => setMobileMenu((v) => !v)}
            className="border border-[#efe3cf]/40 px-2.5 py-2 font-mono text-xs text-[#efe3cf] md:hidden"
            aria-label="Abrir menú"
          >
            {mobileMenu ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {mobileMenu && (
        <div className="relative z-30 mx-5 mt-3 rounded-xl border border-[#efe3cf]/20 bg-[#3a120b]/95 p-4 backdrop-blur-md md:hidden">
          <div className="flex flex-col gap-2.5">
            {HERO_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenu(false)}
                className="font-mono text-xs font-semibold uppercase tracking-[0.15em] text-[#efe3cf]"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* MIDDLE STAGE: DIAGONAL EDITORIAL DISPLAY TYPOGRAPHY + 3 FLOATING TELEMETRY CALLOUTS */}
      <div className="relative z-20 mx-auto flex w-full max-w-[1360px] flex-1 flex-col justify-between px-5 pb-8 pt-10 sm:px-10 sm:pb-12 sm:pt-12">
        {/* Top Row: Main Left Headline + Upper-Right Telemetry */}
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-start">
          <div className="max-w-lg">
            <h1
              className={`font-display text-[2.85rem] font-semibold leading-[0.98] tracking-[-0.045em] sm:text-[4.2rem] lg:text-[5.25rem] ${activeTheme.textClass}`}
            >
              Educación
              <br />
              con cuentas claras.
            </h1>
          </div>

          {/* Upper-Right Floating Telemetry Marker */}
          <div className="hidden flex-col items-start gap-12 pt-4 sm:flex lg:pr-12">
            <div className="flex items-start gap-2.5">
              <span
                className="logios-marker-pulse mt-1 inline-block h-2.5 w-2.5 shrink-0"
                style={{ backgroundColor: activeTheme.accent }}
              />
              <div className="font-mono text-[11px] leading-tight text-[#efe3cf]">
                <div className="font-bold tracking-wider">7 RUBROS</div>
                <div className="mt-0.5 text-[10px] uppercase tracking-[0.12em] opacity-75">
                  MATRÍCULA · PENSIÓN · ÚTILES
                </div>
              </div>
            </div>

            <div className="flex items-start gap-2.5 pl-4">
              <span
                className="logios-marker-pulse mt-1 inline-block h-2.5 w-2.5 shrink-0"
                style={{ backgroundColor: activeTheme.accent }}
              />
              <div className="font-mono text-[11px] leading-tight text-[#efe3cf]">
                <div className="font-bold tracking-wider">{schoolsCount} COLEGIOS</div>
                <div className="mt-0.5 text-[10px] uppercase tracking-[0.12em] opacity-75">
                  FICHAS Y TARIFAS REALES
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Lower-Left Telemetry Callout (mirrors "■ 365d ENDLESS CURIOSITY") */}
        <div className="my-6 hidden items-start gap-2.5 pl-4 sm:flex lg:pl-16">
          <span
            className="logios-marker-pulse mt-1 inline-block h-2.5 w-2.5 shrink-0"
            style={{ backgroundColor: activeTheme.accent }}
          />
          <div className="font-mono text-[11px] leading-tight text-[#efe3cf]">
            <div className="font-bold tracking-wider">9 PAÍSES · {publishedCount} GUÍAS</div>
            <div className="mt-0.5 text-[10px] uppercase tracking-[0.12em] opacity-75">
              ESPAÑA Y LATINOAMÉRICA
            </div>
          </div>
        </div>

        {/* Bottom Row: Left Subcopy & Quick CTAs + Right Diagonal Secondary Headline */}
        <div className="mt-auto flex flex-col justify-between gap-8 sm:flex-row sm:items-end">
          <div className="max-w-sm">
            <p className="text-sm leading-relaxed text-[#efe3cf]/90 sm:text-[15px]">
              Guía independiente en español para comparar pensiones de colegios privados, bilingües e internacionales, calcular el gasto anual real y elegir laptops, calculadoras y útiles sin pagar de más.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => scrollToSchoolFinder()}
                className="cursor-pointer bg-[#efe3cf] px-4 py-2.5 font-mono text-xs font-bold uppercase tracking-[0.12em] text-[#5e190e] transition-transform hover:-translate-y-0.5"
              >
                Buscar Colegio →
              </button>
              <button
                type="button"
                onClick={() => scrollToCalculator()}
                className="cursor-pointer border border-[#efe3cf]/50 bg-[#25100c]/30 px-4 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#efe3cf] backdrop-blur-sm transition-colors hover:border-[#efe3cf]"
              >
                Simular 7 Rubros
              </button>
            </div>

            {/* Subtle Appearance Switcher inspired by Logios Appearances */}
            <div className="mt-4 flex flex-wrap items-center gap-1.5">
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#efe3cf]/65">
                Tono:
              </span>
              {(Object.keys(THEMES) as PaletteTheme[]).map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setTheme(key)}
                  className={`cursor-pointer border px-2 py-0.5 font-mono text-[10px] transition-colors ${
                    theme === key
                      ? "border-[#efe3cf] bg-[#efe3cf]/20 text-[#efe3cf]"
                      : "border-[#efe3cf]/25 text-[#efe3cf]/70 hover:text-[#efe3cf]"
                  }`}
                >
                  {THEMES[key].label}
                </button>
              ))}
            </div>
          </div>

          <div className="text-left sm:text-right">
            <p
              className={`font-display text-[2.35rem] font-semibold leading-[1.0] tracking-[-0.04em] sm:text-[3.5rem] lg:text-[4.4rem] ${activeTheme.textClass}`}
            >
              Decisión
              <br />
              que perdura.
            </p>
            <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[#efe3cf]/70">
              Mueve el cursor para girar la escultura académica 3D
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
