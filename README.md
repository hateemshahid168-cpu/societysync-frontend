# SocietySync – University Society & Event Management (Frontend)

React + Vite frontend for the Web Engineering project. Built from the SocietySync Figma file
(8 frames: Landing, Explore Events, Event Details, Student Dashboard, Digital Ticket, Organizer
Dashboard, Create Event). No backend needed – all data is mock data persisted in `localStorage`.

## Setup

Requires Node.js 18+.

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in /dist
npm run preview    # serve the production build
```

## Login

`/login` has **Log in** and **Create account** tabs. Only university emails whose domain ends with
`uol.edu.pk` are accepted (`x@uol.edu.pk`, `x@student.uol.edu.pk`). Other domains and look-alikes such as
`x@notuol.edu.pk` or `x@uol.edu.pk.evil.com` are rejected. Every app page requires login; logged-out visitors are redirected to `/login`.

This is **frontend-only demo auth**: there is no server, so the password (min. 8 characters) is neither stored nor
verified, and the "Continue as" Student/Organizer choice stands in for real roles. When you add the Express/MongoDB
backend, replace `login` / `logout` in `src/context/AppContext.jsx` with real API calls and enforce the
`uol.edu.pk` rule on the server too (the check in `src/utils/auth.js` can be bypassed in a browser).

## Demo guide

| Route | What it is |
| --- | --- |
| `/` | Landing page |
| `/events`, `/events/:id` | Explore (search + category filters), event details + registration |
| `/dashboard` | Student dashboard |
| `/tickets`, `/tickets/:id` | My tickets, digital ticket (Print / Save as PDF, cancel) |
| `/societies`, `/certificates` | Join societies, view/print certificates |
| `/organizer` | Organizer dashboard (stats, registration chart, edit/delete) |
| `/organizer/create-event`, `/organizer/edit-event/:id` | Event form with validation |

- **Role switcher**: the Student / Organizer toggle in the top bar (organizer routes ask you to switch).
- The demo student starts with 3 tickets (RoboFest, AI Innovation Week, Photography Exhibition).
- **Reset demo data** (bottom of the sidebar) restores the seed data.
- The QR block on the ticket is a decorative demo pattern, **not** a real scannable code.

## Structure

```
src/
  components/   reusable UI (EventCard, Sidebar, Modal, Toast, EventForm, TicketCard, ...)
  context/      AppContext – events, registrations, role, toasts, localStorage persistence
  data/         mock events + societies
  hooks/        useLocalStorage, useOnEscape
  layouts/      PublicLayout (landing), DashboardLayout (sidebar + topbar)
  pages/        one file per route
  styles/       global.css (tokens, buttons, forms) · layout.css · components.css · pages.css
  utils/        date/format helpers, storage, image compression, certificates
```

## Notes for backend integration

- All data access goes through `src/context/AppContext.jsx` (`addEvent`, `updateEvent`, `deleteEvent`,
  `registerForEvent`, `cancelRegistration`). Replace those with API calls to your Express/MongoDB backend.
- Event/registration shapes are defined in `src/data/events.js`.
- Event images use Unsplash URLs; if one fails to load, the card falls back to the tinted Figma-style placeholder.

## Deploy to GitHub + Vercel

`vercel.json` rewrites every path to `index.html`, so React Router routes such as `/events/robofest-2026` work on
refresh and when opened directly.

```bash
git init
git add .
git commit -m "SocietySync frontend"
git branch -M main
git remote add origin https://github.com/<your-username>/societysync-frontend.git
git push -u origin main
```

Then at vercel.com: **Add New → Project → Import** the repo. Vercel detects Vite automatically
(Build: `npm run build`, Output: `dist`). Click **Deploy** and submit the `*.vercel.app` link.
