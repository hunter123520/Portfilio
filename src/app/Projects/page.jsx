import { ALL_PROJECTS, BLENDER_GALLERY } from '../../data/portfolio';
import ProjectShowcase from '../Components/ProjectShowcase';
import BlenderGallery from '../Components/BlenderGallery';

export default function ProjectsPage() {
  return (
    <>
      <section className="page-banner">
        <div className="container">
          <div className="section-head" style={{ marginBottom: 0 }}>
            <span className="section-tag">Complete Project Vault</span>
            <h1 className="hero-title" style={{ fontSize: 'clamp(36px, 4.6vw, 62px)' }}>
              My <span className="hero-title__accent" style={{ display: 'inline' }}>Projects</span>
            </h1>
            <p className="section-lead">
              All {ALL_PROJECTS.length} AI, Web, UI/UX &amp; Desktop software
              projects plus all {BLENDER_GALLERY.length} Blender 3D renders and
              turntable reel in one searchable showcase.
            </p>
          </div>
        </div>
      </section>

      <section className="section-band">
        <div className="container">
          <ProjectShowcase syncHash />
        </div>
      </section>

      <section className="section-band section-band--alt" id="blender">
        <div className="container">
          <BlenderGallery />
        </div>
      </section>
    </>
  );
}
