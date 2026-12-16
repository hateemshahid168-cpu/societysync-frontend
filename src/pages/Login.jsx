import { useState } from 'react';
import { Link, Navigate, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { Eye, EyeOff, Info, Lock, Mail, User } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { isUolEmail, nameFromEmail } from '../utils/auth';

export default function Login() {
  const [params, setParams] = useSearchParams();
  const mode = params.get('mode') === 'signup' ? 'signup' : 'login';
  const { user, login, toast } = useApp();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname;

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [asRole, setAsRole] = useState('student');
  const [showPw, setShowPw] = useState(false);
  const [errors, setErrors] = useState({});

  if (user) return <Navigate to={from || '/dashboard'} replace />;

  const validateEmail = (value) => {
    if (!value.trim()) return 'Enter your university email.';
    if (!isUolEmail(value)) return 'Only university emails ending with @uol.edu.pk can sign in.';
    return '';
  };

  const clear = (key) => setErrors((prev) => ({ ...prev, [key]: undefined }));

  const submit = (e) => {
    e.preventDefault();
    const found = {};
    if (mode === 'signup' && fullName.trim().length < 2) found.fullName = 'Enter your full name.';
    const emailErr = validateEmail(email);
    if (emailErr) found.email = emailErr;
    if (password.length < 8) found.password = 'Password must be at least 8 characters.';
    if (mode === 'signup' && confirm !== password) found.confirm = 'Passwords do not match.';
    setErrors(found);
    if (Object.keys(found).length) {
      window.setTimeout(() => document.querySelector('[aria-invalid="true"]')?.focus(), 0);
      return;
    }

    const name = mode === 'signup' ? fullName.trim() : nameFromEmail(email);
    login({ email: email.trim(), name, role: asRole });
    toast(mode === 'signup' ? `Account created. Welcome, ${name}!` : `Welcome back, ${name}!`);
    navigate(from || (asRole === 'organizer' ? '/organizer' : '/dashboard'), { replace: true });
  };

  const switchMode = (next) => {
    setErrors({});
    setParams(next === 'signup' ? { mode: 'signup' } : {}, { replace: true, state: location.state });
  };

  const aria = (key) => ({
    'aria-invalid': errors[key] ? 'true' : 'false',
    'aria-describedby': errors[key] ? `${key}-error` : undefined,
  });

  return (
    <section className="auth">
      <div className="auth__side">
        <span className="auth__eyebrow">UNIVERSITY OF LAHORE</span>
        <h1>
          Your campus.
          <br />
          <span>Your community.</span>
        </h1>
        <p>Sign in with your university email to discover societies, register for events and keep your tickets in one place.</p>
        <ul>
          <li>Register for events in one click</li>
          <li>Digital tickets for check-in</li>
          <li>Track certificates and participation</li>
        </ul>
      </div>

      <div className="auth__panel">
        <form className="auth__card" onSubmit={submit} noValidate>
          <div className="auth__tabs" role="tablist">
            <button type="button" role="tab" aria-selected={mode === 'login'} className={mode === 'login' ? 'is-active' : ''} onClick={() => switchMode('login')}>
              Log in
            </button>
            <button type="button" role="tab" aria-selected={mode === 'signup'} className={mode === 'signup' ? 'is-active' : ''} onClick={() => switchMode('signup')}>
              Create account
            </button>
          </div>

          <h2>{mode === 'signup' ? 'Create your account' : 'Welcome back'}</h2>
          <p className="auth__sub">Use your university email ending with <strong>@uol.edu.pk</strong>.</p>

          {location.state?.from && (
            <div className="auth__notice">
              <Info size={16} /> Please log in to continue.
            </div>
          )}

          {mode === 'signup' && (
            <div className={`field ${errors.fullName ? 'has-error' : ''}`}>
              <label htmlFor="fullName">Full name</label>
              <div className="input-icon">
                <User size={18} />
                <input
                  id="fullName"
                  {...aria('fullName')}
                  value={fullName}
                  onChange={(e) => {
                    setFullName(e.target.value);
                    clear('fullName');
                  }}
                  placeholder="e.g. Ayesha Khan"
                  autoComplete="name"
                />
              </div>
              {errors.fullName && <p className="field__error" id="fullName-error" role="alert">{errors.fullName}</p>}
            </div>
          )}

          <div className={`field ${errors.email ? 'has-error' : ''}`}>
            <label htmlFor="email">University email</label>
            <div className="input-icon">
              <Mail size={18} />
              <input
                id="email"
                {...aria('email')}
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  clear('email');
                }}
                onBlur={() => email && setErrors((prev) => ({ ...prev, email: validateEmail(email) || undefined }))}
                placeholder="yourname@uol.edu.pk"
                autoComplete="email"
              />
            </div>
            {errors.email && <p className="field__error" id="email-error" role="alert">{errors.email}</p>}
          </div>

          <div className={`field ${errors.password ? 'has-error' : ''}`}>
            <label htmlFor="password">Password</label>
            <div className="input-icon">
              <Lock size={18} />
              <input
                id="password"
                {...aria('password')}
                type={showPw ? 'text' : 'password'}
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  clear('password');
                }}
                placeholder="At least 8 characters"
                autoComplete={mode === 'signup' ? 'new-password' : 'current-password'}
              />
              <button type="button" className="icon-btn" onClick={() => setShowPw((s) => !s)} aria-label={showPw ? 'Hide password' : 'Show password'}>
                {showPw ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
            {errors.password && <p className="field__error" id="password-error" role="alert">{errors.password}</p>}
          </div>

          {mode === 'signup' && (
            <div className={`field ${errors.confirm ? 'has-error' : ''}`}>
              <label htmlFor="confirm">Confirm password</label>
              <div className="input-icon">
                <Lock size={18} />
                <input
                  id="confirm"
                  {...aria('confirm')}
                  type={showPw ? 'text' : 'password'}
                  value={confirm}
                  onChange={(e) => {
                    setConfirm(e.target.value);
                    clear('confirm');
                  }}
                  placeholder="Re-enter your password"
                  autoComplete="new-password"
                />
              </div>
              {errors.confirm && <p className="field__error" id="confirm-error" role="alert">{errors.confirm}</p>}
            </div>
          )}

          <div className="field">
            <label>Continue as (demo)</label>
            <div className="role-switch role-switch--block" role="group" aria-label="Choose role">
              <button type="button" className={asRole === 'student' ? 'is-active' : ''} onClick={() => setAsRole('student')}>Student</button>
              <button type="button" className={asRole === 'organizer' ? 'is-active' : ''} onClick={() => setAsRole('organizer')}>Society organizer</button>
            </div>
          </div>

          <button type="submit" className="btn btn--primary btn--lg btn--block">
            {mode === 'signup' ? 'Create account' : 'Log in'}
          </button>

          <p className="auth__demo">
            Demo mode: there is no server yet, so your password is not stored or checked. Only the{' '}
            <strong>@uol.edu.pk</strong> email rule is enforced.
          </p>

          <p className="auth__switch">
            {mode === 'signup' ? 'Already have an account?' : 'New to SocietySync?'}{' '}
            <button type="button" className="link-btn" onClick={() => switchMode(mode === 'signup' ? 'login' : 'signup')}>
              {mode === 'signup' ? 'Log in' : 'Create an account'}
            </button>
          </p>
          <Link to="/" className="auth__back">← Back to home</Link>
        </form>
      </div>
    </section>
  );
}
