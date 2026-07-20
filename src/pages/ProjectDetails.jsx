import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import Reveal from '../components/Reveal';
import Icon from '../components/Icon';
import ProjectCard from '../components/ProjectCard';
import projects from '../data/projects';
import NotFound from './NotFound';
import './ProjectDetails.css';

export default function ProjectDetails() {
  const { slug } = useParams();
  const project = projects.find((p) => p.slug === slug);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!project) return <NotFound />;

  const related = projects.filter((p) => p.id !== project.id).slice(0, 3);

  const facts = [
    { icon: 'pin', label: 'الموقع', value: project.location },
    { icon: 'ruler', label: 'المساحة', value: project.area },
    { icon: 'users', label: 'العميل', value: project.client },
    { icon: 'clock', label: 'مدة التنفيذ', value: project.duration },
  ];

  return (
    <div>
      <PageHeader eyebrow={project.category} title={project.title} image={project.cover} />

      <section className="section">
        <div className="container project-details-grid">
          <Reveal className="project-details-main">
            <p className="project-details-desc">{project.description}</p>

            <div className="project-gallery">
              {project.images.map((img) => (
                <div key={img} className="project-gallery-item corner-frame">
                  <img src={img} alt={project.title} loading="lazy" />
                </div>
              ))}
            </div>

            <h3 className="project-highlights-title">أبرز مميزات المشروع</h3>
            <ul className="project-highlights">
              {project.highlights.map((h) => (
                <li key={h}>
                  <Icon name="check" size={18} />
                  {h}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={1} className="project-details-side">
            <div className="project-facts card">
              <h4>معلومات المشروع</h4>
              <ul>
                {facts.map((f) => (
                  <li key={f.label}>
                    <span className="project-fact-icon"><Icon name={f.icon} size={17} /></span>
                    <span>
                      <span className="project-fact-label">{f.label}</span>
                      <span className="project-fact-value">{f.value}</span>
                    </span>
                  </li>
                ))}
              </ul>
              <div className="project-services-used">
                <span className="project-fact-label">الخدمات المقدمة</span>
                <div className="project-services-tags">
                  {project.services.map((s) => (
                    <span key={s} className="tag-pill">{s}</span>
                  ))}
                </div>
              </div>
              <Link to="/quote" className="btn btn-primary btn-block">
                اطلب مشروعًا مشابهًا
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section related-projects">
        <div className="container">
          <Reveal className="section-head">
            <span className="eyebrow">مشاريع ذات صلة</span>
            <h2 className="section-title">استكشف المزيد من أعمالنا</h2>
          </Reveal>
          <div className="projects-grid">
            {related.map((p) => (
              <ProjectCard key={p.id} project={p} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
