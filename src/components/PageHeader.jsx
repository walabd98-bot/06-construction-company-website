import Reveal from './Reveal';
import './PageHeader.css';

export default function PageHeader({ eyebrow, title, desc, image }) {
  return (
    <header
      className="page-header blueprint-grid-dark"
      style={image ? { backgroundImage: `linear-gradient(180deg, rgba(15,23,42,.88), rgba(15,23,42,.82)), url(${image})` } : undefined}
    >
      <div className="container page-header-inner">
        <Reveal>
          {eyebrow && <span className="eyebrow">{eyebrow}</span>}
          <h1 className="page-header-title">{title}</h1>
          {desc && <p className="page-header-desc">{desc}</p>}
        </Reveal>
      </div>
      <div className="page-header-baseline" />
    </header>
  );
}
