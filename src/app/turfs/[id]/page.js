'use client';

import { use } from 'react';
import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api';
import BookingPanel from '@/components/BookingPanel';
import Reviews from '@/components/Reviews';
import { Loading, ErrorMessage } from '@/components/States';

export default function TurfPage({ params }) {
  const { id } = use(params);
  const {
    data: turf,
    isPending,
    error,
  } = useQuery({ queryKey: ['turf', id], queryFn: () => api(`/turfs/${id}`) });

  if (isPending) return <Loading />;
  if (error) return <div className="page"><ErrorMessage error={error} /></div>;

  return (
    <div className="page grid items-start gap-8 lg:grid-cols-[1fr_24rem]">
      <div>
        <img src={turf.image} alt="" className="aspect-video w-full rounded-lg bg-line object-cover" />
        <h1 className="mt-6 text-5xl">{turf.name}</h1>
        <p className="mt-1 text-muted">
          {turf.sport} in {turf.location}. Run by {turf.owner?.name}.
        </p>
        <p className="mt-4 max-w-prose whitespace-pre-line">{turf.description}</p>
      </div>
      <BookingPanel turf={turf} />
      <Reviews turfId={id} />
    </div>
  );
}
