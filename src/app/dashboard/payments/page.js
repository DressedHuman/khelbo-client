'use client';

import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { formatDate, formatMoney } from '@/lib/format';
import Table from '@/components/Table';
import { Loading, ErrorMessage, Empty } from '@/components/States';

export default function PaymentsPage() {
  const {
    data: payments,
    isPending,
    error,
  } = useQuery({ queryKey: ['payments'], queryFn: () => api('/bookings/payments') });

  if (isPending) return <Loading />;
  if (error) return <ErrorMessage error={error} />;

  return (
    <>
      <h1 className="mb-6 text-4xl">Payments</h1>
      {payments.length === 0 ? (
        <Empty>No payments yet.</Empty>
      ) : (
        <Table columns={['Paid on', 'Player', 'Turf', 'Amount', 'Status', 'Transaction']}>
          {payments.map((payment) => (
            <tr key={payment._id}>
              <td className="whitespace-nowrap">{formatDate(payment.paidAt)}</td>
              <td>{payment.player?.email}</td>
              <td>{payment.turfName}</td>
              <td>{formatMoney(payment.price)}</td>
              <td className="capitalize">{payment.paymentStatus}</td>
              <td className="font-mono text-xs">{payment.transactionId}</td>
            </tr>
          ))}
        </Table>
      )}
    </>
  );
}
