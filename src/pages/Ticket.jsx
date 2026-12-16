import { useState } from 'react';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import { Printer, TicketX } from 'lucide-react';
import TicketCard from '../components/TicketCard';
import EmptyState from '../components/EmptyState';
import Modal from '../components/Modal';
import { useApp } from '../context/AppContext';

export default function Ticket() {
  const { id } = useParams();
  const { state } = useLocation();
  const navigate = useNavigate();
  const { registrations, events, cancelRegistration, toast } = useApp();
  const [cancelOpen, setCancelOpen] = useState(false);

  const ticket = registrations.find((r) => r.id === id);
  const ev = ticket && events.find((e) => e.id === ticket.eventId);

  if (!ticket || !ev) {
    return (
      <EmptyState
        icon={TicketX}
        title="Ticket not found"
        text="This ticket doesn't exist or the registration was cancelled."
        action={<Link to="/tickets" className="btn btn--primary">Go to my tickets</Link>}
      />
    );
  }

  const cancel = () => {
    cancelRegistration(ticket.id);
    setCancelOpen(false);
    toast('Registration cancelled. Your seat has been released.', 'info');
    navigate('/tickets');
  };

  return (
    <>
      <div className="page-head">
        <div>
          <h2>{state?.justRegistered ? 'Registration confirmed!' : 'Your event pass'}</h2>
          <p>Show this ticket at event check-in.</p>
        </div>
      </div>

      <div className="ticket-wrap">
        <TicketCard ticket={ticket} event={ev} />

        <div className="ticket-actions no-print">
          <button className="btn btn--primary" onClick={() => window.print()}>
            <Printer size={17} /> Download / Print ticket
          </button>
          <Link to="/dashboard" className="btn btn--ghost">Back to dashboard</Link>
          <button className="btn btn--danger-soft" onClick={() => setCancelOpen(true)}>
            Cancel registration
          </button>
        </div>
        <p className="ticket-note no-print">
          Tip: choose &ldquo;Save as PDF&rdquo; in the print dialog to download your ticket.
        </p>
      </div>

      <Modal
        open={cancelOpen}
        onClose={() => setCancelOpen(false)}
        title="Cancel registration?"
        size="sm"
        footer={
          <>
            <button className="btn btn--ghost" onClick={() => setCancelOpen(false)}>Keep ticket</button>
            <button className="btn btn--danger" onClick={cancel}>Yes, cancel</button>
          </>
        }
      >
        <p>
          Your seat for <strong>{ev.title}</strong> will be released and this ticket will stop working.
        </p>
      </Modal>
    </>
  );
}
