import PageHeader from '../components/PageHeader';
import Reveal from '../components/Reveal';
import Icon from '../components/Icon';
import team from '../data/team';
import './Team.css';

export default function Team() {
  return (
    <div>
      <PageHeader
        eyebrow="فريق العمل"
        title="عقول هندسية تصنع مبانٍ تدوم"
        desc="فريق من المهندسين والمصممين والمختصين، جمعتهم الخبرة والشغف بالتفاصيل الهندسية الدقيقة."
        image="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1800&q=80"
      />

      <section className="section">
        <div className="container">
          <div className="team-grid">
            {team.map((m, i) => (
              <Reveal key={m.id} delay={(i % 3) + 1} className="team-card corner-frame">
                <div className="team-card-media">
                  <img src={m.image} alt={m.name} loading="lazy" />
                </div>
                <div className="team-card-body">
                  <span className="tag-pill team-dept">{m.dept}</span>
                  <h3>{m.name}</h3>
                  <p className="team-role">{m.role}</p>
                  <p className="team-bio">{m.bio}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section join-section blueprint-grid-dark">
        <div className="container join-inner">
          <Reveal>
            <Icon name="users" size={36} />
            <h2>هل ترغب بالانضمام إلى فريقنا؟</h2>
            <p>نبحث دائمًا عن مهندسين ومصممين طموحين لينضموا إلى منظومة بناء المستقبل.</p>
            <a href="mailto:careers@binamustaqbal.sa" className="btn btn-primary">
              أرسل سيرتك الذاتية
            </a>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
