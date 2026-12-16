import { CATEGORIES } from '../data/events';

export default function EventFilters({ value, onChange }) {
  const options = ['All events', ...CATEGORIES];
  return (
    <div className="filter-row" role="tablist" aria-label="Filter by category">
      {options.map((opt) => {
        const key = opt === 'All events' ? 'All' : opt;
        const active = value === key;
        return (
          <button
            key={opt}
            role="tab"
            aria-selected={active}
            className={`filter-pill ${active ? 'is-active' : ''}`}
            onClick={() => onChange(key)}
          >
            {opt}
          </button>
        );
      })}
    </div>
  );
}
