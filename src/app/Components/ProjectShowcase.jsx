'use client';

import { useEffect, useState } from 'react';
import { ALL_PROJECTS } from '../../data/portfolio';

const CATEGORIES = [
  { id: 'All', label: 'All Projects', anchor: 'all' },
  { id: 'AI & Research', label: 'AI & Research', anchor: 'ai' },
  { id: 'Web Apps', label: 'Websites', anchor: 'web' },
  { id: 'UI/UX Design', label: 'Figma UI/UX', anchor: 'design' },
  { id: 'Desktop Apps', label: 'Desktop Apps', anchor: 'desktop' },
];

export default function ProjectShowcase({ syncHash = false }) {
  const [activeCat, setActiveCat] = useState('All');
  const [query, setQuery] = useState('');
  const [preview, setPreview] = useState(null);

  useEffect(() => {
    if (!syncHash) return;
    const hash = window.location.hash.replace('#', '').toLowerCase();
    const match = CATEGORIES.find((c) => c.anchor === hash && c.id !== 'All');
    if (match) setActiveCat(match.id);
  }, [syncHash]);

  useEffect(() => {
    if (!preview) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setPreview(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [preview]);

  // Re-trigger visibility whenever category filter or search updates rendered cards
  useEffect(() => {
    const cards = document.querySelectorAll('.project-card[data-reveal]');
    cards.forEach((c) => c.classList.add('is-visible'));
  }, [activeCat, query]);

  const normalizedQ = query.trim().toLowerCase();
  const matchesQuery = (p) => {
    if (!normalizedQ) return true;
    return (
      p.title.toLowerCase().includes(normalizedQ) ||
      p.description.toLowerCase().includes(normalizedQ) ||
      p.stack.toLowerCase().includes(normalizedQ) ||
      p.category.toLowerCase().includes(normalizedQ)
    );
  };

  const countOf = (id) =>
    id === 'All'
      ? ALL_PROJECTS.filter(matchesQuery).length
      : ALL_PROJECTS.filter((p) => p.category === id && matchesQuery(p)).length;

  const visibleGroups =
    activeCat === 'All'
      ? CATEGORIES.filter((c) => c.id !== 'All')
      : CATEGORIES.filter((c) => c.id === activeCat);

  const totalShown = visibleGroups.reduce(
    (sum, g) =>
      sum + ALL_PROJECTS.filter((p) => p.category === g.id && matchesQuery(p)).length,
    0
  );

  return (
    <div className="projects-explorer">
      <div className="explorer-controls">
        <div className="filter-pills" role="tablist" aria-label="Filter projects by discipline">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={activeCat === cat.id}
              className={`filter-pill ${activeCat === cat.id ? 'is-active' : ''}`}
              onClick={() => setActiveCat(cat.id)}
            >
              <span>{cat.label}</span>
              <span className="filter-pill__count">{countOf(cat.id)}</span>
            </button>
          ))}
        </div>

        <label className="explorer-search" htmlFor="project-search">
          <svg viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
            <circle cx="8.5" cy="8.5" r="5.5" />
            <path d="M13 13l4.5 4.5" strokeLinecap="round" />
          </svg>
          <input
            id="project-search"
            type="search"
            placeholder="Search projects or stack (e.g. PyTorch, React, JavaFX)..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
      </div>

      {totalShown === 0 ? (
        <div className="empty-state">
          <p>No projects matched &ldquo;{query}&rdquo;.</p>
          <button
            type="button"
            className="btn-ghost"
            onClick={() => {
              setQuery('');
              setActiveCat('All');
            }}
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="projects-groups">
          {visibleGroups.map((grp) => {
            const items = ALL_PROJECTS.filter(
              (p) => p.category === grp.id && matchesQuery(p)
            );
            if (!items.length) return null;

            return (
              <div
                key={grp.id}
                id={grp.anchor}
                className="project-group"
              >
                <div className="group-header" data-reveal="">
                  <div className="group-header__title">
                    <span className="section-tag">{grp.label}</span>
                    <h3>
                      {items.length} {items.length === 1 ? 'Build' : 'Builds'}
                    </h3>
                  </div>
                  <span className="group-line" aria-hidden="true" />
                </div>

                <div className="projects-grid">
                  {items.map((item, idx) => (
                    <article
                      key={`${grp.id}-${item.title}`}
                      className="project-card spotlight-card"
                      data-reveal=""
                      style={{ '--stagger': `${(idx % 6) * 55}ms` }}
                    >
                      <button
                        type="button"
                        className="project-card__media"
                        onClick={() => setPreview(item)}
                        aria-label={`Inspect preview of ${item.title}`}
                      >
                        <img
                          src={item.image}
                          alt={item.alt}
                          width={1200}
                          height={800}
                          loading="lazy"
                        />
                        {item.badge && (
                          <span className="project-card__badge">{item.badge}</span>
                        )}
                      </button>

                      <div className="project-card__body">
                        <h4 className="project-card__title">{item.title}</h4>
                        <p className="project-card__desc">{item.description}</p>

                        <div className="project-card__tags">
                          {item.stack.split(',').map((t) => (
                            <span className="stack-chip" key={t.trim()}>
                              {t.trim()}
                            </span>
                          ))}
                        </div>

                        <div className="project-card__foot">
                          {item.href ? (
                            <a
                              href={item.href}
                              target="_blank"
                              rel="noreferrer"
                              className="btn-ember btn-sm"
                            >
                              {item.cta || 'Open Project'}
                              <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                                <path d="M5 11L11 5M6 5h5v5" strokeLinecap="round" strokeLinejoin="round" />
                              </svg>
                            </a>
                          ) : (
                            <span className="desktop-tag">{item.cta || 'Showcase Build'}</span>
                          )}
                          <button
                            type="button"
                            className="btn-ghost btn-sm"
                            onClick={() => setPreview(item)}
                          >
                            Preview
                          </button>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {preview && (
        <div
          className="owl-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={preview.title}
          onClick={(e) => {
            if (e.target === e.currentTarget) setPreview(null);
          }}
        >
          <div className="owl-lightbox__dialog">
            <div className="owl-lightbox__head">
              <div>
                <span className="section-tag">{preview.category}</span>
                <h3>{preview.title}</h3>
              </div>
              <button
                type="button"
                className="btn-ghost btn-sm"
                onClick={() => setPreview(null)}
              >
                Close (Esc)
              </button>
            </div>
            <img
              src={preview.image}
              alt={preview.alt}
              className="owl-lightbox__img"
            />
            <div className="owl-lightbox__meta">
              <p>{preview.description}</p>
              <div className="project-card__tags">
                {preview.stack.split(',').map((t) => (
                  <span className="stack-chip" key={t.trim()}>
                    {t.trim()}
                  </span>
                ))}
              </div>
              {preview.href && (
                <a
                  href={preview.href}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-ember btn-sm"
                >
                  {preview.cta}
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
