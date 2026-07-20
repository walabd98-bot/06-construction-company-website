import { Link } from 'react-router-dom';
import Icon from '../components/Icon';
import './NotFound.css';

export default function NotFound() {
  return (
    <div className="not-found blueprint-grid-dark">
      <div className="container not-found-inner">
        <span className="not-found-code">404</span>
        <div className="dim-divider not-found-divider" role="presentation">
          <span className="dim-line" />
          <span className="dim-label">مخطط غير موجود</span>
          <span className="dim-line" />
        </div>
        <h1>هذه الصفحة خارج حدود المخطط</h1>
        <p>يبدو أن الصفحة التي تبحث عنها غير موجودة أو تم نقلها إلى مكان آخر.</p>
        <div className="not-found-actions">
          <Link to="/" className="btn btn-primary">
            <Icon name="arrow" size={18} />
            العودة للصفحة الرئيسية
          </Link>
          <Link to="/contact" className="btn btn-outline">تواصل معنا</Link>
        </div>
      </div>
    </div>
  );
}
