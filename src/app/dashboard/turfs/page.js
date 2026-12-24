'use client';

import Link from 'next/link';
import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { useAction } from '@/lib/useAction';
import { formatMoney } from '@/lib/format';
import Table from '@/components/Table';
import { Loading, ErrorMessage, Empty } from '@/components/States';

export default function MyTurfsPage() {
  const remove = useAction();
  const {
    data: turfs,
    isPending,
    error,
  } = useQuery({ queryKey: ['turfs', 'mine'], queryFn: () => api('/turfs/mine') });

  if (isPending) return <Loading />;
  if (error) return <ErrorMessage error={error} />;

  const deleteTurf = (turf) => {
    if (!confirm(`Delete ${turf.name}?`)) return;
    remove.mutate({ path: `/turfs/${turf._id}`, method: 'DELETE', message: 'Turf deleted' });
  };

  return (
    <>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-4xl">My turfs</h1>
        <Link href="/dashboard/turfs/new" className="btn">
          Add turf
        </Link>
      </div>
      {turfs.length === 0 ? (
        <Empty>You have no turfs yet. Add one to start getting bookings.</Empty>
      ) : (
        <Table columns={['Name', 'Location', 'Price', '']}>
          {turfs.map((turf) => (
            <tr key={turf._id}>
              <td className="font-medium">{turf.name}</td>
              <td>{turf.location}</td>
              <td>{formatMoney(turf.pricePerHour)}</td>
              <td>
                <div className="flex justify-end gap-2">
                  <Link href={`/dashboard/turfs/${turf._id}`} className="btn-small">
                    Edit
                  </Link>
                  <button className="btn-small" onClick={() => deleteTurf(turf)}>
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </Table>
      )}
    </>
  );
}
