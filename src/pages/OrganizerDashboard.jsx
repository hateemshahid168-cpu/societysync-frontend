import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CalendarPlus, Eye, Pencil, Plus, Trash2 } from 'lucide-react';
import StatCard from '../components/StatCard';
import Modal from '../components/Modal';
import EmptyState from '../components/EmptyState';
import { useApp } from '../context/AppContext';
import { societyNames } from '../data/societies';
import { getStatus, isPast, shortDate } from '../utils/format';

export default function OrganizerDashboard() {
  const navigate = useNavigate();
  const { events, deleteEvent, toast } = useApp();
  const [society, setSociety] = useState('All');
  const [toDelete, setToDelete] = useState(null);

  const scoped = useMemo(
    () => events.filter((e) => society === 'All' || e.society === society),
    [events, society],
  );
  const sorted = useMemo(
    () =>
      [...scoped].sort((a, b) => {
        const pa = isPast(a);
        const pb = isPast(b);
        if (pa !== pb) return pa ? 1 : -1;
        return pa ? b.date.localeCompare(a.date) : a.date.localeCompare(b.date);
      }),
    [scoped],
  );

  const totalRegs = scoped.reduce((s, e) => s + e.registered, 0);
  const checkIns = scoped.reduce((s, e) => s + e.checkedIn, 0);
  const completed = scoped.filter(isPast);
  const completedRegs = completed.reduce((s, e) => s + e.registered, 0);
  const rate = completedRegs ? Math.round((checkIns / completedRegs) * 100) : 0;
  const upcoming = sorted.filter((e) => !isPast(e));

  const confirmDelete = () => {
    deleteEvent(toDelete.id);
    toast(`"${toDelete.title}" was deleted.`, 'info');
    setToDelete(null);
  };

  return (
    <>
      <div className="page-head page-head--actions">
        <div>
          <h2>{society === 'All' ? 'Society Overview' : `${society} Overview`}</h2>
          <p>Manage events, registrations and student participation.</p>
        </div>
        <div className="page-head__tools">
          <select
            className="select-inline"
            value={society}
            onChange={(e) => setSociety(e.target.value)}
            aria-label="Filter by society"
          >
            <option value="All">All societies</option>
            {societyNames.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
          <Link to="/organizer/create-event" className="btn btn--primary">
            <Plus size={17} /> Create Event
          </Link>
        </div>
      </div>

      <div className="stat-grid stat-grid--4">
        <StatCard value={scoped.length} label="Total Events" hint={`${upcoming.length} upcoming`} />
        <StatCard value={totalRegs.toLocaleString('en-US')} label="Registrations" />
        <StatCard value={checkIns.toLocaleString('en-US')} label="Check-ins" hint="From completed events" />
        <StatCard value={`${rate}%`} label="Attendance" hint="Check-ins ÷ registrations" />
      </div>

      <h3 className="block-title">Registration statistics</h3>
      <div className="card chart-card">
        {upcoming.length > 0 ? (
          upcoming.map((e) => {
            const pct = Math.round((e.registered / e.capacity) * 100);
            return (
              <div key={e.id} className="bar-row">
                <span className="bar-row__label">{e.title}</span>
                <div className="progress progress--lg" aria-hidden="true">
                  <span style={{ width: `${Math.min(100, pct)}%` }} />
                </div>
                <span className="bar-row__value">
                  {e.registered}/{e.capacity} · {pct}%
                </span>
              </div>
            );
          })
        ) : (
          <p className="muted">No upcoming events to chart yet.</p>
        )}
      </div>

      <h3 className="block-title">Event management</h3>
      {sorted.length > 0 ? (
        <div className="card table-card">
          <table className="data-table">
            <thead>
              <tr>
                <th>Event name</th>
                <th>Date</th>
                <th>Registered</th>
                <th>Status</th>
                <th className="th-actions">Actions</th>
              </tr>
            </thead>
            <tbody>
              {sorted.map((e) => {
                const st = getStatus(e);
                return (
                  <tr key={e.id}>
                    <td data-label="Event">
                      <strong>{e.title}</strong>
                      <span className="cell-sub">{e.society}</span>
                    </td>
                    <td data-label="Date">{shortDate(e.date)}</td>
                    <td data-label="Registered"><strong>{e.registered} / {e.capacity}</strong></td>
                    <td data-label="Status"><span className={`badge badge--${st.key}`}>{st.label}</span></td>
                    <td data-label="Actions" className="td-actions">
                      <button className="icon-btn" onClick={() => navigate(`/events/${e.id}`)} aria-label={`View ${e.title}`} title="View">
                        <Eye size={17} />
                      </button>
                      <button className="icon-btn" onClick={() => navigate(`/organizer/edit-event/${e.id}`)} aria-label={`Edit ${e.title}`} title="Edit">
                        <Pencil size={17} />
                      </button>
                      <button className="icon-btn icon-btn--danger" onClick={() => setToDelete(e)} aria-label={`Delete ${e.title}`} title="Delete">
                        <Trash2 size={17} />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      ) : (
        <EmptyState
          icon={CalendarPlus}
          title="No events yet"
          text="Create your first event and it will appear here and on the Explore Events page."
          action={<Link to="/organizer/create-event" className="btn btn--primary">Create Event</Link>}
        />
      )}

      <Modal
        open={Boolean(toDelete)}
        onClose={() => setToDelete(null)}
        title="Delete this event?"
        size="sm"
        footer={
          <>
            <button className="btn btn--ghost" onClick={() => setToDelete(null)}>Cancel</button>
            <button className="btn btn--danger" onClick={confirmDelete}>Delete event</button>
          </>
        }
      >
        {toDelete && (
          <p>
            <strong>{toDelete.title}</strong> and its {toDelete.registered} registrations will be removed. This can&apos;t
            be undone.
          </p>
        )}
      </Modal>
    </>
  );
}
