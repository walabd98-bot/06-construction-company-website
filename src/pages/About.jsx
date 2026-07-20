import PageHeader from '../components/PageHeader';
import Reveal from '../components/Reveal';
import DimDivider from '../components/DimDivider';
import Icon from '../components/Icon';
import StatsBar from '../components/StatsBar';
import './About.css';

const values = [
  { icon: 'shield', title: 'الجودة', text: 'لا نساوم على معايير الجودة في أي مرحلة من مراحل التنفيذ.' },
  { icon: 'clock', title: 'الالتزام بالوقت', text: 'نسلّم مشاريعنا في الموعد المتفق عليه دون تأخير.' },
  { icon: 'users', title: 'الشراكة', text: 'نتعامل مع كل عميل كشريك، ونشركه في كل قرار هندسي.' },
  { icon: 'target', title: 'الدقة', text: 'كل تفصيلة مدروسة هندسيًا من المخطط وحتى التسليم.' },
];

const timeline = [
  { year: '2008', text: 'تأسيس الشركة في الرياض بفريق من 6 مهندسين.' },
  { year: '2013', text: 'افتتاح فرع جدة وتوسيع نطاق الأعمال ليشمل التصميم الداخلي.' },
  { year: '2018', text: 'تجاوز عدد المشاريع المنجزة 150 مشروعًا سكنيًا وتجاريًا.' },
  { year: '2023', text: 'إطلاق قسم إدارة المشاريع المتخصص وفق منهجية PMI.' },
  { year: '2026', text: 'أكثر من 240 مشروعًا منجزًا وفريق يضم 95 متخصصًا.' },
];

export default function About() {
  return (
    <div>
      <PageHeader
        eyebrow="من نحن"
        title="قصة شركة بُنيت على الثقة والدقة الهندسية"
        desc="منذ عام 2008، ونحن نحوّل المخططات الهندسية إلى مبانٍ قائمة تروي قصة نجاح كل عميل."
        image="https://images.unsplash.com/photo-1541976590-713941681591?w=1800&q=80"
      />

      <section className="section">
        <div className="container about-story-grid">
          <Reveal className="about-story-media corner-frame">
            <img
              src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=900&q=80"
              alt="مكتب هندسي لشركة بناء المستقبل"
            />
          </Reveal>
          <Reveal delay={1}>
            <span className="eyebrow">قصتنا</span>
            <h2 className="section-title">من مكتب هندسي صغير إلى شركة رائدة في القطاع</h2>
            <p className="section-desc" style={{ marginBottom: 'var(--space-2)' }}>
              انطلقت بناء المستقبل من فكرة بسيطة: أن يحصل كل عميل على تنفيذ هندسي يليق بحجم حلمه.
              اليوم، وبعد أكثر من 18 عامًا، نفّذنا مئات المشاريع السكنية والتجارية والفندقية في
              مختلف مدن المملكة ومصر، وأصبحنا اسمًا موثوقًا في قطاع المقاولات والتصميم المعماري.
            </p>
            <p className="section-desc">
              يقوم نجاحنا على فريق هندسي متكامل يجمع بين خبرة التنفيذ الميداني ودقة التصميم
              المعماري، مع التزام راسخ بأعلى معايير الجودة والسلامة المهنية.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section vision-mission blueprint-grid-dark">
        <div className="container vm-grid">
          <Reveal className="vm-card corner-frame">
            <Icon name="compass" size={34} />
            <h3>رؤيتنا</h3>
            <p>أن نكون الخيار الهندسي الأول في المنطقة لكل من يبحث عن تنفيذ استثنائي وهوية معمارية مميزة.</p>
          </Reveal>
          <Reveal delay={1} className="vm-card corner-frame">
            <Icon name="target" size={34} />
            <h3>رسالتنا</h3>
            <p>تقديم حلول هندسية ومعمارية متكاملة، بجودة تنفيذ عالية والتزام تام بالوقت والتكلفة المتفق عليها.</p>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal className="section-head center">
            <span className="eyebrow" style={{ justifyContent: 'center' }}>قيمنا</span>
            <h2 className="section-title">المبادئ التي تحكم عملنا</h2>
          </Reveal>
          <div className="values-grid">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={(i % 4) + 1} className="value-card card">
                <Icon name={v.icon} size={28} />
                <h4>{v.title}</h4>
                <p>{v.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section timeline-section">
        <div className="container">
          <Reveal className="section-head center">
            <span className="eyebrow" style={{ justifyContent: 'center' }}>مسيرتنا</span>
            <h2 className="section-title">18 عامًا من الإنجازات المتراكمة</h2>
          </Reveal>
          <DimDivider />
          <div className="timeline">
            {timeline.map((t, i) => (
              <Reveal key={t.year} delay={(i % 5) + 1} className="timeline-item">
                <span className="timeline-year">{t.year}</span>
                <span className="timeline-text">{t.text}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <StatsBar />
    </div>
  );
}
