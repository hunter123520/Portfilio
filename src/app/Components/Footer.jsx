import { ALL_PROJECTS, BLENDER_GALLERY, PROFILE, PUBLICATIONS } from '../../data/portfolio';
import { SocialIcon } from './SocialIcons';
import BrandEmblem from './BrandEmblem';

export default function Footer() {
  return (
    <footer className="site-footer" id="footer">
      <img
        src={PROFILE.owlFooter}
        alt=""
        aria-hidden="true"
        loading="lazy"
        width={1200}
        height={675}
        className="site-footer__backdrop"
      />
      <div className="container site-footer__inner">
        <div className="footer-grid">
          <div className="footer-brand">
            <a className="brand-mark" href="/">
              <BrandEmblem size={50} className="brand-mark__img" />
              <span className="brand-mark__text">
                <strong>{PROFILE.name}</strong>
                <small>{PROFILE.role}</small>
              </span>
            </a>
            <p className="footer-brand__desc">
              Applied AI research, industrial machine learning at SONATRACH, federated healthcare systems, full-stack React &amp; Flask web engineering, and Blender 3D scenes.
            </p>
          </div>

          <div className="footer-cols">
            <div>
              <h3>Explore</h3>
              <ul>
                <li><a href="/">Home</a></li>
                <li><a href="/#publications">Research &amp; Papers ({PUBLICATIONS.length})</a></li>
                <li><a href="/Projects/">All {ALL_PROJECTS.length} Projects</a></li>
                <li><a href="/#blender">{BLENDER_GALLERY.length} Blender Renders</a></li>
                <li><a href="/FAQs/">FAQs</a></li>
              </ul>
            </div>
            <div>
              <h3>Direct</h3>
              <ul>
                <li><a href="/#about">About &amp; Experience</a></li>
                <li><a href="/#skills">Skills &amp; Tech Stack</a></li>
                <li><a href="/Contact/">Contact Page</a></li>
                <li><a href={PROFILE.cvUrl} target="_blank" rel="noreferrer">Download CV (PDF)</a></li>
              </ul>
            </div>
          </div>

          <div className="footer-connect">
            <div className="social-row">
              {PROFILE.socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.label}
                  className="social-pill"
                >
                  <SocialIcon name={s.label} />
                </a>
              ))}
            </div>
            <a className="footer-mail" href={`mailto:${PROFILE.email}`}>
              {PROFILE.email}
            </a>
            <span className="footer-loc">{PROFILE.city} · {PROFILE.handle}</span>
          </div>
        </div>

        <div className="footer-bottom">
          <span>&copy; 2026 {PROFILE.name}. All rights reserved.</span>
          <span>Built with Next.js &amp; custom HTML5 Canvas particles</span>
        </div>
      </div>
    </footer>
  );
}
