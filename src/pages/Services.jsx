import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import Reveal from '../components/Reveal';
import Icon from '../components/Icon';
import services from '../data/services';
import './Services.css';

export default function Services() {
  return (
    <div>
      <PageHeader
        eyebrow="خدماتنا"
        title="حلول هندسية متكاملة من الفكرة إلى التسليم"
        desc="خمس خدمات أساسية مترابطة تغطي دورة حياة مشروعك بالكامل، بإشراف هندسي احترافي في كل مرحلة."
        image="https://images.unsplash.com/photo-1531973576160-7125cd663d86?w=1800&q=80"
      />

      <section className="section services-detail">
        <div className="container">
          {services.map((s, i) => (
            <Reveal key={s.id} className={`service-detail-row ${i % 2 ? 'reverse' : ''}`}>
              <div className="service-detail-media corner-frame">
                <img src={s.image} alt={s.title} loading="lazy" />
              </div>
              <div className="service-detail-body">
                <div className="service-detail-icon">
                  <Icon name={s.icon} size={30} />
                </div>
                <span className="eyebrow">خدمة {String(i + 1).padStart(2, '0')}</span>
                <h2>{s.title}</h2>
                <p className="service-detail-desc">{s.description}</p>
                <ul className="service-features">
                  {s.features.map((f) => (
                    <li key={f}>
                      <Icon name="check" size={17} />
                      {f}
                    </li>
                  ))}
                </ul>
                <Link to="/quote" className="btn btn-dark">
                  اطلب هذه الخدمة
                  <Icon name="arrow" size={17} />
                </Link>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="cta blueprint-grid-dark">
        <div className="container cta-inner">
          <Reveal>
            <h2 className="cta-title">لست متأكدًا أي خدمة تناسب مشروعك؟</h2>
            <p className="cta-desc">تواصل مع فريقنا الهندسي للحصول على استشارة أولية مجانية.</p>
            <Link to="/contact" className="btn btn-primary">تواصل معنا</Link>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
