'use client';

import { use } from 'react';
import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api';
import TurfForm from '@/components/TurfForm';
import { Loading, ErrorMessage } from '@/components/States';

export default function EditTurfPage({ params }) {
  const { id } = use(params);
  const {
    data: turf,
    isPending,
    error,
  } = useQuery({ queryKey: ['turf', id], queryFn: () => api(`/turfs/${id}`) });

  if (isPending) return <Loading />;
  if (error) return <ErrorMessage error={error} />;

  return (
    <>
      <h1 className="mb-6 text-4xl">Edit turf</h1>
      <TurfForm turf={turf} />
    </>
  );
}
