import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Calendar, CalendarX, CheckCircle2, Clock, MapPin, Tag, Users } from 'lucide-react';
import EventBanner from '../components/EventBanner';
import EmptyState from '../components/EmptyState';
import Modal from '../components/Modal';
import { useApp } from '../context/AppContext';
import { formatDate, formatFee, formatTimeRange, getStatus, seatsLeft } from '../utils/format';

export default function EventDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { events, registrations, registerForEvent, profile, toast } = useApp();

  const [confirmOpen, setConfirmOpen] = useState(false);
  const [successTicket, setSuccessTicket] = useState(null);
  const [name, setName] = useState(profile.name === 'Student' ? '' : profile.name);
  const [roll, setRoll] = useState('');
  const [nameError, setNameError] = useState('');

  const ev = events.find((e) => e.id === id);

  if (!ev) {
    return (
      <EmptyState
        icon={CalendarX}
        title="Event not found"
        text="This event may have been removed by the organizer."
        action={<Link to="/events" className="btn btn--primary">Back to events</Link>}
      />
    );
  }

  const myTicket = registrations.find((r) => r.eventId === ev.id);
  const status = getStatus(ev);
  const left = seatsLeft(ev);
  const pct = Math.min(100, Math.round((ev.registered / ev.capacity) * 100));

  const confirm = (e) => {
    e.preventDefault();
    if (name.trim().length < 2) {
      setNameError('Please enter your full name – it appears on your ticket.');
      return;
    }
    const res = registerForEvent(ev.id, { name: name.trim(), roll: roll.trim() });
    if (!res.ok) {
      setConfirmOpen(false);
      toast(res.error, 'error');
      return;
    }
    setConfirmOpen(false);
    setSuccessTicket(res.ticket);
    toast(`You're registered for ${ev.title}!`);
  };

  let action;
  if (myTicket) {
    action = (
      <>
        <div className="registered-note">
          <CheckCircle2 size={18} /> You&apos;re registered
        </div>
        <Link to={`/tickets/${myTicket.id}`} className="btn btn--primary btn--block">
          View ticket
        </Link>
      </>
    );
  } else if (status.key === 'done') {
    action = <button className="btn btn--primary btn--block" disabled>Event completed</button>;
  } else if (status.key === 'full') {
    action = <button className="btn btn--primary btn--block" disabled>Event full</button>;
  } else {
    action = (
      <button className="btn btn--primary btn--block" onClick={() => setConfirmOpen(true)}>
        Register now
      </button>
    );
  }

  return (
    <>
      <Link to="/events" className="back-link">
        <ArrowLeft size={16} /> All events
      </Link>

      <div className="details-grid">
        <div className="details-main">
          <EventBanner event={ev} className="details-banner">
            <div className="details-banner__overlay">
              <span className="details-banner__society">{ev.society.toUpperCase()}</span>
              <h2>{ev.title}</h2>
              <p>{ev.tagline}</p>
            </div>
          </EventBanner>

          <section className="details-section">
            <h3>About the event</h3>
            <p>{ev.description}</p>
          </section>

          <section className="details-section">
            <h3>Event information</h3>
            <ul className="info-list">
              <li><Tag size={18} /><div><span>Category</span><strong>{ev.category}</strong></div></li>
              <li><Users size={18} /><div><span>Organizing society</span><strong>{ev.society}</strong></div></li>
              <li><Calendar size={18} /><div><span>Date</span><strong>{formatDate(ev.date)}</strong></div></li>
              <li><Clock size={18} /><div><span>Time</span><strong>{formatTimeRange(ev.startTime, ev.endTime)}</strong></div></li>
              <li><MapPin size={18} /><div><span>Venue</span><strong>{ev.venue}</strong></div></li>
            </ul>
          </section>
        </div>

        <aside className="register-card">
          <div className="register-card__head">
            <h3>Register for event</h3>
            <span className={`badge badge--${status.key}`}>{status.label}</span>
          </div>

          <ul className="register-card__rows">
            <li><Calendar size={18} /> {formatDate(ev.date)}</li>
            <li><Clock size={18} /> {formatTimeRange(ev.startTime, ev.endTime)}</li>
            <li><MapPin size={18} /> {ev.venue}</li>
          </ul>

          <div className="capacity">
            <div className="capacity__row">
              <strong>{status.key === 'done' ? 'Event finished' : `${left} seats remaining`}</strong>
              <span>
                {ev.registered} / {ev.capacity} registered
              </span>
            </div>
            <div className="progress" aria-hidden="true">
              <span style={{ width: `${pct}%` }} />
            </div>
          </div>

          <div className="register-card__fee">{formatFee(ev.fee)}</div>
          {action}
        </aside>
      </div>

      {/* Step 1: confirm details */}
      <Modal
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        title={`Register for ${ev.title}`}
        footer={
          <>
            <button className="btn btn--ghost" onClick={() => setConfirmOpen(false)}>Cancel</button>
            <button className="btn btn--primary" form="register-form" type="submit">Confirm registration</button>
          </>
        }
      >
        <form id="register-form" onSubmit={confirm} noValidate>
          <p className="modal__intro">
            {formatDate(ev.date)} · {ev.venue} · {formatFee(ev.fee)}
          </p>
          <div className={`field ${nameError ? 'has-error' : ''}`}>
            <label htmlFor="reg-name">Full name</label>
            <input
              id="reg-name"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                setNameError('');
              }}
              placeholder="e.g. Ayesha Khan"
              autoFocus
              aria-invalid={nameError ? 'true' : 'false'}
            />
            {nameError && <p className="field__error" role="alert">{nameError}</p>}
          </div>
          <div className="field">
            <label htmlFor="reg-roll">Student ID (optional)</label>
            <input id="reg-roll" value={roll} onChange={(e) => setRoll(e.target.value)} placeholder="e.g. 2022-CS-101" />
          </div>
        </form>
      </Modal>

      {/* Step 2: confirmation */}
      <Modal
        open={Boolean(successTicket)}
        onClose={() => setSuccessTicket(null)}
        title="Registration confirmed"
        footer={
          <>
            <button className="btn btn--ghost" onClick={() => setSuccessTicket(null)}>Stay here</button>
            <button
              className="btn btn--primary"
              onClick={() => navigate(`/tickets/${successTicket.id}`, { state: { justRegistered: true } })}
            >
              View ticket
            </button>
          </>
        }
      >
        <div className="success-box">
          <CheckCircle2 size={44} />
          <h4>You&apos;re in!</h4>
          <p>
            Your seat for <strong>{ev.title}</strong> is reserved. Your ticket ID is{' '}
            <strong>{successTicket?.id}</strong>.
          </p>
        </div>
      </Modal>
    </>
  );
}
