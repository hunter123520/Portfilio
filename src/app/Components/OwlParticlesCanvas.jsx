'use client';

import { useEffect, useRef, useState } from 'react';

export default function OwlParticlesCanvas({ src }) {
  const canvasRef = useRef(null);
  const wrapRef = useRef(null);
  const [interacted, setInteracted] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;
    let destroyed = false;
    let particles = [];
    let pointer = { x: -9999, y: -9999, active: false, down: false };
    let logicalW = 460;
    let logicalH = 460;

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = src;

    const buildParticles = () => {
      if (!img.complete || !img.naturalWidth || destroyed) return;

      const rect = wrap.getBoundingClientRect();
      logicalW = Math.max(240, Math.min(520, Math.round(rect.width || 460)));
      logicalH = logicalW;
      const canvasScale = logicalW / 460;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = logicalW * dpr;
      canvas.height = logicalH * dpr;
      canvas.style.width = `${logicalW}px`;
      canvas.style.height = `${logicalH}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Sample source image offscreen
      const sampleSize = 128;
      const off = document.createElement('canvas');
      off.width = sampleSize;
      off.height = sampleSize;
      const octx = off.getContext('2d', { willReadFrequently: true });
      octx.drawImage(img, 0, 0, sampleSize, sampleSize);
      const data = octx.getImageData(0, 0, sampleSize, sampleSize).data;

      const nextParticles = [];
      const pad = 16 * canvasScale;
      const drawArea = logicalW - pad * 2;
      const cell = drawArea / sampleSize;

      for (let py = 0; py < sampleSize; py++) {
        for (let px = 0; px < sampleSize; px++) {
          const i = (py * sampleSize + px) * 4;
          const r = data[i];
          const g = data[i + 1];
          const b = data[i + 2];
          const brightness = r * 0.299 + g * 0.587 + b * 0.114;

          if (brightness > 26 && (b > 38 || g > 38 || r > 48)) {
            const tx = pad + px * cell;
            const ty = pad + py * cell;
            const angle = Math.random() * Math.PI * 2;
            const dist = reducedMotion ? 0 : Math.random() * 14;

            const isCyan = b > r + 12 && g > 80;
            const isEmber = r > b + 24 && g > 55;
            const color = isCyan
              ? '#4cebd6'
              : isEmber
                ? `rgb(${Math.min(255, r + 30)}, ${Math.min(220, Math.round(g * 1.15))}, ${Math.max(35, b)})`
                : `rgb(${Math.min(242, r + 24)}, ${Math.min(246, g + 24)}, ${Math.min(252, b + 28)})`;

            nextParticles.push({
              x: tx + Math.cos(angle) * dist,
              y: ty + Math.sin(angle) * dist,
              ox: tx,
              oy: ty,
              vx: 0,
              vy: 0,
              r: (isCyan ? 1.85 : 0.95 + (brightness / 255) * 1.1) * canvasScale,
              color,
              alpha: isCyan ? 1 : Math.min(0.95, 0.32 + (brightness / 255) * 0.68),
              phase: Math.random() * Math.PI * 2,
            });
          }
        }
      }
      particles = nextParticles;
    };

    const scatterImpulse = (cx, cy) => {
      const impR = 190 * (logicalW / 460);
      for (const p of particles) {
        const dx = p.x - cx;
        const dy = p.y - cy;
        const d = Math.hypot(dx, dy) || 1;
        if (d < impR) {
          const force = (1 - d / impR) * 22 * (logicalW / 460);
          p.vx += (dx / d) * force + (Math.random() - 0.5) * 4;
          p.vy += (dy / d) * force + (Math.random() - 0.5) * 4;
        }
      }
    };

    let t = 0;
    const tick = () => {
      if (destroyed) return;
      t += 0.025;
      ctx.clearRect(0, 0, logicalW, logicalH);

      const radius = (pointer.down ? 140 : 96) * (logicalW / 460);
      const spring = 0.075;
      const damp = 0.84;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (!reducedMotion) {
          const idleX = Math.sin(t + p.phase) * 0.55;
          const idleY = Math.cos(t * 0.9 + p.phase) * 0.55;
          let ax = (p.ox + idleX - p.x) * spring;
          let ay = (p.oy + idleY - p.y) * spring;

          if (pointer.active) {
            const dx = p.x - pointer.x;
            const dy = p.y - pointer.y;
            const d2 = dx * dx + dy * dy;
            if (d2 < radius * radius && d2 > 0.01) {
              const d = Math.sqrt(d2);
              const strength = ((1 - d / radius) ** 2) * (pointer.down ? 18 : 10.5);
              ax += (dx / d) * strength;
              ay += (dy / d) * strength;
            }
          }

          p.vx = (p.vx + ax) * damp;
          p.vy = (p.vy + ay) * damp;
          p.x += p.vx;
          p.y += p.vy;
        }

        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      if (!reducedMotion) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const handleLoad = () => {
      buildParticles();
      tick();
    };

    if (img.complete && img.naturalWidth) handleLoad();
    else img.onload = handleLoad;

    const getPos = (e) => {
      const r = canvas.getBoundingClientRect();
      const clientX = e.touches ? e.touches[0].clientX : e.clientX;
      const clientY = e.touches ? e.touches[0].clientY : e.clientY;
      return { x: clientX - r.left, y: clientY - r.top };
    };

    const onMove = (e) => {
      const pos = getPos(e);
      pointer.x = pos.x;
      pointer.y = pos.y;
      pointer.active = true;
      if (!interacted) setInteracted(true);
    };

    const onDown = (e) => {
      const pos = getPos(e);
      pointer.x = pos.x;
      pointer.y = pos.y;
      pointer.active = true;
      pointer.down = true;
      scatterImpulse(pos.x, pos.y);
      if (!interacted) setInteracted(true);
    };

    const onUp = () => { pointer.down = false; };
    const onLeave = () => { pointer.active = false; pointer.down = false; };
    const onResize = () => buildParticles();

    canvas.addEventListener('pointermove', onMove);
    canvas.addEventListener('pointerdown', onDown);
    window.addEventListener('pointerup', onUp);
    canvas.addEventListener('pointerleave', onLeave);
    window.addEventListener('resize', onResize);

    return () => {
      destroyed = true;
      cancelAnimationFrame(rafId);
      canvas.removeEventListener('pointermove', onMove);
      canvas.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      canvas.removeEventListener('pointerleave', onLeave);
      window.removeEventListener('resize', onResize);
    };
  }, [src, interacted]);

  return (
    <div className="owl-stage" ref={wrapRef}>
      <div className="owl-stage__glow" aria-hidden="true" />
      <canvas
        ref={canvasRef}
        className="owl-canvas"
        aria-label="Interactive particle sculpture of Sellami's cyber-owl crest"
      />
      <span className={`owl-hint ${interacted ? 'is-hidden' : ''}`}>
        Hover or click the owl to disturb particles
      </span>
    </div>
  );
}
