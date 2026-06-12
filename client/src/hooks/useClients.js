import { useQuery } from '@tanstack/react-query';

import { getClientById, getClients } from '../api/clients';

export function useClients() {
  return useQuery({
    queryKey: ['clients'],
    queryFn: getClients
  });
}

export function useClient(id) {
  return useQuery({
    queryKey: ['clients', id],
    queryFn: () => getClientById(id),
    enabled: Boolean(id)
  });
}