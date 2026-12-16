import { createContext, useCallback, useContext, useMemo, useRef, useState } from 'react';
import { seedEvents, seedRegistrations } from '../data/events';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { clearAppStorage } from '../utils/storage';
import { isPast, makeTicketId } from '../utils/format';

const AppContext = createContext(null);

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside <AppProvider>');
  return ctx;
}

export function AppProvider({ children }) {
  const [events, setEvents] = useLocalStorage('ss_events_v1', seedEvents);
  const [registrations, setRegistrations] = useLocalStorage('ss_registrations_v1', seedRegistrations);
  const [role, setRole] = useLocalStorage('ss_role_v1', 'student');
  const [profile, setProfile] = useLocalStorage('ss_profile_v1', { name: 'Student' });
  const [joined, setJoined] = useLocalStorage('ss_joined_v1', ['Robotech Society']);
  const [user, setUser] = useLocalStorage('ss_user_v1', null);
  const [toasts, setToasts] = useState([]);
  const toastId = useRef(0);

  /* ---------- toasts ---------- */
  const dismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const toast = useCallback(
    (message, type = 'success') => {
      toastId.current += 1;
      const id = toastId.current;
      setToasts((prev) => [...prev, { id, message, type }]);
      window.setTimeout(() => dismissToast(id), 4000);
    },
    [dismissToast],
  );

  /* ---------- events (organizer) ---------- */
  const addEvent = (data) => {
    const event = {
      ...data,
      id: `evt-${Date.now()}`,
      tag: data.tag || data.category,
      tagline: data.tagline || `Hosted by ${data.society}`,
      highlights: data.highlights || data.category,
      registered: 0,
      checkedIn: 0,
    };
    setEvents((prev) => [event, ...prev]);
    return event;
  };

  const updateEvent = (id, data) => {
    setEvents((prev) => prev.map((e) => (e.id === id ? { ...e, ...data } : e)));
  };

  const deleteEvent = (id) => {
    setEvents((prev) => prev.filter((e) => e.id !== id));
    setRegistrations((prev) => prev.filter((r) => r.eventId !== id));
  };

  /* ---------- registrations (student) ---------- */
  const registerForEvent = (eventId, { name, roll }) => {
    const ev = events.find((e) => e.id === eventId);
    if (!ev) return { ok: false, error: 'This event no longer exists.' };
    if (isPast(ev)) return { ok: false, error: 'Registration is closed – this event has finished.' };
    if (registrations.some((r) => r.eventId === eventId)) {
      return { ok: false, error: 'You are already registered for this event.' };
    }
    if (ev.registered >= ev.capacity) return { ok: false, error: 'Sorry, this event is full.' };

    const ticket = {
      id: makeTicketId(registrations.map((r) => r.id)),
      eventId,
      studentName: name,
      roll: roll || '',
      status: 'Confirmed',
      registeredAt: new Date().toISOString(),
    };
    setRegistrations((prev) => [ticket, ...prev]);
    setEvents((prev) => prev.map((e) => (e.id === eventId ? { ...e, registered: e.registered + 1 } : e)));
    setProfile((p) => ({ ...p, name }));
    return { ok: true, ticket };
  };

  const cancelRegistration = (ticketId) => {
    const reg = registrations.find((r) => r.id === ticketId);
    if (!reg) return;
    setRegistrations((prev) => prev.filter((r) => r.id !== ticketId));
    setEvents((prev) =>
      prev.map((e) => (e.id === reg.eventId ? { ...e, registered: Math.max(0, e.registered - 1) } : e)),
    );
  };

  /* ---------- societies ---------- */
  const toggleSociety = (name) => {
    const isMember = joined.includes(name);
    setJoined((prev) => (isMember ? prev.filter((n) => n !== name) : [...prev, name]));
    return !isMember;
  };

  /* ---------- auth (demo, frontend only) ---------- */
  const login = ({ email, name, role: nextRole }) => {
    setUser({ email: email.toLowerCase(), name });
    setProfile((p) => ({ ...p, name }));
    setRole(nextRole);
  };

  const logout = () => {
    setUser(null);
    setRole('student');
  };

  const resetDemo = () => {
    clearAppStorage();
    setEvents(seedEvents);
    setRegistrations(seedRegistrations);
    setRole('student');
    setProfile({ name: user ? user.name : 'Student' });
    setJoined(['Robotech Society']);
    if (user) setUser({ ...user }); // keep the signed-in session
  };

  const value = useMemo(
    () => ({
      events,
      registrations,
      role,
      setRole,
      profile,
      setProfile,
      joined,
      user,
      login,
      logout,
      toasts,
      toast,
      dismissToast,
      addEvent,
      updateEvent,
      deleteEvent,
      registerForEvent,
      cancelRegistration,
      toggleSociety,
      resetDemo,
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [events, registrations, role, profile, joined, user, toasts],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}
