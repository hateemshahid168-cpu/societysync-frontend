import { Link } from 'react-router-dom';
import Logo from './Logo';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__brand">
          <Logo onDark />
          <p>Discover societies, join events and build your campus story.</p>
        </div>

        <div>
          <h4>Students</h4>
          <Link to="/events">Explore events</Link>
          <Link to="/societies">Societies</Link>
          <Link to="/tickets">My tickets</Link>
          <Link to="/dashboard">Student dashboard</Link>
        </div>

        <div>
          <h4>Organizers</h4>
          <Link to="/organizer">Organizer dashboard</Link>
          <Link to="/organizer/create-event">Create an event</Link>
          <Link to="/certificates">Certificates</Link>
        </div>

        <div>
          <h4>SocietySync</h4>
          <a href="/#about">About</a>
          <Link to="/events">Browse all events</Link>
        </div>
      </div>
      <div className="footer__bottom">© {new Date().getFullYear()} SocietySync · University Web Engineering project</div>
    </footer>
  );
}
