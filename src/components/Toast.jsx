import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';
import { useApp } from '../context/AppContext';

const ICONS = { success: CheckCircle2, error: AlertCircle, info: Info };

export default function ToastContainer() {
  const { toasts, dismissToast } = useApp();

  return (
    <div className="toast-stack" aria-live="polite" aria-atomic="false">
      {toasts.map((t) => {
        const Icon = ICONS[t.type] || Info;
        return (
          <div key={t.id} className={`toast toast--${t.type}`} role="status">
            <Icon size={20} className="toast__icon" />
            <span className="toast__msg">{t.message}</span>
            <button className="toast__close" onClick={() => dismissToast(t.id)} aria-label="Dismiss notification">
              <X size={16} />
            </button>
          </div>
        );
      })}
    </div>
  );
}
