'use client';

import { useEffect, useRef, useState } from 'react';

export default function OwlParticlesCanvas({ src }) {
  const canvasRef = useRef(null);
  const wrapRef = useRef(null);
  const interactedRef = useRef(false);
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
    let inView = true;
    let buckets = [];
    let allParticles = [];
    const pointer = { x: -9999, y: -9999, active: false, down: false };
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

      // Sample source image offscreen at balanced grid density (~3k crisp particles)
      const sampleSize = 104;
      const off = document.createElement('canvas');
      off.width = sampleSize;
      off.height = sampleSize;
      const octx = off.getContext('2d', { willReadFrequently: true });
      octx.drawImage(img, 0, 0, sampleSize, sampleSize);
      const data = octx.getImageData(0, 0, sampleSize, sampleSize).data;

      const nextParticles = [];
      const bucketMap = new Map();
      const pad = 16 * canvasScale;
      const drawArea = logicalW - pad * 2;
      const cell = drawArea / sampleSize;

      const addToBucket = (colorKey, p) => {
        let list = bucketMap.get(colorKey);
        if (!list) {
          list = [];
          bucketMap.set(colorKey, list);
        }
        list.push(p);
      };

      for (let py = 0; py < sampleSize; py++) {
        const v = py / sampleSize;
        const borderY = Math.min(1, Math.min(v, 1 - v) / 0.11);
        for (let px = 0; px < sampleSize; px++) {
          const u = px / sampleSize;
          const borderX = Math.min(1, Math.min(u, 1 - u) / 0.09);
          const ed = Math.hypot((u - 0.46) / 0.42, (v - 0.43) / 0.43);
          const radialFade = Math.max(0, Math.min(1, 1 - (ed - 0.72) / 0.34));
          const edgeFade = Math.min(radialFade, borderX, borderY);
          if (edgeFade <= 0.03) continue;

          const i = (py * sampleSize + px) * 4;
          const r = data[i];
          const g = data[i + 1];
          const b = data[i + 2];
          const brightness = r * 0.299 + g * 0.587 + b * 0.114;

          const eyeDist = Math.hypot(u - 0.44, v - 0.39);
          const isCyan = eyeDist < 0.17 && b > r + 16 && g > 105;
          const isEmber = r > b + 20 && g > 50;

          if (brightness > 28 && (isCyan || b > 40 || g > 40 || r > 50)) {
            if (!isCyan && edgeFade < 0.85 && Math.random() > Math.pow(edgeFade, 1.35)) {
              continue;
            }

            const drift = (1 - edgeFade) * 18 * canvasScale;
            const tx = pad + px * cell + (drift > 0.2 ? (Math.random() - 0.5) * drift : 0);
            const ty = pad + py * cell + (drift > 0.2 ? (Math.random() - 0.5) * drift : 0);
            const angle = Math.random() * Math.PI * 2;
            const dist = reducedMotion ? 0 : Math.random() * 14;

            const baseAlpha = isCyan ? 1 : Math.min(0.96, 0.34 + (brightness / 255) * 0.66);
            const alpha = isCyan ? 1 : baseAlpha * (0.18 + 0.82 * edgeFade);
            const alphaStep = Math.max(1, Math.round(alpha * 10)) / 10;

            let colorKey;
            if (isCyan) {
              colorKey = 'rgba(76, 235, 214, 1)';
            } else if (isEmber) {
              const rq = Math.min(255, (Math.round((r + 30) / 32) * 32));
              const gq = Math.min(224, (Math.round((g * 1.15) / 32) * 32));
              const bq = Math.max(32, (Math.round(b / 32) * 32));
              colorKey = `rgba(${rq}, ${gq}, ${bq}, ${alphaStep})`;
            } else {
              const lq = Math.min(244, Math.round((brightness + 26) / 32) * 32);
              colorKey = `rgba(${lq}, ${lq}, ${Math.min(255, lq + 8)}, ${alphaStep})`;
            }

            const p = {
              x: tx + Math.cos(angle) * dist,
              y: ty + Math.sin(angle) * dist,
              ox: tx,
              oy: ty,
              vx: 0,
              vy: 0,
              r: (isCyan ? 2.1 : (1.05 + (brightness / 255) * 1.15) * (0.58 + 0.42 * edgeFade)) * canvasScale,
              phase: Math.random() * Math.PI * 2,
            };
            nextParticles.push(p);
            addToBucket(colorKey, p);
          }
        }
      }

      allParticles = nextParticles;
      buckets = [...bucketMap.entries()].map(([color, list]) => ({ color, list }));
    };

    const drawFrame = () => {
      ctx.clearRect(0, 0, logicalW, logicalH);
      for (let b = 0; b < buckets.length; b++) {
        const bucket = buckets[b];
        const list = bucket.list;
        ctx.fillStyle = bucket.color;
        ctx.beginPath();
        for (let i = 0; i < list.length; i++) {
          const p = list[i];
          ctx.moveTo(p.x + p.r, p.y);
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        }
        ctx.fill();
      }
    };

    const scatterImpulse = (cx, cy) => {
      const impR = 190 * (logicalW / 460);
      const impR2 = impR * impR;
      const kScale = logicalW / 460;
      for (let i = 0; i < allParticles.length; i++) {
        const p = allParticles[i];
        const dx = p.x - cx;
        const dy = p.y - cy;
        const d2 = dx * dx + dy * dy;
        if (d2 < impR2) {
          const d = Math.sqrt(d2) || 1;
          const force = (1 - d / impR) * 22 * kScale;
          p.vx += (dx / d) * force + (Math.random() - 0.5) * 4;
          p.vy += (dy / d) * force + (Math.random() - 0.5) * 4;
        }
      }
    };

    let t = 0;
    const tick = () => {
      if (destroyed || !inView || document.hidden) {
        rafId = 0;
        return;
      }
      t += 0.025;

      const radius = (pointer.down ? 140 : 96) * (logicalW / 460);
      const radius2 = radius * radius;
      const spring = 0.075;
      const damp = 0.84;

      if (!reducedMotion) {
        for (let i = 0; i < allParticles.length; i++) {
          const p = allParticles[i];
          const idleX = Math.sin(t + p.phase) * 0.55;
          const idleY = Math.cos(t * 0.9 + p.phase) * 0.55;
          let ax = (p.ox + idleX - p.x) * spring;
          let ay = (p.oy + idleY - p.y) * spring;

          if (pointer.active) {
            const dx = p.x - pointer.x;
            const dy = p.y - pointer.y;
            const d2 = dx * dx + dy * dy;
            if (d2 < radius2 && d2 > 0.01) {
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
      }

      drawFrame();

      if (!reducedMotion) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    const startLoop = () => {
      if (destroyed || rafId || reducedMotion || !inView || document.hidden) return;
      rafId = requestAnimationFrame(tick);
    };

    const handleLoad = () => {
      buildParticles();
      drawFrame();
      startLoop();
    };

    if (img.complete && img.naturalWidth) handleLoad();
    else img.onload = handleLoad;

    const getPos = (e) => {
      const r = canvas.getBoundingClientRect();
      const clientX = e.touches ? e.touches[0].clientX : e.clientX;
      const clientY = e.touches ? e.touches[0].clientY : e.clientY;
      return { x: clientX - r.left, y: clientY - r.top };
    };

    const markInteracted = () => {
      if (!interactedRef.current) {
        interactedRef.current = true;
        setInteracted(true);
      }
    };

    const onMove = (e) => {
      const pos = getPos(e);
      pointer.x = pos.x;
      pointer.y = pos.y;
      pointer.active = true;
      markInteracted();
    };

    const onDown = (e) => {
      const pos = getPos(e);
      pointer.x = pos.x;
      pointer.y = pos.y;
      pointer.active = true;
      pointer.down = true;
      scatterImpulse(pos.x, pos.y);
      markInteracted();
    };

    const onUp = () => { pointer.down = false; };
    const onLeave = () => { pointer.active = false; pointer.down = false; };
    const onResize = () => {
      buildParticles();
      drawFrame();
    };
    const onVisibility = () => {
      if (!document.hidden && inView) startLoop();
    };

    let io = null;
    if (typeof IntersectionObserver !== 'undefined') {
      io = new IntersectionObserver(
        (entries) => {
          inView = Boolean(entries[0]?.isIntersecting);
          if (inView) startLoop();
          else if (rafId) {
            cancelAnimationFrame(rafId);
            rafId = 0;
          }
        },
        { threshold: 0.02 }
      );
      io.observe(wrap);
    }

    canvas.addEventListener('pointermove', onMove, { passive: true });
    canvas.addEventListener('pointerdown', onDown, { passive: true });
    window.addEventListener('pointerup', onUp, { passive: true });
    canvas.addEventListener('pointerleave', onLeave, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      destroyed = true;
      if (rafId) cancelAnimationFrame(rafId);
      if (io) io.disconnect();
      canvas.removeEventListener('pointermove', onMove);
      canvas.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      canvas.removeEventListener('pointerleave', onLeave);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [src]);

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
