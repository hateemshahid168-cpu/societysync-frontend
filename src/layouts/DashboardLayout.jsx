import { useEffect, useState } from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { LogOut, Menu } from 'lucide-react';
import Sidebar from '../components/Sidebar';
import { useApp } from '../context/AppContext';

function titleFor(path) {
  if (path.startsWith('/events/')) return 'Event Details';
  if (path === '/events') return 'Explore Events';
  if (path === '/dashboard') return 'Student Dashboard';
  if (path.startsWith('/tickets/')) return 'My Digital Ticket';
  if (path === '/tickets') return 'My Tickets';
  if (path === '/societies') return 'Societies';
  if (path === '/certificates') return 'Certificates';
  if (path === '/organizer/create-event') return 'Create Event';
  if (path.startsWith('/organizer/edit-event')) return 'Edit Event';
  if (path.startsWith('/organizer')) return 'Organizer Dashboard';
  return 'SocietySync';
}

export default function DashboardLayout() {
  const [drawer, setDrawer] = useState(false);
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { role, setRole, toast, user, logout } = useApp();

  useEffect(() => {
    setDrawer(false);
    window.scrollTo(0, 0);
  }, [pathname]);

  const switchRole = (next) => {
    if (next === role) return;
    setRole(next);
    toast(`Switched to ${next === 'student' ? 'Student' : 'Organizer'} view.`, 'info');
    navigate(next === 'student' ? '/dashboard' : '/organizer');
  };

  const signOut = () => {
    logout();
    toast('You have been logged out.', 'info');
    navigate('/');
  };

  return (
    <div className="app-shell">
      <Sidebar open={drawer} onClose={() => setDrawer(false)} />

      <div className="app-main">
        <header className="topbar">
          <button className="icon-btn topbar__menu" onClick={() => setDrawer(true)} aria-label="Open navigation">
            <Menu size={22} />
          </button>
          <h1 className="topbar__title">{titleFor(pathname)}</h1>

          <div className="role-switch" role="group" aria-label="Demo role switcher">
            <button className={role === 'student' ? 'is-active' : ''} onClick={() => switchRole('student')}>
              Student
            </button>
            <button className={role === 'organizer' ? 'is-active' : ''} onClick={() => switchRole('organizer')}>
              Organizer
            </button>
          </div>

          {user && (
            <div className="user-chip" title={user.email}>
              <span className="user-chip__avatar">{user.name.charAt(0).toUpperCase()}</span>
              <span className="user-chip__email">{user.email}</span>
              <button className="icon-btn" onClick={signOut} aria-label="Log out" title="Log out">
                <LogOut size={18} />
              </button>
            </div>
          )}
        </header>

        <main className="content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
