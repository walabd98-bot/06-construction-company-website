import { useState } from 'react';
import PageHeader from '../components/PageHeader';
import Reveal from '../components/Reveal';
import Icon from '../components/Icon';
import './Quote.css';

const projectTypes = ['سكني', 'تجاري', 'فندقي', 'إداري', 'ترميم وإعادة تأهيل'];
const budgets = ['أقل من 500 ألف ريال', '500 ألف - مليون ريال', '1 - 5 ملايين ريال', 'أكثر من 5 ملايين ريال'];

export default function Quote() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: '', phone: '', email: '', city: '',
    projectType: projectTypes[0], budget: budgets[0], message: '',
  });

  const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div>
      <PageHeader
        eyebrow="عرض سعر"
        title="احصل على عرض سعر مفصّل لمشروعك"
        desc="أخبرنا عن تفاصيل مشروعك، وسيتواصل معك فريقنا الهندسي خلال 48 ساعة عمل بعرض سعر مبدئي."
        image="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=1800&q=80"
      />

      <section className="section">
        <div className="container quote-grid">
          <Reveal className="quote-form-wrap card">
            {submitted ? (
              <div className="quote-success">
                <Icon name="check" size={40} />
                <h3>تم استلام طلبك بنجاح</h3>
                <p>شكرًا لك {form.name}، سيتواصل معك أحد مهندسينا المختصين خلال 48 ساعة عمل.</p>
              </div>
            ) : (
              <form className="quote-form" onSubmit={handleSubmit}>
                <div className="form-row">
                  <label>
                    الاسم الكامل
                    <input required type="text" value={form.name} onChange={update('name')} placeholder="مثال: محمد العتيبي" />
                  </label>
                  <label>
                    رقم الجوال
                    <input required type="tel" dir="ltr" value={form.phone} onChange={update('phone')} placeholder="05xxxxxxxx" />
                  </label>
                </div>
                <div className="form-row">
                  <label>
                    البريد الإلكتروني
                    <input required type="email" dir="ltr" value={form.email} onChange={update('email')} placeholder="example@email.com" />
                  </label>
                  <label>
                    المدينة
                    <input required type="text" value={form.city} onChange={update('city')} placeholder="الرياض" />
                  </label>
                </div>
                <div className="form-row">
                  <label>
                    نوع المشروع
                    <select value={form.projectType} onChange={update('projectType')}>
                      {projectTypes.map((t) => <option key={t}>{t}</option>)}
                    </select>
                  </label>
                  <label>
                    الميزانية التقديرية
                    <select value={form.budget} onChange={update('budget')}>
                      {budgets.map((b) => <option key={b}>{b}</option>)}
                    </select>
                  </label>
                </div>
                <label>
                  تفاصيل المشروع
                  <textarea rows={5} value={form.message} onChange={update('message')} placeholder="اكتب وصفًا موجزًا لمشروعك، المساحة، الموقع، وأي متطلبات خاصة..." />
                </label>
                <button type="submit" className="btn btn-primary btn-block">
                  إرسال طلب عرض السعر
                  <Icon name="arrow" size={18} />
                </button>
              </form>
            )}
          </Reveal>

          <Reveal delay={1} className="quote-info">
            <h3>كيف تسير العملية؟</h3>
            <ul className="quote-steps">
              <li><span className="quote-step-num">01</span><span>تعبئة نموذج طلب عرض السعر بتفاصيل مشروعك</span></li>
              <li><span className="quote-step-num">02</span><span>تواصل فريقنا الهندسي خلال 48 ساعة عمل</span></li>
              <li><span className="quote-step-num">03</span><span>زيارة ميدانية أو اجتماع لدراسة المتطلبات</span></li>
              <li><span className="quote-step-num">04</span><span>استلام عرض سعر تفصيلي وجدول زمني مقترح</span></li>
            </ul>
            <div className="quote-contact-card">
              <Icon name="phone" size={20} />
              <div>
                <span className="project-fact-label">أو تواصل معنا مباشرة</span>
                <span dir="ltr" className="quote-phone">+966 11 234 5678</span>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
