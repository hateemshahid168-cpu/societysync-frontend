import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, MapPin, Users, Target, Heart, Zap } from 'lucide-react';
import EventCard from '../components/EventCard';
import { useApp } from '../context/AppContext';
import { formatDate, formatFee, isPast, seatsLeft } from '../utils/format';

const FEATURES = [
  { n: '01', title: 'Find societies', text: 'Browse every society on campus and join the communities you care about.', tone: 'blue' },
  { n: '02', title: 'Register for events', text: 'Reserve your seat in a few clicks – no forms on paper, no queues.', tone: 'purple' },
  { n: '03', title: 'Scan your QR ticket', text: 'Get a digital event pass and show it at check-in.', tone: 'blue' },
  { n: '04', title: 'Earn certificates', text: 'Keep a record of everything you attend and achieve.', tone: 'purple' },
];

export default function Landing() {
  const { events } = useApp();
  const upcoming = events.filter((e) => !isPast(e)).sort((a, b) => a.date.localeCompare(b.date));
  const featured = upcoming.find((e) => e.id === 'robofest-2026') || upcoming[0];
  const preview = upcoming.filter((e) => e.id !== featured?.id).slice(0, 3);

  return (
    <>
      <section className="section container">
        <div className="hero">
          <div className="hero__copy">
            <span className="hero__eyebrow">THE CAMPUS EXPERIENCE, REIMAGINED</span>
            <h1>
              Your campus.
              <br />
              <span>Your community.</span>
            </h1>
            <p>Discover societies, join events, and build your campus story.</p>
            <div className="hero__cta">
              <Link to="/events" className="btn btn--primary btn--lg">
                Explore events <ArrowRight size={18} />
              </Link>
              <Link to="/societies" className="btn btn--outline-light btn--lg">
                Browse societies
              </Link>
            </div>
          </div>

          {featured && (
            <aside className="hero__card">
              <span className="hero__card-label">FEATURED EVENT</span>
              <h2>{featured.title}</h2>
              <p className="hero__card-sub">{featured.highlights}</p>
              <ul>
                <li><Calendar size={16} /> {formatDate(featured.date)}</li>
                <li><MapPin size={16} /> {featured.venue}</li>
                <li><Users size={16} /> {seatsLeft(featured)} seats left · {formatFee(featured.fee)}</li>
              </ul>
              <Link to={`/events/${featured.id}`} className="btn btn--light">
                View event
              </Link>
            </aside>
          )}
        </div>
      </section>

      <section className="section container" id="features">
        <h2 className="section__title">Everything you need to connect</h2>
        <p className="section__sub">A single place for your university life.</p>
        <div className="feature-grid">
          {FEATURES.map((f) => (
            <div key={f.n} className={`feature feature--${f.tone}`}>
              <span className="feature__num">{f.n}</span>
              <h3>{f.title}</h3>
              <p>{f.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section container" id="discover">
        <div className="section__head">
          <div>
            <h2 className="section__title">Happening soon on campus</h2>
            <p className="section__sub">A preview of what students are signing up for.</p>
          </div>
          <Link to="/events" className="btn btn--ghost">
            See all events <ArrowRight size={16} />
          </Link>
        </div>
        <div className="card-grid">
          {preview.map((e) => (
            <EventCard key={e.id} event={e} />
          ))}
        </div>
      </section>

      <section className="section container about" id="about">
        <div>
          <h2 className="section__title">About SocietySync</h2>
          <p className="about__text">
            SocietySync is a university society and event management platform. Students discover societies, register for
            events and keep their digital tickets in one place, while organizers publish events, track registrations and
            see attendance at a glance.
          </p>
        </div>
        <div className="about__points">
          <div><Target size={22} /><strong>For students</strong><span>Discover, register and track participation.</span></div>
          <div><Zap size={22} /><strong>For organizers</strong><span>Create events and monitor registrations.</span></div>
          <div><Heart size={22} /><strong>For the community</strong><span>Stronger societies and a livelier campus.</span></div>
        </div>
      </section>
    </>
  );
}
