import { Link } from 'react-router-dom';
import Icon from './Icon';
import './ProjectCard.css';

export default function ProjectCard({ project }) {
  return (
    <Link to={`/projects/${project.slug}`} className="project-card corner-frame">
      <div className="project-card-media">
        <img src={project.cover} alt={project.title} loading="lazy" />
        <span className="project-card-tag tag-pill">{project.category}</span>
        <div className="project-card-overlay">
          <span className="project-card-view">
            <Icon name="arrow" size={18} />
            عرض تفاصيل المشروع
          </span>
        </div>
      </div>
      <div className="project-card-body">
        <h3>{project.title}</h3>
        <ul className="project-card-meta">
          <li>
            <Icon name="pin" size={15} />
            {project.location}
          </li>
          <li>
            <Icon name="ruler" size={15} />
            {project.area}
          </li>
        </ul>
        <span className="project-card-year">{project.year}</span>
      </div>
    </Link>
  );
}
