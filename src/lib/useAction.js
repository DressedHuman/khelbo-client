import { useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { api } from './api';

// Sends a change to the server, shows a toast and refreshes the page data.
// Usage: action.mutate({ path, method, body, message })
export function useAction(onSuccess) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ path, method, body }) => api(path, method, body),
    onSuccess: (data, { message }) => {
      if (message) toast.success(message);
      queryClient.invalidateQueries();
      onSuccess?.(data);
    },
    onError: (err) => {
      toast.error(err.message);
      queryClient.invalidateQueries();
    },
  });
}
