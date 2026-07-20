import { Link } from 'react-router-dom';
import Reveal from '../components/Reveal';
import DimDivider from '../components/DimDivider';
import StatsBar from '../components/StatsBar';
import ServiceCard from '../components/ServiceCard';
import ProjectCard from '../components/ProjectCard';
import Icon from '../components/Icon';
import services from '../data/services';
import projects from '../data/projects';
import './Home.css';

export default function Home() {
  const featured = projects.slice(0, 3);

  return (
    <div>
      {/* ---------- Hero ---------- */}
      <section className="hero blueprint-grid-dark">
        <div className="hero-media">
          <img
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1800&q=80"
            alt="مشروع إنشائي حديث لشركة بناء المستقبل"
          />
          <div className="hero-scrim" />
        </div>

        <div className="container hero-inner">
          <Reveal>
            <span className="eyebrow">هندسة · مقاولات · تصميم معماري</span>
          </Reveal>
          <Reveal delay={1}>
            <h1 className="hero-title">
              نبني رؤيتك<span className="hero-title-dot">.</span>
              <br />
              ونحوّل أفكارك إلى واقع.
            </h1>
          </Reveal>
          <Reveal delay={2}>
            <p className="hero-desc">
              شركة بناء المستقبل للهندسة والمقاولات، شريكك الهندسي منذ عام 2008، نحوّل المخططات إلى
              مبانٍ قائمة بجودة تنفيذ واحترافية تليق بطموحك.
            </p>
          </Reveal>
          <Reveal delay={3}>
            <div className="hero-actions">
              <Link to="/quote" className="btn btn-primary">
                اطلب عرض سعر
                <Icon name="arrow" size={18} />
              </Link>
              <Link to="/projects" className="btn btn-outline">
                استعرض مشاريعنا
              </Link>
            </div>
          </Reveal>
        </div>

        <div className="hero-blueprint-tag corner-frame">
          <span>DWG-2026 / بناء المستقبل</span>
        </div>
      </section>

      <StatsBar dark={false} />

      {/* ---------- Intro ---------- */}
      <section className="section intro">
        <div className="container intro-grid">
          <Reveal className="intro-media corner-frame">
            <img
              src="https://images.unsplash.com/photo-1541976590-713941681591?w=900&q=80"
              alt="فريق هندسي في موقع تنفيذ"
            />
          </Reveal>
          <Reveal delay={1}>
            <span className="eyebrow">من نحن</span>
            <h2 className="section-title">
              شريكك الهندسي الموثوق منذ أكثر من 18 عامًا
            </h2>
            <p className="section-desc" style={{ marginBottom: 'var(--space-3)' }}>
              نجمع بين الدقة الهندسية والحس الجمالي لننفّذ مشاريع تجمع بين المتانة الإنشائية
              والهوية المعمارية المميزة، من الفكرة الأولى وحتى تسليم المفتاح.
            </p>
            <ul className="intro-points">
              <li>
                <Icon name="check" size={18} />
                فرق هندسية متخصصة في كل مراحل المشروع
              </li>
              <li>
                <Icon name="check" size={18} />
                التزام تعاقدي بالجودة والمدة الزمنية
              </li>
              <li>
                <Icon name="check" size={18} />
                استخدام أحدث تقنيات النمذجة والتنفيذ
              </li>
            </ul>
            <Link to="/about" className="btn btn-dark" style={{ marginTop: 'var(--space-4)' }}>
              تعرّف علينا أكثر
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ---------- Services ---------- */}
      <section className="section services-section blueprint-grid">
        <div className="container">
          <Reveal className="section-head center">
            <span className="eyebrow" style={{ justifyContent: 'center' }}>خدماتنا</span>
            <h2 className="section-title">حلول هندسية متكاملة تحت سقف واحد</h2>
            <p className="section-desc">
              من التصميم إلى التنفيذ، نقدّم منظومة خدمات هندسية شاملة تغطي جميع احتياجات مشروعك.
            </p>
          </Reveal>
          <div className="services-grid">
            {services.map((s, i) => (
              <Reveal key={s.id} delay={(i % 3) + 1}>
                <ServiceCard service={s} index={i} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Featured Projects ---------- */}
      <section className="section">
        <div className="container">
          <Reveal className="section-head featured-head">
            <div>
              <span className="eyebrow">أعمالنا</span>
              <h2 className="section-title">مشاريع نفخر بتوقيعنا عليها</h2>
            </div>
            <Link to="/projects" className="btn btn-outline btn-dark-outline">
              جميع المشاريع
              <Icon name="arrow" size={18} />
            </Link>
          </Reveal>
          <div className="projects-grid">
            {featured.map((p, i) => (
              <Reveal key={p.id} delay={(i % 3) + 1}>
                <ProjectCard project={p} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- CTA ---------- */}
      <section className="cta blueprint-grid-dark">
        <div className="container cta-inner">
          <Reveal>
            <DimDivider label="ابدأ مشروعك" />
            <h2 className="cta-title">هل لديك مشروع تطمح لتنفيذه؟</h2>
            <p className="cta-desc">
              فريقنا الهندسي جاهز لدراسة فكرتك وتحويلها إلى عرض سعر تفصيلي خلال 48 ساعة.
            </p>
            <div className="hero-actions" style={{ justifyContent: 'center' }}>
              <Link to="/quote" className="btn btn-primary">
                اطلب عرض سعر الآن
              </Link>
              <Link to="/contact" className="btn btn-outline">
                تواصل معنا
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
