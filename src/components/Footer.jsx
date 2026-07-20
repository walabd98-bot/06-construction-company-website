import { NavLink } from 'react-router-dom';
import Icon from './Icon';
import './Footer.css';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer blueprint-grid-dark">
      <div className="container footer-top">
        <div className="footer-brand">
          <img src="/logo.svg" alt="بناء المستقبل للهندسة والمقاولات" className="footer-logo" />
          <p>
            نبني رؤيتك... ونحول أفكارك إلى واقع. شريكك الهندسي الموثوق في المقاولات، التصميم المعماري،
            والتصميم الداخلي منذ عام 2008.
          </p>
          <div className="footer-social">
            <a href="#" aria-label="تويتر / X">X</a>
            <a href="#" aria-label="انستغرام">IG</a>
            <a href="#" aria-label="لينكدإن">in</a>
          </div>
        </div>

        <div className="footer-col">
          <h4>روابط سريعة</h4>
          <ul>
            <li><NavLink to="/about">من نحن</NavLink></li>
            <li><NavLink to="/services">خدماتنا</NavLink></li>
            <li><NavLink to="/projects">مشاريعنا</NavLink></li>
            <li><NavLink to="/team">فريق العمل</NavLink></li>
            <li><NavLink to="/quote">اطلب عرض سعر</NavLink></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>خدماتنا</h4>
          <ul>
            <li><NavLink to="/services">المقاولات والتشييد</NavLink></li>
            <li><NavLink to="/services">التصميم المعماري</NavLink></li>
            <li><NavLink to="/services">التصميم الداخلي</NavLink></li>
            <li><NavLink to="/services">إدارة المشاريع</NavLink></li>
            <li><NavLink to="/services">الترميم وإعادة التأهيل</NavLink></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>تواصل معنا</h4>
          <ul className="footer-contact">
            <li><Icon name="pin" size={18} /><span>الرياض، حي العليا، طريق الملك فهد</span></li>
            <li><Icon name="phone" size={18} /><span dir="ltr">+966 11 234 5678</span></li>
            <li><Icon name="mail" size={18} /><span dir="ltr">info@binamustaqbal.sa</span></li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <p>© {year} بناء المستقبل للهندسة والمقاولات. جميع الحقوق محفوظة.</p>
          <p className="footer-credit">تصميم وتطوير احترافي</p>
        </div>
      </div>
    </footer>
  );
}
