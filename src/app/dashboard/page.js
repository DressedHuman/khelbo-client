'use client';

import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { useAuth } from '@/lib/useAuth';
import { Loading, ErrorMessage } from '@/components/States';

export default function OverviewPage() {
  const { user } = useAuth();
  const { data, isPending, error } = useQuery({
    queryKey: ['stats'],
    queryFn: () => api('/stats'),
  });

  if (isPending) return <Loading />;
  if (error) return <ErrorMessage error={error} />;

  const highest = Math.max(1, ...data.byStatus.map((item) => item.count));

  return (
    <>
      <h1 className="mb-6 text-4xl">Hello, {user.name}</h1>
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {data.cards.map((card) => (
          <div key={card.label} className="card p-4">
            <p className="text-muted">{card.label}</p>
            <p className="font-display text-4xl font-semibold">{card.value.toLocaleString('en-US')}</p>
          </div>
        ))}
      </div>

      <section className="card mt-6 p-5">
        <h2 className="mb-4 text-2xl">Bookings by status</h2>
        {data.byStatus.map(({ status, count }) => (
          <div key={status} className="mb-3 grid grid-cols-[6rem_1fr_2rem] items-center gap-3">
            <span className="capitalize">{status}</span>
            <div className="h-4 rounded-sm bg-chalk">
              <div
                className="h-full rounded-sm bg-grass"
                style={{ width: `${(count / highest) * 100}%` }}
              />
            </div>
            <span className="text-right font-medium">{count}</span>
          </div>
        ))}
      </section>
    </>
  );
}
