import { Search, X } from 'lucide-react';

export default function SearchBar({ value, onChange, placeholder = 'Search events, workshops, societies...' }) {
  return (
    <div className="search-bar">
      <Search size={20} className="search-bar__icon" />
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label="Search events"
      />
      {value && (
        <button className="icon-btn" onClick={() => onChange('')} aria-label="Clear search">
          <X size={18} />
        </button>
      )}
    </div>
  );
}
