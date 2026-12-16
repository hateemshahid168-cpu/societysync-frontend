import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import Logo from './Logo';
import { useApp } from '../context/AppContext';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { user, logout, toast } = useApp();
  const close = () => setOpen(false);

  const signOut = () => {
    logout();
    close();
    toast('You have been logged out.', 'info');
  };

  return (
    <header className="navbar">
      <div className="navbar__inner">
        <Logo />

        <nav className={`navbar__links ${open ? 'is-open' : ''}`} aria-label="Main">
          <NavLink to="/events" onClick={close}>Events</NavLink>
          <NavLink to="/societies" onClick={close}>Societies</NavLink>
          <a href="/#about" onClick={close}>About</a>

          <div className="navbar__actions">
            {user ? (
              <>
                <button className="btn btn--ghost" onClick={signOut}>Log out</button>
                <Link to="/dashboard" className="btn btn--primary" onClick={close}>Dashboard</Link>
              </>
            ) : (
              <>
                <Link to="/login" className="btn btn--ghost" onClick={close}>Login</Link>
                <Link to="/login?mode=signup" className="btn btn--primary" onClick={close}>Get Started</Link>
              </>
            )}
          </div>
        </nav>

        <button className="icon-btn navbar__toggle" onClick={() => setOpen((o) => !o)} aria-label="Toggle menu">
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
    </header>
  );
}
