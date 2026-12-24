'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { useAuth } from '@/lib/useAuth';
import { useAction } from '@/lib/useAction';
import { currentHour, formatHour, formatMoney, today } from '@/lib/format';
import { Loading, ErrorMessage } from './States';

export default function BookingPanel({ turf }) {
  const [date, setDate] = useState(today());
  const [hour, setHour] = useState(null);
  const { user } = useAuth();
  const router = useRouter();

  const {
    data: bookedHours,
    isPending,
    error,
  } = useQuery({
    queryKey: ['booked-hours', turf._id, date],
    queryFn: () => api(`/turfs/${turf._id}/booked-hours?date=${date}`),
    enabled: date !== '',
  });

  const book = useAction((booking) => window.location.assign(booking.checkoutUrl));

  const hours = [];
  for (let h = turf.openHour; h < turf.closeHour; h++) hours.push(h);

  const isTaken = (h) => bookedHours.includes(h) || (date === today() && h <= currentHour());

  const handleBook = () => {
    if (!user) return router.push(`/login?redirect=/turfs/${turf._id}`);
    book.mutate({ path: '/bookings', method: 'POST', body: { turfId: turf._id, date, hour } });
    setHour(null);
  };

  return (
    <aside className="card p-5">
      <p className="font-display text-3xl font-semibold">{formatMoney(turf.pricePerHour)} per hour</p>

      <label className="label mt-4" htmlFor="date">
        Match date
      </label>
      <input
        id="date"
        type="date"
        min={today()}
        value={date}
        onChange={(e) => {
          setDate(e.target.value);
          setHour(null);
        }}
        className="input"
      />

      <p className="label mt-4">Start time</p>
      {date && isPending && <Loading />}
      {error && <ErrorMessage error={error} />}
      {bookedHours && (
        <div className="grid grid-cols-4 gap-2">
          {hours.map((h) => (
            <button
              key={h}
              disabled={isTaken(h)}
              aria-pressed={hour === h}
              onClick={() => setHour(h)}
              className={`rounded-md border py-2 text-sm font-medium disabled:line-through ${
                hour === h ? 'border-pitch bg-pitch text-white' : 'border-line hover:border-grass'
              }`}
            >
              {formatHour(h)}
            </button>
          ))}
        </div>
      )}

      {user && user.role !== 'player' ? (
        <p className="mt-5 text-muted">Log in as a player to book this turf.</p>
      ) : (
        <button
          onClick={handleBook}
          disabled={hour === null || book.isPending}
          className="btn-accent mt-5 w-full"
        >
          {hour === null ? 'Pick a start time' : `Book ${formatHour(hour)} and pay`}
        </button>
      )}
    </aside>
  );
}
