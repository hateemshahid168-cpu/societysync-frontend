import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SearchX } from 'lucide-react';
import SearchBar from '../components/SearchBar';
import EventFilters from '../components/EventFilters';
import EventCard from '../components/EventCard';
import EmptyState from '../components/EmptyState';
import { useApp } from '../context/AppContext';
import { isPast } from '../utils/format';

export default function Events() {
  const { events } = useApp();
  const [params] = useSearchParams();
  const [query, setQuery] = useState(params.get('q') || '');
  const [category, setCategory] = useState('All');

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return events
      .filter((e) => category === 'All' || e.category === category)
      .filter(
        (e) =>
          !q ||
          [e.title, e.society, e.venue, e.category, e.tag, e.description].some((f) =>
            String(f || '').toLowerCase().includes(q),
          ),
      )
      .sort((a, b) => {
        const pa = isPast(a);
        const pb = isPast(b);
        if (pa !== pb) return pa ? 1 : -1; // upcoming first
        return pa ? b.date.localeCompare(a.date) : a.date.localeCompare(b.date);
      });
  }, [events, query, category]);

  const reset = () => {
    setQuery('');
    setCategory('All');
  };

  return (
    <>
      <div className="page-head">
        <div>
          <h2>Explore what&apos;s happening</h2>
          <p>Discover inspiring events hosted by student societies.</p>
        </div>
      </div>

      <SearchBar value={query} onChange={setQuery} />
      <EventFilters value={category} onChange={setCategory} />

      <p className="result-count" aria-live="polite">
        {results.length} {results.length === 1 ? 'event' : 'events'} found
      </p>

      {results.length > 0 ? (
        <div className="card-grid">
          {results.map((e) => (
            <EventCard key={e.id} event={e} />
          ))}
        </div>
      ) : (
        <EmptyState
          icon={SearchX}
          title="No events match your search"
          text="Try a different keyword or clear the filters to see everything that's on."
          action={
            <button className="btn btn--primary" onClick={reset}>
              Clear search &amp; filters
            </button>
          }
        />
      )}
    </>
  );
}
