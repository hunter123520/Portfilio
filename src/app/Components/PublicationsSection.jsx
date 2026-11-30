'use client';

import { useEffect, useState } from 'react';
import { PUBLICATIONS } from '../../data/portfolio';

const PUB_TYPES = [
  { id: 'All', label: 'All Research' },
  { id: 'IEEE Journal', label: 'IEEE Journal' },
  { id: 'IEEE Conference', label: 'IEEE Conferences' },
  { id: 'Conference Presentation', label: 'Presentations & Congresses' },
];

export default function PublicationsSection() {
  const [activeType, setActiveType] = useState('All');
  const [query, setQuery] = useState('');

  useEffect(() => {
    const cards = document.querySelectorAll('.pub-card[data-reveal]');
    cards.forEach((c) => c.classList.add('is-visible'));
  }, [activeType, query]);

  const normalized = query.trim().toLowerCase();
  const matches = (pub) => {
    if (!normalized) return true;
    return (
      pub.title.toLowerCase().includes(normalized) ||
      pub.venue.toLowerCase().includes(normalized) ||
      (pub.authors || '').toLowerCase().includes(normalized) ||
      pub.year.toLowerCase().includes(normalized)
    );
  };

  const countOf = (id) =>
    id === 'All'
      ? PUBLICATIONS.filter(matches).length
      : PUBLICATIONS.filter((p) => p.type === id && matches(p)).length;

  const visible = PUBLICATIONS.filter(
    (p) => (activeType === 'All' || p.type === activeType) && matches(p)
  );

  return (
    <div className="pub-explorer">
      <div className="explorer-controls">
        <div className="filter-pills" role="tablist" aria-label="Filter publications by venue">
          {PUB_TYPES.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeType === tab.id}
              className={`filter-pill ${activeType === tab.id ? 'is-active' : ''}`}
              onClick={() => setActiveType(tab.id)}
            >
              <span>{tab.label}</span>
              <span className="filter-pill__count">{countOf(tab.id)}</span>
            </button>
          ))}
        </div>

        <label className="explorer-search" htmlFor="pub-search">
          <svg viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
            <circle cx="8.5" cy="8.5" r="5.5" />
            <path d="M13 13l4.5 4.5" strokeLinecap="round" />
          </svg>
          <input
            id="pub-search"
            type="search"
            placeholder="Search IEEE papers, federated learning, BILSEL..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
      </div>

      {visible.length === 0 ? (
        <div className="empty-state">
          <p>No publications matched &ldquo;{query}&rdquo;.</p>
          <button
            type="button"
            className="btn-ghost"
            onClick={() => {
              setQuery('');
              setActiveType('All');
            }}
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="pub-grid">
          {visible.map((pub, idx) => {
            const badgeTone =
              pub.type === 'IEEE Journal'
                ? 'is-journal'
                : pub.type === 'IEEE Conference'
                ? 'is-conf'
                : 'is-talk';

            return (
              <article
                key={pub.id}
                className="pub-card spotlight-card"
                data-reveal=""
                style={{ '--stagger': `${(idx % 6) * 40}ms` }}
              >
                <div className="pub-card__top">
                  <span className={`pub-badge ${badgeTone}`}>{pub.type}</span>
                  <span className="pub-date">{pub.date}</span>
                </div>

                <h3 className="pub-card__title">{pub.title}</h3>

                {pub.authors && (
                  <p className="pub-card__authors">{pub.authors}</p>
                )}

                <p className="pub-card__venue">{pub.venue}</p>

                {pub.doi && (
                  <div className="pub-card__foot">
                    <a
                      href={`https://doi.org/${pub.doi}`}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-ghost btn-sm"
                    >
                      DOI: {pub.doi}
                      <svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                        <path d="M5 11L11 5M6 5h5v5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </a>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
