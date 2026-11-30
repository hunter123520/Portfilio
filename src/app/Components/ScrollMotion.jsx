'use client';

import { useEffect } from 'react';

export default function ScrollMotion() {
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const progressEl = document.querySelector('[data-scroll-progress]');
    const navEl = document.querySelector('.site-nav');

    // Cache scrollable range outside scroll handler to avoid forced layout reads during scroll
    let maxScroll = Math.max(
      1,
      document.documentElement.scrollHeight - window.innerHeight
    );
    let scrollRaf = 0;

    const measureScrollBounds = () => {
      maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      updateScrollUI();
    };

    const updateScrollUI = () => {
      scrollRaf = 0;
      const sy = window.scrollY || 0;
      if (navEl) navEl.classList.toggle('is-scrolled', sy > 24);
      if (progressEl) {
        const p = Math.min(1, Math.max(0, sy / maxScroll));
        progressEl.style.transform = `scaleX(${p.toFixed(4)})`;
      }
    };

    const onScroll = () => {
      if (!scrollRaf) scrollRaf = requestAnimationFrame(updateScrollUI);
    };

    updateScrollUI();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', measureScrollBounds, { passive: true });

    let ro = null;
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(measureScrollBounds);
      ro.observe(document.body);
    }

    // 2. Scroll-triggered reveals
    const revealEls = [...document.querySelectorAll('[data-reveal]')];
    if (reduced || typeof IntersectionObserver === 'undefined') {
      revealEls.forEach((el) => el.classList.add('is-visible'));
    } else {
      const revealIO = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              revealIO.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.06, rootMargin: '0px 0px -24px 0px' }
      );
      revealEls.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.96) {
          el.classList.add('is-visible');
        } else {
          revealIO.observe(el);
        }
      });
    }

    // 3. Number count-up metrics
    const countEls = [...document.querySelectorAll('[data-count]')];
    const animateCount = (el) => {
      if (el.dataset.counted) return;
      el.dataset.counted = '1';
      const targetStr = el.dataset.count || el.textContent.trim();
      const suffix = el.dataset.suffix || '';
      const targetNum = parseFloat(targetStr);
      const decimals = (targetStr.split('.')[1] || '').length;
      if (reduced || Number.isNaN(targetNum)) {
        el.textContent = `${targetStr}${suffix}`;
        return;
      }
      const start = performance.now();
      const dur = 1000;
      const step = (now) => {
        const t = Math.min(1, (now - start) / dur);
        const eased = 1 - (1 - t) ** 3;
        const val = (targetNum * eased).toFixed(decimals);
        el.textContent = `${val}${suffix}`;
        if (t < 1) requestAnimationFrame(step);
        else el.textContent = `${targetStr}${suffix}`;
      };
      requestAnimationFrame(step);
    };

    if (typeof IntersectionObserver !== 'undefined') {
      const countIO = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting) {
              animateCount(e.target);
              countIO.unobserve(e.target);
            }
          });
        },
        { threshold: 0.4 }
      );
      countEls.forEach((el) => countIO.observe(el));
    } else {
      countEls.forEach(animateCount);
    }

    // 4. Cursor-tracking spotlight glow on project cards & skill cards (rAF-throttled)
    let ptrRaf = 0;
    let lastCard = null;
    let lastX = 0;
    let lastY = 0;

    const flushPointer = () => {
      ptrRaf = 0;
      if (!lastCard) return;
      const r = lastCard.getBoundingClientRect();
      lastCard.style.setProperty('--mx', `${lastX - r.left}px`);
      lastCard.style.setProperty('--my', `${lastY - r.top}px`);
    };

    const onPointerMove = (e) => {
      const card = e.target.closest?.('.spotlight-card');
      if (!card) return;
      lastCard = card;
      lastX = e.clientX;
      lastY = e.clientY;
      if (!ptrRaf) ptrRaf = requestAnimationFrame(flushPointer);
    };
    document.addEventListener('pointermove', onPointerMove, { passive: true });

    return () => {
      if (scrollRaf) cancelAnimationFrame(scrollRaf);
      if (ptrRaf) cancelAnimationFrame(ptrRaf);
      if (ro) ro.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', measureScrollBounds);
      document.removeEventListener('pointermove', onPointerMove);
    };
  }, []);

  return null;
}
