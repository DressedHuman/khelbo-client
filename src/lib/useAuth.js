import { useQuery, useQueryClient } from '@tanstack/react-query';
import { api } from './api';

const getMe = () =>
  api('/auth/me').catch((err) => {
    if (err.status === 401 || err.status === 403) return null;
    throw err;
  });

export function useAuth() {
  const queryClient = useQueryClient();
  const { data: user, isPending, error } = useQuery({ queryKey: ['me'], queryFn: getMe });

  const setUser = async (newUser) => {
    await queryClient.cancelQueries({ queryKey: ['me'] }); // a late reply must not undo the login
    queryClient.setQueryData(['me'], newUser);
    // Do not show the last user's data.
    queryClient.removeQueries({ predicate: (query) => query.queryKey[0] !== 'me' });
  };

  return { user, isPending, error, setUser };
}
