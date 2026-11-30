import {
  ALL_PROJECTS,
  BLENDER_GALLERY,
  EDUCATION,
  EXPERIENCE,
  FAQS,
  HARD_SKILLS,
  HONOURS,
  PROFILE,
  PUBLICATIONS,
  SKILL_CATEGORIES,
  SOFT_SKILLS,
} from '../data/portfolio';
import OwlParticlesCanvas from './Components/OwlParticlesCanvas';
import ProjectShowcase from './Components/ProjectShowcase';
import PublicationsSection from './Components/PublicationsSection';
import BlenderGallery from './Components/BlenderGallery';
import EnquiryForm from './Components/EnquiryForm';
import { SocialIcon } from './Components/SocialIcons';

export default function HomePage() {
  const countByCat = (cat) => ALL_PROJECTS.filter((p) => p.category === cat).length;

  return (
    <>
      <section className="hero-owl" id="hero">
        <div className="hero-owl__ambient" aria-hidden="true" />
        <div className="container">
          <div className="hero-owl__grid">
            <div data-reveal="" className="is-visible">
              <div className="hero-kicker">
                <span className="hero-kicker__dot" aria-hidden="true" />
                AI ENGINEER @ SONATRACH · PHD AI RESEARCHER · DEV
              </div>

              <h1 className="hero-title">
                Your Vision,
                <span className="hero-title__accent">My Code</span>
              </h1>

              <p className="hero-sub">
                Welcome! I&apos;m <strong>{PROFILE.name}</strong> ({PROFILE.handle})
                from {PROFILE.city}. Working across industrial AI solutions at
                SONATRACH, PhD research in federated &amp; deep learning, peer-reviewed
                IEEE publications, full-stack web apps, and Blender 3D scenes.
              </p>

              <div className="hero-actions">
                <a className="btn-ember" href="#projects">
                  Explore All {ALL_PROJECTS.length} Projects
                </a>
                <a className="btn-ghost" href="#publications">
                  {PUBLICATIONS.length} Papers &amp; Talks
                </a>
                <a
                  className="btn-ghost"
                  href={PROFILE.cvUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  Download CV
                </a>
              </div>
            </div>

            <OwlParticlesCanvas src={PROFILE.owlParticles} />
          </div>

          <nav className="section-dock" aria-label="Quick section navigation">
            <a className="dock-chip" href="#about">
              About &amp; Experience
            </a>
            <a className="dock-chip" href="#skills">
              Tech Stack &amp; Skills <b>{HARD_SKILLS.length}+</b>
            </a>
            <a className="dock-chip" href="#publications">
              Papers &amp; Talks <b>{PUBLICATIONS.length}</b>
            </a>
            <a className="dock-chip" href="#ai">
              AI Projects <b>{countByCat('AI & Research')}</b>
            </a>
            <a className="dock-chip" href="#web">
              Web Apps <b>{countByCat('Web Apps')}</b>
            </a>
            <a className="dock-chip" href="#design">
              Figma UI/UX <b>{countByCat('UI/UX Design')}</b>
            </a>
            <a className="dock-chip" href="#desktop">
              Desktop JavaFX <b>{countByCat('Desktop Apps')}</b>
            </a>
            <a className="dock-chip" href="#blender">
              Blender 3D <b>{BLENDER_GALLERY.length}</b>
            </a>
            <a className="dock-chip" href="#faqs">
              FAQs <b>{FAQS.length}</b>
            </a>
          </nav>
        </div>
      </section>

      <section className="section-band section-band--alt" id="about">
        <div className="container">
          <div className="about-grid" data-reveal="">
            <div className="avatar-frame">
              <img
                src={PROFILE.avatar}
                alt={PROFILE.name}
                width={500}
                height={500}
                loading="lazy"
              />
              <span className="avatar-badge">Huawei Seeds 1st &apos;25 · LEAP &apos;24</span>
            </div>

            <div className="about-content">
              <span className="section-tag">About Me &amp; Trajectory</span>
              <h2>{PROFILE.name}</h2>
              <p>
                Artificial Intelligence Engineer at <strong>SONATRACH</strong> and{' '}
                <strong>PhD Researcher in Artificial Intelligence</strong> at{' '}
                {PROFILE.university}, building applied machine learning, federated
                learning, enterprise web platforms, and intelligent decision-support
                systems across healthcare, cybersecurity, smart agriculture, and
                industry.
              </p>

              <div className="metrics-row">
                <div className="metric-box">
                  <span className="metric-box__val" data-count={String(PUBLICATIONS.length)}>
                    {PUBLICATIONS.length}
                  </span>
                  <span className="metric-box__lbl">IEEE &amp; Intl. Papers</span>
                </div>
                <div className="metric-box">
                  <span className="metric-box__val" data-count={String(ALL_PROJECTS.length)}>
                    {ALL_PROJECTS.length}
                  </span>
                  <span className="metric-box__lbl">Total Builds &amp; Designs</span>
                </div>
                <div className="metric-box">
                  <span className="metric-box__val">
                    1st Place
                  </span>
                  <span className="metric-box__lbl">Huawei Seeds Algeria &apos;25</span>
                </div>
                <div className="metric-box">
                  <span className="metric-box__val" data-count={String(BLENDER_GALLERY.length)}>
                    {BLENDER_GALLERY.length}
                  </span>
                  <span className="metric-box__lbl">Curated 3D Renders</span>
                </div>
              </div>

              <div className="about-links">
                {PROFILE.socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-ghost btn-sm"
                  >
                    <SocialIcon name={s.label} />
                    {s.label}
                  </a>
                ))}
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="btn-ghost btn-sm"
                >
                  {PROFILE.email}
                </a>
                <a
                  href={PROFILE.cvUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-ember btn-sm"
                >
                  Download My CV (PDF)
                </a>
              </div>
            </div>
          </div>

          <div className="about-details" data-reveal="">
            <div className="exp-edu-grid">
              <div className="exp-col">
                <h3 className="subhead-label">Work Experience</h3>
                <div className="timeline-stack">
                  {EXPERIENCE.map((exp) => (
                    <article className="exp-card spotlight-card" key={`${exp.org}-${exp.period}`}>
                      <div className="exp-card__head">
                        <strong>{exp.role}</strong>
                        <span className="honour-card__date">{exp.period}</span>
                      </div>
                      <span className="exp-card__org">
                        {exp.org} · {exp.location}
                      </span>
                      <ul className="exp-points">
                        {exp.points.map((pt) => (
                          <li key={pt}>{pt}</li>
                        ))}
                      </ul>
                    </article>
                  ))}
                </div>
              </div>

              <div className="exp-col">
                <h3 className="subhead-label">Education</h3>
                <div className="timeline-stack">
                  {EDUCATION.map((edu) => (
                    <article className="exp-card spotlight-card" key={edu.title}>
                      <div className="exp-card__head">
                        <strong>{edu.title}</strong>
                        <span className="honour-card__date">{edu.period}</span>
                      </div>
                      <span className="exp-card__org">{edu.org}</span>
                      <p className="exp-card__desc">{edu.detail}</p>
                    </article>
                  ))}
                </div>
              </div>
            </div>

            <h3 className="subhead-label" style={{ marginTop: '2.125rem' }}>
              Achievements &amp; Certifications
            </h3>
            <div className="honours-list">
              {HONOURS.map((item) => (
                <div className="honour-card spotlight-card" key={item.title}>
                  <span className="honour-card__date">{item.value}</span>
                  <h3>{item.title}</h3>
                  <p>{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-band" id="skills">
        <div className="container">
          <div className="section-head" data-reveal="">
            <span className="section-tag">Technical Stack &amp; Strengths</span>
            <h2 className="section-title">
              Core Engineering Stack <span className="accent">&amp; Research Habits</span>
            </h2>
            <p className="section-lead">
              End-to-end engineering spanning AI/ML pipelines, systems programming, web &amp; Flutter apps, game engines, and Blender 3D rendering.
            </p>
          </div>

          <div className="skills-grid">
            {HARD_SKILLS.map((skill, idx) => (
              <div
                key={skill.name}
                className="skill-card spotlight-card"
                data-reveal=""
                style={{ '--stagger': `${(idx % 8) * 40}ms` }}
              >
                <div className="skill-card__icon">
                  <img
                    src={skill.src}
                    alt={skill.name}
                    width={48}
                    height={48}
                    loading="lazy"
                  />
                </div>
                <strong>{skill.name}</strong>
                <small>{skill.group}</small>
              </div>
            ))}
          </div>

          <div className="skill-groups">
            {SKILL_CATEGORIES.map((grp, idx) => (
              <article
                key={grp.label}
                className="skill-group-card spotlight-card"
                data-reveal=""
                style={{ '--stagger': `${(idx % 3) * 50}ms` }}
              >
                <h3>{grp.label}</h3>
                <div className="skill-chip-row">
                  {grp.items.map((item) => (
                    <span className="stack-chip" key={item}>
                      {item}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>

          <div className="soft-skills-row">
            {SOFT_SKILLS.map((soft, idx) => (
              <div
                key={soft.title}
                className="soft-card spotlight-card"
                data-reveal=""
                style={{ '--stagger': `${idx * 60}ms` }}
              >
                <h4>{soft.title}</h4>
                <p>{soft.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-band section-band--alt" id="publications">
        <div className="container">
          <div className="section-head" data-reveal="">
            <span className="section-tag">Research &amp; Publications</span>
            <h2 className="section-title">
              1 IEEE Journal, 2 IEEE Conferences <span className="accent">&amp; 16 Presentations</span>
            </h2>
            <p className="section-lead">
              Peer-reviewed articles in <strong>IEEE Access</strong>, <strong>ISNIB 2025</strong>, and <strong>PAIS 2024</strong> alongside 16 research presentations across Ouargla Medical-Surgical Days and international BİLSEL congresses.
            </p>
          </div>

          <PublicationsSection />
        </div>
      </section>

      <section className="section-band" id="projects">
        <div className="container">
          <div className="section-head" data-reveal="">
            <span className="section-tag">Complete Portfolio</span>
            <h2 className="section-title">
              All {ALL_PROJECTS.length} Builds: <span className="accent">AI, Web, UI/UX &amp; Desktop</span>
            </h2>
            <p className="section-lead">
              Featuring Growth smart agronomy, enterprise SONATRACH platforms, federated learning models, live React &amp; Flask web apps, Figma systems, and JavaFX desktop tools.
            </p>
          </div>

          <ProjectShowcase />
        </div>
      </section>

      <section className="section-band section-band--alt" id="blender">
        <div className="container">
          <div className="section-head" data-reveal="">
            <span className="section-tag">Curated 3D Art &amp; Lighting</span>
            <h2 className="section-title">
              Blender Showcase: <span className="accent">{BLENDER_GALLERY.length} Curated Renders</span>
            </h2>
          </div>

          <BlenderGallery />
        </div>
      </section>

      <section className="section-band" id="faqs">
        <div className="container">
          <div className="section-head" data-reveal="">
            <span className="section-tag">Quick Answers</span>
            <h2 className="section-title">
              Frequently Asked <span className="accent">Questions</span>
            </h2>
          </div>

          <div className="faq-grid">
            {FAQS.map((item, idx) => (
              <article
                key={item.q}
                className="faq-card spotlight-card"
                data-reveal=""
                style={{ '--stagger': `${(idx % 4) * 50}ms` }}
              >
                <h3>{item.q}</h3>
                <p>{item.a}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-band section-band--alt" id="enquire">
        <div className="container">
          <div className="enquire-grid">
            <div data-reveal="">
              <span className="section-tag">Let&apos;s Talk</span>
              <h2 className="section-title">
                Turn Your Ideas Into <span className="accent">Working Code</span>
              </h2>
              <p className="section-lead" style={{ marginTop: '0.875rem' }}>
                Need industrial AI solutions, research collaboration, a full-stack React &amp; Flask app, Figma product design, or Blender visuals? Send a direct note and I will reply promptly.
              </p>

              <div className="enquire-facts">
                <div className="enquire-fact">
                  <span>Location</span>
                  <strong>{PROFILE.city}</strong>
                </div>
                <div className="enquire-fact">
                  <span>Direct Email</span>
                  <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
                </div>
                <div className="enquire-fact">
                  <span>University Research Email</span>
                  <a href={`mailto:${PROFILE.academicEmail}`}>{PROFILE.academicEmail}</a>
                </div>
                <div className="enquire-fact">
                  <span>Curriculum Vitae</span>
                  <a href={PROFILE.cvUrl} target="_blank" rel="noreferrer">
                    Open Updated PDF Resume
                  </a>
                </div>
              </div>
            </div>

            <EnquiryForm idPrefix="home" />
          </div>
        </div>
      </section>
    </>
  );
}
