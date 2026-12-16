import { Link } from 'react-router-dom';

export default function Logo({ onDark = false, tagline = false, onClick }) {
  return (
    <Link to="/" className={`logo ${onDark ? 'logo--dark' : ''}`} onClick={onClick} aria-label="SocietySync home">
      <span className="logo__name">SocietySync</span>
      {tagline && <span className="logo__tagline">YOUR CAMPUS COMMUNITY</span>}
    </Link>
  );
}
