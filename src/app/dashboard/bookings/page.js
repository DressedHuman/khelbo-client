'use client';

import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { useAuth } from '@/lib/useAuth';
import { useAction } from '@/lib/useAction';
import { formatDate, formatHour, formatMoney } from '@/lib/format';
import Table from '@/components/Table';
import { Loading, ErrorMessage, Empty } from '@/components/States';

const statusColors = {
  pending: 'bg-amber-100 text-amber-900',
  paid: 'bg-sky-100 text-sky-900',
  approved: 'bg-green-100 text-green-900',
  completed: 'bg-gray-200 text-gray-800',
  cancelled: 'bg-red-100 text-red-900',
};

// Which buttons each role sees for each status
const actions = {
  player: { pending: ['cancel'], paid: ['cancel'] },
  owner: { paid: ['approve', 'cancel'], approved: ['complete', 'cancel'] },
  admin: {},
};

export default function BookingsPage() {
  const { user } = useAuth();
  const action = useAction();
  const {
    data: bookings,
    isPending,
    error,
  } = useQuery({ queryKey: ['bookings'], queryFn: () => api('/bookings') });

  if (isPending) return <Loading />;
  if (error) return <ErrorMessage error={error} />;

  return (
    <>
      <h1 className="mb-6 text-4xl">Bookings</h1>
      {bookings.length === 0 ? (
        <Empty>No bookings yet.</Empty>
      ) : (
        <Table columns={['Turf', 'Time', 'Player', 'Payment', 'Status', '']}>
          {bookings.map((booking) => (
            <tr key={booking._id}>
              <td className="font-medium">{booking.turfName}</td>
              <td className="whitespace-nowrap">
                {formatDate(booking.date)}, {formatHour(booking.hour)}
              </td>
              <td>{booking.player?.name}</td>
              <td className="whitespace-nowrap">
                {formatMoney(booking.price)} {booking.paymentStatus}
              </td>
              <td>
                <span className={`rounded px-2 py-1 capitalize ${statusColors[booking.status]}`}>
                  {booking.status}
                </span>
              </td>
              <td>
                <div className="flex justify-end gap-2">
                  {user.role === 'player' && booking.status === 'pending' && (
                    <a href={booking.checkoutUrl} className="btn-small">
                      Pay
                    </a>
                  )}
                  {actions[user.role][booking.status]?.map((name) => (
                    <button
                      key={name}
                      className="btn-small capitalize"
                      disabled={action.isPending}
                      onClick={() =>
                        action.mutate({
                          path: `/bookings/${booking._id}/${name}`,
                          method: 'PATCH',
                          message: 'Booking updated',
                        })
                      }
                    >
                      {name}
                    </button>
                  ))}
                </div>
              </td>
            </tr>
          ))}
        </Table>
      )}
    </>
  );
}
