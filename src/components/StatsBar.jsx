import useCounter from '../hooks/useCounter';
import stats from '../data/stats';
import './StatsBar.css';

function StatItem({ stat }) {
  const [ref, value] = useCounter(stat.value);
  return (
    <div className="stat-item" ref={ref}>
      <span className="stat-value">
        {value}
        <span className="stat-suffix">{stat.suffix}</span>
      </span>
      <span className="stat-label">{stat.label}</span>
    </div>
  );
}

export default function StatsBar({ dark = true }) {
  return (
    <div className={`stats-bar ${dark ? 'is-dark' : ''}`}>
      <div className="container stats-grid">
        {stats.map((s) => (
          <StatItem key={s.id} stat={s} />
        ))}
      </div>
    </div>
  );
}
