import { ALL_PROJECTS, FAQS, PROFILE } from '../../data/portfolio';

export default function FAQsPage() {
  return (
    <>
      <section className="page-banner">
        <div className="container">
          <div className="section-head" style={{ marginBottom: 0 }}>
            <span className="section-tag">Frequently Asked Questions</span>
            <h1 className="hero-title" style={{ fontSize: 'clamp(36px, 4.6vw, 62px)' }}>
              Questions &amp; <span className="hero-title__accent" style={{ display: 'inline' }}>Answers</span>
            </h1>
            <p className="section-lead">
              Services, pricing, timelines, collaboration, and experience with{' '}
              {PROFILE.shortName}.
            </p>
          </div>
        </div>
      </section>

      <section className="section-band">
        <div className="container">
          <div className="faq-grid">
            {FAQS.map((item, idx) => (
              <article
                key={item.q}
                className="faq-card spotlight-card"
                data-reveal=""
                style={{ '--stagger': `${idx * 45}ms` }}
              >
                <h3>{item.q}</h3>
                <p>{item.a}</p>
              </article>
            ))}
          </div>

          <div className="hero-actions" style={{ marginTop: 40 }}>
            <a className="btn-ember" href="/Contact/">
              Go to Contact Form
            </a>
            <a className="btn-ghost" href="/Projects/">
              Explore All {ALL_PROJECTS.length} Projects
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
