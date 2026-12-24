'use client';

import { use, useState } from 'react';
import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api';
import TurfCard from '@/components/TurfCard';
import { Loading, ErrorMessage, Empty } from '@/components/States';

export default function TurfsPage({ searchParams }) {
  const [filters, setFilters] = useState({
    search: use(searchParams).search || '',
    sport: '',
    sort: 'newest',
    page: 1,
  });

  const { data, isPending, error } = useQuery({
    queryKey: ['turfs', filters],
    queryFn: () => api(`/turfs?${new URLSearchParams(filters)}`),
    placeholderData: keepPreviousData,
  });

  // Any new filter starts again from page 1.
  const changeFilter = (e) => setFilters({ ...filters, page: 1, [e.target.name]: e.target.value });

  return (
    <div className="page">
      <h1 className="text-5xl">Find a turf</h1>

      <div className="my-6 grid gap-3 sm:grid-cols-[1fr_auto_auto]">
        <input
          type="search"
          name="search"
          aria-label="Search by name or area"
          placeholder="Search by name or area"
          value={filters.search}
          onChange={changeFilter}
          className="input"
        />
        <select name="sport" aria-label="Sport" value={filters.sport} onChange={changeFilter} className="input">
          <option value="">All sports</option>
          <option>Football</option>
          <option>Cricket</option>
          <option>Badminton</option>
        </select>
        <select name="sort" aria-label="Sort" value={filters.sort} onChange={changeFilter} className="input">
          <option value="newest">Newest first</option>
          <option value="priceLow">Lowest price</option>
          <option value="priceHigh">Highest price</option>
        </select>
      </div>

      {isPending && <Loading />}
      {error && <ErrorMessage error={error} />}
      {data?.total === 0 && <Empty>No turf matches your search. Try another area or sport.</Empty>}

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {data?.turfs.map((turf) => (
          <TurfCard key={turf._id} turf={turf} />
        ))}
      </div>

      {data?.totalPages > 1 && (
        <div className="mt-8 flex items-center justify-center gap-4">
          <button
            className="btn-small"
            disabled={filters.page === 1}
            onClick={() => setFilters({ ...filters, page: filters.page - 1 })}
          >
            Previous
          </button>
          <span>
            Page {filters.page} of {data.totalPages}
          </span>
          <button
            className="btn-small"
            disabled={filters.page === data.totalPages}
            onClick={() => setFilters({ ...filters, page: filters.page + 1 })}
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}
