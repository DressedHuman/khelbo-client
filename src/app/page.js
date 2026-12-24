'use client';

import Link from 'next/link';
import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api';
import TurfCard from '@/components/TurfCard';
import { Loading, ErrorMessage, Empty } from '@/components/States';

export default function HomePage() {
  const { data, isPending, error } = useQuery({
    queryKey: ['turfs', 'latest'],
    queryFn: () => api('/turfs'),
  });

  return (
    <>
      <section className="relative overflow-hidden bg-pitch text-white">
        {/* Pitch lines */}
        <div className="absolute inset-y-0 right-0 hidden w-2/5 border-l-2 border-white/20 md:block">
          <div className="absolute top-1/2 left-0 size-72 -translate-1/2 rounded-full border-2 border-white/20" />
          <div className="absolute top-1/2 right-0 h-64 w-36 -translate-y-1/2 border-2 border-r-0 border-white/20" />
        </div>

        <div className="relative mx-auto max-w-6xl px-4 py-20 md:py-28">
          <h1 className="max-w-lg text-5xl leading-none md:text-7xl">Your team is ready. Get the turf.</h1>
          <p className="mt-5 max-w-sm text-lg text-white/80">
            See which hours are free, pay online and play.
          </p>
          <form action="/turfs" className="mt-8 flex max-w-md gap-2">
            <input
              name="search"
              aria-label="Area or turf name"
              placeholder="Area or turf name"
              className="input text-ink"
            />
            <button className="btn-accent">Search</button>
          </form>
        </div>
      </section>

      <section className="page">
        <div className="mb-6 flex items-baseline justify-between">
          <h2 className="text-4xl">New turfs</h2>
          <Link href="/turfs" className="font-medium text-grass underline">
            See all turfs
          </Link>
        </div>
        {isPending && <Loading />}
        {error && <ErrorMessage error={error} />}
        {data?.total === 0 && <Empty>No turfs yet.</Empty>}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {data?.turfs.slice(0, 3).map((turf) => (
            <TurfCard key={turf._id} turf={turf} />
          ))}
        </div>
      </section>
    </>
  );
}
