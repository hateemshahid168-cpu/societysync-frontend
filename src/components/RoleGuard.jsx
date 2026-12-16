import { ShieldCheck } from 'lucide-react';
import EmptyState from './EmptyState';
import { useApp } from '../context/AppContext';

export default function RoleGuard({ role: required, children }) {
  const { role, setRole } = useApp();
  if (role === required) return children;

  return (
    <EmptyState
      icon={ShieldCheck}
      title="Organizer view required"
      text="This area is for society organizers. Use the demo role switcher to continue."
      action={
        <button className="btn btn--primary" onClick={() => setRole(required)}>
          Switch to Organizer view
        </button>
      }
    />
  );
}
