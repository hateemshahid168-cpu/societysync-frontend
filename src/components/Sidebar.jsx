import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Compass, Ticket, Users, Award, Briefcase, RotateCcw } from 'lucide-react';
import Logo from './Logo';
import { useApp } from '../context/AppContext';

const ITEMS = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/events', label: 'Explore Events', icon: Compass },
  { to: '/tickets', label: 'My Tickets', icon: Ticket },
  { to: '/societies', label: 'Societies', icon: Users },
  { to: '/certificates', label: 'Certificates', icon: Award },
  { to: '/organizer', label: 'Organizer', icon: Briefcase },
];

export default function Sidebar({ open, onClose }) {
  const { resetDemo, toast } = useApp();

  const reset = () => {
    resetDemo();
    onClose();
    toast('Demo data has been reset.', 'info');
  };

  return (
    <>
      <aside className={`sidebar ${open ? 'is-open' : ''}`}>
        <div className="sidebar__brand">
          <Logo onDark tagline onClick={onClose} />
        </div>

        <nav className="sidebar__nav" aria-label="Dashboard">
          {ITEMS.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              onClick={onClose}
              className={({ isActive }) => `sidebar__link ${isActive ? 'is-active' : ''}`}
            >
              <Icon size={18} />
              {label}
            </NavLink>
          ))}
        </nav>

        <button className="sidebar__reset" onClick={reset}>
          <RotateCcw size={15} /> Reset demo data
        </button>
      </aside>
      {open && <div className="sidebar-backdrop" onClick={onClose} aria-hidden="true" />}
    </>
  );
}
