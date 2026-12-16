import { Link } from 'react-router-dom';
import { Ticket } from 'lucide-react';
import EmptyState from '../components/EmptyState';
import { useApp } from '../context/AppContext';
import { dayNumber, formatTimeRange, getStatus, monthShort } from '../utils/format';

export default function MyTickets() {
  const { registrations, events } = useApp();
  const mine = registrations
    .map((r) => ({ reg: r, ev: events.find((e) => e.id === r.eventId) }))
    .filter((x) => x.ev)
    .sort((a, b) => a.ev.date.localeCompare(b.ev.date));

  return (
    <>
      <div className="page-head">
        <div>
          <h2>My tickets</h2>
          <p>Every event pass you hold, in one place.</p>
        </div>
      </div>

      {mine.length > 0 ? (
        <div className="card-grid">
          {mine.map(({ reg, ev }) => (
            <div key={reg.id} className="mini-ticket">
              <div className="date-block">
                <span>{monthShort(ev.date)}</span>
                <strong>{dayNumber(ev.date)}</strong>
              </div>
              <h4>{ev.title}</h4>
              <p>{formatTimeRange(ev.startTime, ev.endTime)}</p>
              <p>{ev.venue}</p>
              <div className="mini-ticket__foot">
                <span className="mini-ticket__id">{reg.id}</span>
                <span className={`badge badge--${getStatus(ev).key === 'done' ? 'done' : 'open'}`}>
                  {getStatus(ev).key === 'done' ? 'Attended' : reg.status}
                </span>
              </div>
              <Link to={`/tickets/${reg.id}`} className="btn btn--primary btn--block">
                View ticket
              </Link>
            </div>
          ))}
        </div>
      ) : (
        <EmptyState
          icon={Ticket}
          title="You don't have any tickets yet"
          text="Register for an event and your digital ticket will appear here."
          action={<Link to="/events" className="btn btn--primary">Explore events</Link>}
        />
      )}
    </>
  );
}
