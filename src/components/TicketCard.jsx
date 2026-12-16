import { Calendar, Clock, MapPin } from 'lucide-react';
import QRPlaceholder from './QRPlaceholder';
import { formatDate, formatTimeRange } from '../utils/format';

export default function TicketCard({ ticket, event }) {
  return (
    <div className="ticket print-area">
      <div className="ticket__top">
        <span className="ticket__eyebrow">SOCIETYSYNC / EVENT PASS</span>
        <h2>{event.title}</h2>
        <span className="ticket__society">{event.society}</span>
      </div>

      <div className="ticket__body">
        <div className="ticket__info">
          <div className="ticket__field">
            <span className="ticket__label">ATTENDEE</span>
            <strong className="ticket__name">{ticket.studentName}</strong>
            {ticket.roll && <span className="ticket__sub">ID: {ticket.roll}</span>}
          </div>

          <div className="ticket__field">
            <span className="ticket__row">
              <Calendar size={17} /> {formatDate(event.date)}
            </span>
            <span className="ticket__row">
              <Clock size={17} /> {formatTimeRange(event.startTime, event.endTime)}
            </span>
            <span className="ticket__row ticket__row--muted">
              <MapPin size={17} /> {event.venue}
            </span>
          </div>

          <span className="badge badge--open ticket__status">● {ticket.status}</span>
        </div>

        <QRPlaceholder value={ticket.id} />
      </div>

      <div className="ticket__foot">
        <span>
          TICKET ID <strong>{ticket.id}</strong>
        </span>
        <span>Registered {new Date(ticket.registeredAt).toLocaleDateString('en-GB')}</span>
      </div>
    </div>
  );
}
