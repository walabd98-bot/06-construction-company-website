import { Link } from 'react-router-dom';
import Icon from './Icon';
import './ServiceCard.css';

export default function ServiceCard({ service, index }) {
  return (
    <div className="service-card card">
      <div className="service-card-number">{String(index + 1).padStart(2, '0')}</div>
      <div className="service-card-icon">
        <Icon name={service.icon} size={30} />
      </div>
      <h3>{service.title}</h3>
      <p>{service.short}</p>
      <Link to="/services" className="service-card-link">
        اقرأ المزيد
        <Icon name="arrow" size={16} />
      </Link>
    </div>
  );
}
