import { Link } from 'react-router-dom';
import { Calendar, MapPin, Users } from 'lucide-react';
import EventBanner from './EventBanner';
import { useApp } from '../context/AppContext';
import { getStatus, seatsLeft, shortDate, formatTime } from '../utils/format';

export default function EventCard({ event }) {
  const { registrations } = useApp();
  const status = getStatus(event);
  const registered = registrations.some((r) => r.eventId === event.id);
  const left = seatsLeft(event);

  return (
    <article className="event-card">
      <EventBanner event={event}>
        <span className="event-banner__tag">{(event.tag || event.category).toUpperCase()}</span>
      </EventBanner>

      <div className="event-card__body">
        <div className="event-card__badges">
          <span className={`badge badge--${status.key}`}>{status.label}</span>
          {registered && <span className="badge badge--registered">Registered</span>}
        </div>

        <h3 className="event-card__title">{event.title}</h3>
        <p className="event-card__society">{event.society}</p>

        <ul className="event-card__meta">
          <li>
            <Calendar size={15} />
            {shortDate(event.date)} • {formatTime(event.startTime)}
          </li>
          <li>
            <MapPin size={15} />
            {event.venue}
          </li>
          <li>
            <Users size={15} />
            {status.key === 'done' ? `${event.registered} attended` : `${left} seats left`}
          </li>
        </ul>

        <Link to={`/events/${event.id}`} className="btn btn--primary">
          View details
        </Link>
      </div>
    </article>
  );
}
