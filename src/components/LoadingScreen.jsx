import { useEffect, useState } from 'react';
import './LoadingScreen.css';

export default function LoadingScreen() {
  const [hidden, setHidden] = useState(false);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setHidden(true), 1100);
    const t2 = setTimeout(() => setGone(true), 1700);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  if (gone) return null;

  return (
    <div className={`loading-screen ${hidden ? 'is-hidden' : ''}`}>
      <div className="loading-inner">
        <img src="/logo.svg" alt="بناء المستقبل" className="loading-logo" />
        <div className="loading-bar">
          <span className="loading-bar-fill" />
        </div>
        <p className="loading-caption">نُجهّز لكم رؤية بناء المستقبل...</p>
      </div>
    </div>
  );
}
