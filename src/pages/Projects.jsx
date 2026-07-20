import { useMemo, useState } from 'react';
import PageHeader from '../components/PageHeader';
import Reveal from '../components/Reveal';
import ProjectCard from '../components/ProjectCard';
import projects from '../data/projects';
import './Projects.css';

export default function Projects() {
  const categories = useMemo(() => ['الكل', ...new Set(projects.map((p) => p.category))], []);
  const [active, setActive] = useState('الكل');

  const filtered = active === 'الكل' ? projects : projects.filter((p) => p.category === active);

  return (
    <div>
      <PageHeader
        eyebrow="مشاريعنا"
        title="مشاريع تحمل بصمتنا الهندسية"
        desc="مجموعة مختارة من مشاريعنا السكنية والتجارية والفندقية المنفذة في مختلف المدن."
        image="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1800&q=80"
      />

      <section className="section">
        <div className="container">
          <div className="filter-bar">
            {categories.map((c) => (
              <button
                key={c}
                className={`filter-btn ${active === c ? 'active' : ''}`}
                onClick={() => setActive(c)}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="projects-grid projects-page-grid">
            {filtered.map((p, i) => (
              <Reveal key={p.id} delay={(i % 3) + 1}>
                <ProjectCard project={p} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
