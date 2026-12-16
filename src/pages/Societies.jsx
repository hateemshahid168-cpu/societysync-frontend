import { Link } from 'react-router-dom';
import { Check, Plus, Users } from 'lucide-react';
import { societies } from '../data/societies';
import { useApp } from '../context/AppContext';
import { isPast } from '../utils/format';

export default function Societies() {
  const { events, joined, toggleSociety, toast } = useApp();

  const toggle = (name) => {
    const nowMember = toggleSociety(name);
    toast(nowMember ? `You joined ${name}.` : `You left ${name}.`, nowMember ? 'success' : 'info');
  };

  return (
    <>
      <div className="page-head">
        <div>
          <h2>Societies</h2>
          <p>Find a community that matches your interests.</p>
        </div>
      </div>

      <div className="card-grid">
        {societies.map((s) => {
          const isMember = joined.includes(s.name);
          const upcoming = events.filter((e) => e.society === s.name && !isPast(e)).length;
          return (
            <article key={s.name} className="society-card">
              <div className="society-card__avatar">{s.name.charAt(0)}</div>
              <span className="society-card__focus">{s.focus}</span>
              <h3>{s.name}</h3>
              <p>{s.description}</p>
              <p className="society-card__meta">
                <Users size={15} /> {s.members + (isMember ? 1 : 0)} members · {upcoming} upcoming
              </p>
              <div className="society-card__actions">
                <button className={`btn ${isMember ? 'btn--ghost' : 'btn--primary'}`} onClick={() => toggle(s.name)}>
                  {isMember ? (
                    <>
                      <Check size={16} /> Joined
                    </>
                  ) : (
                    <>
                      <Plus size={16} /> Join
                    </>
                  )}
                </button>
                <Link to={`/events?q=${encodeURIComponent(s.name)}`} className="link-strong">
                  View events
                </Link>
              </div>
            </article>
          );
        })}
      </div>
    </>
  );
}
