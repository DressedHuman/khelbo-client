'use client';

import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import { useAction } from '@/lib/useAction';
import { formatHour } from '@/lib/format';

const hours = Array.from({ length: 25 }, (_, hour) => hour);

function Field({ label, children }) {
  return (
    <label className="block">
      <span className="label">{label}</span>
      {children}
    </label>
  );
}

function HourSelect({ options, ...props }) {
  return (
    <select {...props} className="input">
      {options.map((hour) => (
        <option key={hour} value={hour}>
          {hour === 24 ? 'Midnight' : formatHour(hour)}
        </option>
      ))}
    </select>
  );
}

export default function TurfForm({ turf }) {
  const router = useRouter();
  const save = useAction(() => router.push('/dashboard/turfs'));

  const handleSubmit = (e) => {
    e.preventDefault();
    const form = Object.fromEntries(new FormData(e.target));
    const body = {
      ...form,
      pricePerHour: Number(form.pricePerHour),
      openHour: Number(form.openHour),
      closeHour: Number(form.closeHour),
    };
    if (body.closeHour <= body.openHour) {
      return toast.error('Closing time must be after opening time');
    }
    save.mutate({
      path: turf ? `/turfs/${turf._id}` : '/turfs',
      method: turf ? 'PUT' : 'POST',
      body,
      message: 'Turf saved',
    });
  };

  return (
    <form onSubmit={handleSubmit} className="card grid gap-4 p-5 sm:grid-cols-2">
      <Field label="Name">
        <input name="name" defaultValue={turf?.name} required minLength={3} maxLength={80} className="input" />
      </Field>
      <Field label="Sport">
        <select name="sport" defaultValue={turf?.sport} className="input">
          <option>Football</option>
          <option>Cricket</option>
          <option>Badminton</option>
        </select>
      </Field>
      <Field label="Location">
        <input name="location" defaultValue={turf?.location} required minLength={3} maxLength={100} className="input" />
      </Field>
      <Field label="Price per hour (৳)">
        <input
          name="pricePerHour"
          type="number"
          min={100}
          max={100000}
          defaultValue={turf?.pricePerHour}
          required
          className="input"
        />
      </Field>
      <Field label="Opens at">
        <HourSelect name="openHour" options={hours.slice(0, 24)} defaultValue={turf?.openHour ?? 6} />
      </Field>
      <Field label="Closes at">
        <HourSelect name="closeHour" options={hours.slice(1)} defaultValue={turf?.closeHour ?? 23} />
      </Field>
      <div className="sm:col-span-2">
        <Field label="Photo link (https)">
          <input name="image" type="url" pattern="https://.*" defaultValue={turf?.image} required className="input" />
        </Field>
      </div>
      <div className="sm:col-span-2">
        <Field label="Description">
          <textarea
            name="description"
            rows={4}
            defaultValue={turf?.description}
            required
            minLength={10}
            maxLength={1000}
            className="input"
          />
        </Field>
      </div>
      <button disabled={save.isPending} className="btn sm:justify-self-start">
        Save turf
      </button>
    </form>
  );
}
