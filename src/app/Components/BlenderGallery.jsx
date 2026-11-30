'use client';

import { useEffect, useState } from 'react';
import { BLENDER_GALLERY, PROFILE } from '../../data/portfolio';

export default function BlenderGallery() {
  const [index, setIndex] = useState(-1);

  const open = (i) => setIndex(i);
  const close = () => setIndex(-1);
  const prev = () =>
    setIndex((i) => (i <= 0 ? BLENDER_GALLERY.length - 1 : i - 1));
  const next = () =>
    setIndex((i) => (i >= BLENDER_GALLERY.length - 1 ? 0 : i + 1));

  useEffect(() => {
    if (index < 0) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setIndex(-1);
      else if (e.key === 'ArrowRight') {
        setIndex((i) => (i >= BLENDER_GALLERY.length - 1 ? 0 : i + 1));
      } else if (e.key === 'ArrowLeft') {
        setIndex((i) => (i <= 0 ? BLENDER_GALLERY.length - 1 : i - 1));
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [index]);

  const current = index >= 0 ? BLENDER_GALLERY[index] : null;

  return (
    <div className="blender-showcase">
      <div className="blender-feature" data-reveal="">
        <div className="blender-feature__info">
          <span className="section-tag">Blender &amp; Cycles</span>
          <h3>{BLENDER_GALLERY.length} Curated 3D Renders &amp; Animation Reel</h3>
          <p>
            Beyond AI and full-stack software, I model architectural interiors,
            furnishings, ornate fixtures, glassware shaders, cookware, and
            atmospheric lighting scenes in Blender. Watch the turntable reel or
            click any of the {BLENDER_GALLERY.length} renders below to inspect at
            full resolution.
          </p>
        </div>
        <div className="blender-video-wrap spotlight-card">
          <video
            controls
            preload="none"
            poster={PROFILE.blenderPoster}
            className="blender-video"
          >
            <source src={PROFILE.blenderVideo} type="video/mp4" />
          </video>
        </div>
      </div>

      <div className="blender-masonry">
        {BLENDER_GALLERY.map((item, i) => (
          <button
            key={item.src}
            type="button"
            className={`blender-tile spotlight-card ${
              item.featured === 'wide'
                ? 'is-wide'
                : item.featured === 'tall'
                  ? 'is-tall'
                  : ''
            }`}
            onClick={() => open(i)}
            data-reveal=""
            style={{ '--stagger': `${(i % 6) * 45}ms` }}
            aria-label={`Inspect ${item.title}`}
          >
            <img
              src={item.src}
              alt={item.title}
              width={800}
              height={600}
              loading="lazy"
            />
            <span className="blender-tile__caption">{item.title}</span>
          </button>
        ))}
      </div>

      {current && (
        <div
          className="owl-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={current.title}
          onClick={(e) => {
            if (e.target === e.currentTarget) close();
          }}
        >
          <div className="owl-lightbox__dialog">
            <div className="owl-lightbox__head">
              <div>
                <span className="section-tag">
                  Blender 3D · {index + 1} / {BLENDER_GALLERY.length}
                </span>
                <h3>{current.title}</h3>
              </div>
              <div className="owl-lightbox__nav">
                <button type="button" className="btn-ghost btn-sm" onClick={prev}>
                  Prev
                </button>
                <button type="button" className="btn-ghost btn-sm" onClick={next}>
                  Next
                </button>
                <button type="button" className="btn-ghost btn-sm" onClick={close}>
                  Close
                </button>
              </div>
            </div>
            <img
              src={current.src}
              alt={current.title}
              className="owl-lightbox__img"
            />
          </div>
        </div>
      )}
    </div>
  );
}
