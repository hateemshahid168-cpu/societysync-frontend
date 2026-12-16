import { useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import PublicLayout from './layouts/PublicLayout';
import DashboardLayout from './layouts/DashboardLayout';
import RoleGuard from './components/RoleGuard';
import RequireAuth from './components/RequireAuth';
import ToastContainer from './components/Toast';

import Landing from './pages/Landing';
import Login from './pages/Login';
import Events from './pages/Events';
import EventDetails from './pages/EventDetails';
import StudentDashboard from './pages/StudentDashboard';
import MyTickets from './pages/MyTickets';
import Ticket from './pages/Ticket';
import Societies from './pages/Societies';
import Certificates from './pages/Certificates';
import OrganizerDashboard from './pages/OrganizerDashboard';
import CreateEvent from './pages/CreateEvent';
import NotFound from './pages/NotFound';

/** Scrolls to #anchors (e.g. /#about) after navigation. */
function HashScroll() {
  const { hash, pathname } = useLocation();
  useEffect(() => {
    if (hash) {
      window.setTimeout(() => document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' }), 50);
    }
  }, [hash, pathname]);
  return null;
}

export default function App() {
  return (
    <>
      <HashScroll />
      <Routes>
        <Route element={<PublicLayout />}>
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login />} />
        </Route>

        <Route
          element={
            <RequireAuth>
              <DashboardLayout />
            </RequireAuth>
          }
        >
          <Route path="/events" element={<Events />} />
          <Route path="/events/:id" element={<EventDetails />} />
          <Route path="/dashboard" element={<StudentDashboard />} />
          <Route path="/tickets" element={<MyTickets />} />
          <Route path="/tickets/:id" element={<Ticket />} />
          <Route path="/societies" element={<Societies />} />
          <Route path="/certificates" element={<Certificates />} />
          <Route
            path="/organizer"
            element={
              <RoleGuard role="organizer">
                <OrganizerDashboard />
              </RoleGuard>
            }
          />
          <Route
            path="/organizer/create-event"
            element={
              <RoleGuard role="organizer">
                <CreateEvent />
              </RoleGuard>
            }
          />
          <Route
            path="/organizer/edit-event/:id"
            element={
              <RoleGuard role="organizer">
                <CreateEvent />
              </RoleGuard>
            }
          />
        </Route>

        <Route element={<PublicLayout />}>
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
      <ToastContainer />
    </>
  );
}
