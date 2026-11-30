import { PROFILE } from '../../data/portfolio';
import EnquiryForm from '../Components/EnquiryForm';

export default function ContactPage() {
  return (
    <>
      <section className="page-banner">
        <div className="container">
          <div className="section-head" style={{ marginBottom: 0 }}>
            <span className="section-tag">Direct Contact</span>
            <h1 className="hero-title" style={{ fontSize: 'clamp(36px, 4.6vw, 62px)' }}>
              Let&apos;s <span className="hero-title__accent" style={{ display: 'inline' }}>Talk</span>
            </h1>
            <p className="section-lead">
              Have a project, research collaboration, or software challenge? Send
              your details below.
            </p>
          </div>
        </div>
      </section>

      <section className="section-band">
        <div className="container">
          <div className="enquire-grid">
            <div data-reveal="">
              <span className="section-tag">Get In Touch</span>
              <h2 className="section-title" style={{ marginTop: 8 }}>
                Please feel free to reach out
              </h2>
              <p className="section-lead" style={{ marginTop: 12 }}>
                Based in {PROFILE.city} and available for remote contracts or
                research teams worldwide.
              </p>

              <div className="enquire-facts">
                <div className="enquire-fact">
                  <span>Email</span>
                  <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
                </div>
                <div className="enquire-fact">
                  <span>Academic Email</span>
                  <a href={`mailto:${PROFILE.academicEmail}`}>{PROFILE.academicEmail}</a>
                </div>
                <div className="enquire-fact">
                  <span>Role</span>
                  <strong>{PROFILE.role}</strong>
                </div>
                <div className="enquire-fact">
                  <span>Handle</span>
                  <strong>{PROFILE.handle}</strong>
                </div>
                <div className="enquire-fact">
                  <span>Resume PDF</span>
                  <a href={PROFILE.cvUrl} target="_blank" rel="noreferrer">
                    Download CV
                  </a>
                </div>
              </div>
            </div>

            <EnquiryForm idPrefix="contact-page" />
          </div>
        </div>
      </section>
    </>
  );
}
