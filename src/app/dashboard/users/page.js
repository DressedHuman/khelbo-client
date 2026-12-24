'use client';

import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { useAuth } from '@/lib/useAuth';
import { useAction } from '@/lib/useAction';
import Table from '@/components/Table';
import { Loading, ErrorMessage } from '@/components/States';

export default function UsersPage() {
  const { user: admin } = useAuth();
  const update = useAction();
  const {
    data: users,
    isPending,
    error,
  } = useQuery({ queryKey: ['users'], queryFn: () => api('/users') });

  if (isPending) return <Loading />;
  if (error) return <ErrorMessage error={error} />;

  const updateUser = (id, body) =>
    update.mutate({ path: `/users/${id}`, method: 'PATCH', body, message: 'User updated' });

  return (
    <>
      <h1 className="mb-6 text-4xl">Users</h1>
      <Table columns={['Name', 'Email', 'Role', '']}>
        {users.map((user) => {
          const locked = user._id === admin._id || update.isPending;
          return (
            <tr key={user._id}>
              <td className="font-medium">{user.name}</td>
              <td>{user.email}</td>
              <td>
                <select
                  aria-label={`Role of ${user.name}`}
                  value={user.role}
                  disabled={locked}
                  onChange={(e) => updateUser(user._id, { role: e.target.value })}
                  className="btn-small"
                >
                  <option value="player">Player</option>
                  <option value="owner">Owner</option>
                  <option value="admin">Admin</option>
                </select>
              </td>
              <td className="text-right">
                <button
                  className="btn-small"
                  disabled={locked}
                  onClick={() => updateUser(user._id, { blocked: !user.blocked })}
                >
                  {user.blocked ? 'Unblock' : 'Block'}
                </button>
              </td>
            </tr>
          );
        })}
      </Table>
    </>
  );
}
