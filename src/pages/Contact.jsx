import { useState } from 'react';
import PageHeader from '../components/PageHeader';
import Reveal from '../components/Reveal';
import Icon from '../components/Icon';
import './Contact.css';

const info = [
  { icon: 'pin', label: 'العنوان', value: 'الرياض، حي العليا، طريق الملك فهد' },
  { icon: 'phone', label: 'الهاتف', value: '+966 11 234 5678', dir: 'ltr' },
  { icon: 'mail', label: 'البريد الإلكتروني', value: 'info@binamustaqbal.sa', dir: 'ltr' },
  { icon: 'clock', label: 'ساعات العمل', value: 'الأحد - الخميس، 8ص - 5م' },
];

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div>
      <PageHeader
        eyebrow="تواصل معنا"
        title="نسعد بتواصلك معنا"
        desc="لأي استفسار عام أو ملاحظة، فريقنا جاهز للرد عليك في أقرب وقت."
        image="https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=1800&q=80"
      />

      <section className="section">
        <div className="container contact-grid">
          <Reveal className="contact-info">
            {info.map((it) => (
              <div className="contact-info-item" key={it.label}>
                <span className="contact-info-icon"><Icon name={it.icon} size={20} /></span>
                <div>
                  <span className="project-fact-label">{it.label}</span>
                  <span dir={it.dir} className="contact-info-value">{it.value}</span>
                </div>
              </div>
            ))}
            <div className="contact-map corner-frame">
              <img
                src="https://images.unsplash.com/photo-1524661135-423995f22d0b?w=900&q=80"
                alt="موقع مكتب بناء المستقبل على الخريطة"
                loading="lazy"
              />
            </div>
          </Reveal>

          <Reveal delay={1} className="contact-form-wrap card">
            {sent ? (
              <div className="quote-success">
                <Icon name="check" size={40} />
                <h3>تم إرسال رسالتك</h3>
                <p>شكرًا لتواصلك معنا، سنعاود الرد عليك في أقرب وقت ممكن.</p>
              </div>
            ) : (
              <form className="quote-form" onSubmit={handleSubmit}>
                <div className="form-row">
                  <label>
                    الاسم
                    <input required type="text" value={form.name} onChange={update('name')} placeholder="اسمك الكامل" />
                  </label>
                  <label>
                    البريد الإلكتروني
                    <input required type="email" dir="ltr" value={form.email} onChange={update('email')} placeholder="example@email.com" />
                  </label>
                </div>
                <label>
                  الموضوع
                  <input required type="text" value={form.subject} onChange={update('subject')} placeholder="موضوع الرسالة" />
                </label>
                <label>
                  الرسالة
                  <textarea required rows={5} value={form.message} onChange={update('message')} placeholder="اكتب رسالتك هنا..." />
                </label>
                <button type="submit" className="btn btn-primary btn-block">
                  إرسال الرسالة
                  <Icon name="arrow" size={18} />
                </button>
              </form>
            )}
          </Reveal>
        </div>
      </section>
    </div>
  );
}
