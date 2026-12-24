'use client';

import { use } from 'react';
import Link from 'next/link';
import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { formatDate, formatHour, formatMoney } from '@/lib/format';
import { Loading, ErrorMessage } from '@/components/States';

export default function PaymentSuccessPage({ searchParams }) {
  const { bookingId } = use(searchParams);
  const {
    data: booking,
    isPending,
    error,
  } = useQuery({
    queryKey: ['verify-payment', bookingId],
    queryFn: () => api(`/bookings/${bookingId}/verify-payment`, 'PATCH'),
  });

  if (isPending) return <Loading />;

  return (
    <div className="page max-w-xl">
      {error ? (
        <ErrorMessage error={error} />
      ) : (
        <div className="card p-8">
          <h1 className="text-4xl">Payment received</h1>
          <p className="mt-3">
            {booking.turfName}, {formatDate(booking.date)} at {formatHour(booking.hour)}.
          </p>
          <p>You paid {formatMoney(booking.price)}. The owner will approve your slot next.</p>
        </div>
      )}
      <Link href="/dashboard/bookings" className="btn mt-6">
        See my bookings
      </Link>
    </div>
  );
}
