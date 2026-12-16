import { Link, useNavigate, useParams } from 'react-router-dom';
import { CalendarX } from 'lucide-react';
import EventForm from '../components/EventForm';
import EmptyState from '../components/EmptyState';
import { useApp } from '../context/AppContext';

export default function CreateEvent() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();
  const { events, addEvent, updateEvent, toast } = useApp();
  const existing = isEdit ? events.find((e) => e.id === id) : null;

  if (isEdit && !existing) {
    return (
      <EmptyState
        icon={CalendarX}
        title="Event not found"
        text="It may have been deleted."
        action={<Link to="/organizer" className="btn btn--primary">Back to dashboard</Link>}
      />
    );
  }

  const handleSubmit = (values) => {
    if (isEdit) {
      updateEvent(id, values);
      toast(`"${values.title}" was updated.`);
    } else {
      addEvent(values);
      toast(`"${values.title}" is now published!`);
    }
    navigate('/organizer');
  };

  return (
    <>
      <div className="page-head">
        <div>
          <h2>{isEdit ? 'Edit event' : 'Create a New Event'}</h2>
          <p>
            {isEdit
              ? 'Update the details below and save your changes.'
              : 'Add event details and publish to your campus community.'}
          </p>
        </div>
      </div>

      <EventForm
        initial={existing}
        isEdit={isEdit}
        minCapacity={existing ? existing.registered : 1}
        submitLabel={isEdit ? 'Save changes' : 'Publish Event'}
        onSubmit={handleSubmit}
        onCancel={() => navigate('/organizer')}
      />
    </>
  );
}
