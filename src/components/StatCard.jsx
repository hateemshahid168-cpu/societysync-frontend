import { Link } from 'react-router-dom';

export default function StatCard({ value, label, hint, to, icon: Icon }) {
  const body = (
    <>
      {Icon && (
        <span className="stat-card__icon">
          <Icon size={20} />
        </span>
      )}
      <span className="stat-card__value">{value}</span>
      <span className="stat-card__label">{label}</span>
      {hint && <span className="stat-card__hint">{hint}</span>}
    </>
  );

  return to ? (
    <Link to={to} className="stat-card stat-card--link">
      {body}
    </Link>
  ) : (
    <div className="stat-card">{body}</div>
  );
}
