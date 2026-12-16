import { useRef, useState } from 'react';
import { ImagePlus, Trash2 } from 'lucide-react';
import { CATEGORIES } from '../data/events';
import { societyNames } from '../data/societies';
import { compressImage } from '../utils/image';

const EMPTY = {
  title: '',
  description: '',
  society: 'Robotech Society',
  category: '',
  date: '',
  startTime: '',
  endTime: '',
  venue: '',
  capacity: '',
  fee: '0',
  image: '',
};

function todayString() {
  return new Date().toLocaleDateString('en-CA'); // YYYY-MM-DD in local time
}

function validate(v, { isEdit, minCapacity }) {
  const e = {};
  if (v.title.trim().length < 3) e.title = 'Enter an event title (at least 3 characters).';
  if (v.title.trim().length > 80) e.title = 'Title must be 80 characters or fewer.';
  if (v.description.trim().length < 20) e.description = 'Describe the event in at least 20 characters.';
  if (!v.society) e.society = 'Choose the organizing society.';
  if (!v.category) e.category = 'Choose a category.';
  if (!v.date) e.date = 'Select the event date.';
  else if (!isEdit && v.date < todayString()) e.date = 'The event date cannot be in the past.';
  if (!v.startTime) e.startTime = 'Select a start time.';
  if (!v.endTime) e.endTime = 'Select an end time.';
  else if (v.startTime && v.endTime <= v.startTime) e.endTime = 'End time must be after the start time.';
  if (!v.venue.trim()) e.venue = 'Enter the venue (building / hall).';

  const cap = Number(v.capacity);
  if (v.capacity === '' || !Number.isInteger(cap)) e.capacity = 'Enter the maximum attendees as a whole number.';
  else if (cap < 1 || cap > 10000) e.capacity = 'Capacity must be between 1 and 10,000.';
  else if (cap < minCapacity) e.capacity = `Capacity cannot be lower than the ${minCapacity} students already registered.`;

  const fee = Number(v.fee);
  if (v.fee === '' || Number.isNaN(fee) || fee < 0) e.fee = 'Enter 0 for free events, or a positive amount.';
  return e;
}

function Field({ id, label, error, hint, children, wide = false }) {
  return (
    <div className={`field ${wide ? 'field--wide' : ''} ${error ? 'has-error' : ''}`}>
      <label htmlFor={id}>{label}</label>
      {children}
      {error ? (
        <p className="field__error" id={`${id}-error`} role="alert">
          {error}
        </p>
      ) : (
        hint && <p className="field__hint">{hint}</p>
      )}
    </div>
  );
}

export default function EventForm({ initial, onSubmit, submitLabel = 'Publish Event', isEdit = false, minCapacity = 1, onCancel }) {
  const [values, setValues] = useState(() =>
    initial ? { ...EMPTY, ...initial, capacity: String(initial.capacity), fee: String(initial.fee) } : EMPTY,
  );
  const [errors, setErrors] = useState({});
  const [imageError, setImageError] = useState('');
  const fileRef = useRef(null);

  const set = (key) => (e) => {
    const val = e.target.value;
    setValues((prev) => ({ ...prev, [key]: val }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const aria = (key) => ({
    id: key,
    'aria-invalid': errors[key] ? 'true' : 'false',
    'aria-describedby': errors[key] ? `${key}-error` : undefined,
  });

  const onFile = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImageError('');
    if (!file.type.startsWith('image/')) {
      setImageError('Please choose an image file (JPG, PNG or WebP).');
      return;
    }
    if (file.size > 8 * 1024 * 1024) {
      setImageError('Image is too large – please choose one under 8 MB.');
      return;
    }
    try {
      const dataUrl = await compressImage(file);
      setValues((prev) => ({ ...prev, image: dataUrl }));
    } catch (err) {
      setImageError(err.message);
    }
    e.target.value = '';
  };

  const submit = (e) => {
    e.preventDefault();
    const found = validate(values, { isEdit, minCapacity });
    setErrors(found);
    if (Object.keys(found).length > 0) {
      window.setTimeout(() => document.querySelector('[aria-invalid="true"]')?.focus(), 0);
      return;
    }
    onSubmit({
      ...values,
      title: values.title.trim(),
      description: values.description.trim(),
      venue: values.venue.trim(),
      capacity: Number(values.capacity),
      fee: Number(values.fee),
    });
  };

  return (
    <form className="card event-form" onSubmit={submit} noValidate>
      <div className="form-grid">
        <Field id="title" label="Event title" error={errors.title}>
          <input {...aria('title')} type="text" value={values.title} onChange={set('title')} placeholder="Enter event name" maxLength={80} />
        </Field>

        <Field id="society" label="Organizing society" error={errors.society}>
          <select {...aria('society')} value={values.society} onChange={set('society')}>
            <option value="">Choose society</option>
            {societyNames.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </Field>

        <Field id="category" label="Category" error={errors.category}>
          <select {...aria('category')} value={values.category} onChange={set('category')}>
            <option value="">Workshop, competition or seminar…</option>
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </Field>

        <Field id="date" label="Event date" error={errors.date}>
          <input {...aria('date')} type="date" value={values.date} onChange={set('date')} min={isEdit ? undefined : todayString()} />
        </Field>

        <Field id="startTime" label="Start time" error={errors.startTime}>
          <input {...aria('startTime')} type="time" value={values.startTime} onChange={set('startTime')} />
        </Field>

        <Field id="endTime" label="End time" error={errors.endTime}>
          <input {...aria('endTime')} type="time" value={values.endTime} onChange={set('endTime')} />
        </Field>

        <Field id="venue" label="Venue" error={errors.venue}>
          <input {...aria('venue')} type="text" value={values.venue} onChange={set('venue')} placeholder="Enter building / hall" />
        </Field>

        <Field id="capacity" label="Maximum attendees" error={errors.capacity}>
          <input {...aria('capacity')} type="number" min="1" value={values.capacity} onChange={set('capacity')} placeholder="Maximum registrations" />
        </Field>

        <Field id="fee" label="Registration fee (PKR)" error={errors.fee} hint="Enter 0 for a free event.">
          <input {...aria('fee')} type="number" min="0" step="50" value={values.fee} onChange={set('fee')} />
        </Field>

        <Field id="banner" label="Event banner" error={imageError} hint="Optional · JPG, PNG or WebP">
          {values.image ? (
            <div className="banner-preview">
              <img src={values.image} alt="Banner preview" />
              <button type="button" className="btn btn--danger-soft btn--sm" onClick={() => setValues((p) => ({ ...p, image: '' }))}>
                <Trash2 size={15} /> Remove
              </button>
            </div>
          ) : (
            <button type="button" className="upload-box" onClick={() => fileRef.current?.click()}>
              <ImagePlus size={22} />
              <span>Click to upload a banner</span>
            </button>
          )}
          <input ref={fileRef} id="banner" type="file" accept="image/*" onChange={onFile} hidden />
        </Field>

        <Field id="description" label="Event description" error={errors.description} wide>
          <textarea
            {...aria('description')}
            rows={5}
            value={values.description}
            onChange={set('description')}
            placeholder="Describe your event and registration instructions..."
          />
        </Field>
      </div>

      <div className="form-actions">
        {onCancel && (
          <button type="button" className="btn btn--ghost" onClick={onCancel}>
            Cancel
          </button>
        )}
        <button type="submit" className="btn btn--primary btn--lg">
          {submitLabel}
        </button>
      </div>
    </form>
  );
}
