import { Link } from 'react-router-dom';
import { Award, CalendarCheck, CalendarX, Compass, GraduationCap, Ticket, Users } from 'lucide-react';
import StatCard from '../components/StatCard';
import EventCard from '../components/EventCard';
import EmptyState from '../components/EmptyState';
import { useApp } from '../context/AppContext';
import { BASE_ATTENDED } from '../data/events';
import { buildCertificates } from '../utils/certificates';
import { dayNumber, firstName, formatTime, getStatus, isPast, monthShort } from '../utils/format';

const QUICK = [
  { to: '/events', label: 'Explore events', icon: Compass },
  { to: '/tickets', label: 'My tickets', icon: Ticket },
  { to: '/societies', label: 'Join a society', icon: Users },
  { to: '/certificates', label: 'Certificates', icon: Award },
];

export default function StudentDashboard() {
  const { events, registrations, profile } = useApp();

  const mine = registrations
    .map((r) => ({ reg: r, ev: events.find((e) => e.id === r.eventId) }))
    .filter((x) => x.ev);
  const upcoming = mine.filter((x) => !isPast(x.ev)).sort((a, b) => a.ev.date.localeCompare(b.ev.date));
  const completed = mine.filter((x) => isPast(x.ev));

  const attended = BASE_ATTENDED + completed.length;
  const certificates = buildCertificates(registrations, events).length;

  const registeredIds = new Set(registrations.map((r) => r.eventId));
  const recommended = events
    .filter((e) => !isPast(e) && !registeredIds.has(e.id) && e.registered < e.capacity)
    .sort((a, b) => a.date.localeCompare(b.date))
    .slice(0, 3);

  return (
    <>
      <div className="page-head">
        <div>
          <h2>Welcome back, {firstName(profile.name)}!</h2>
          <p>Your campus activities, all in one place.</p>
        </div>
      </div>

      <div className="stat-grid stat-grid--3">
        <StatCard value={String(upcoming.length).padStart(2, '0')} label="Upcoming Events" icon={CalendarCheck} to="/tickets" />
        <StatCard value={String(attended).padStart(2, '0')} label="Events Attended" icon={GraduationCap} />
        <StatCard value={String(certificates).padStart(2, '0')} label="Certificates" icon={Award} to="/certificates" />
      </div>

      <h3 className="block-title">My upcoming events</h3>
      {upcoming.length > 0 ? (
        <div className="stack">
          {upcoming.map(({ reg, ev }) => (
            <div key={reg.id} className="row-card">
              <div className="date-block">
                <span>{monthShort(ev.date)}</span>
                <strong>{dayNumber(ev.date)}</strong>
              </div>
              <div className="row-card__main">
                <h4>{ev.title}</h4>
                <p>
                  {ev.venue} · {formatTime(ev.startTime)}
                </p>
                <span className="row-card__society">{ev.society}</span>
              </div>
              <div className="row-card__actions">
                <Link to={`/events/${ev.id}`} className="btn btn--ghost">Details</Link>
                <Link to={`/tickets/${reg.id}`} className="btn btn--primary">View ticket</Link>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <EmptyState
          icon={CalendarX}
          title="No upcoming events yet"
          text="Register for an event and it will show up here with its digital ticket."
          action={<Link to="/events" className="btn btn--primary">Explore events</Link>}
        />
      )}

      <h3 className="block-title">Quick actions</h3>
      <div className="quick-grid">
        {QUICK.map(({ to, label, icon: Icon }) => (
          <Link key={to} to={to} className="quick">
            <span><Icon size={20} /></span>
            {label}
          </Link>
        ))}
      </div>

      {recommended.length > 0 && (
        <>
          <h3 className="block-title">Recommended events</h3>
          <div className="card-grid">
            {recommended.map((e) => (
              <EventCard key={e.id} event={e} />
            ))}
          </div>
        </>
      )}

      <h3 className="block-title">Registered events</h3>
      {mine.length > 0 ? (
        <div className="card table-card">
          <table className="data-table">
            <thead>
              <tr>
                <th>Event</th>
                <th>Ticket ID</th>
                <th>Status</th>
                <th aria-label="Actions" />
              </tr>
            </thead>
            <tbody>
              {mine.map(({ reg, ev }) => (
                <tr key={reg.id}>
                  <td data-label="Event"><strong>{ev.title}</strong></td>
                  <td data-label="Ticket ID">{reg.id}</td>
                  <td data-label="Status">
                    <span className={`badge badge--${getStatus(ev).key === 'done' ? 'done' : 'open'}`}>
                      {getStatus(ev).key === 'done' ? 'Attended' : reg.status}
                    </span>
                  </td>
                  <td data-label="">
                    <Link to={`/tickets/${reg.id}`} className="link-strong">View ticket</Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p className="muted">You haven&apos;t registered for any events yet.</p>
      )}

      <div className="cta-banner">
        <div>
          <h3>Explore more communities</h3>
          <p>Find a society, join a team, and take part in campus life.</p>
        </div>
        <Link to="/societies" className="btn btn--primary">Browse societies</Link>
      </div>
    </>
  );
}
