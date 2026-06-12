import { useQuery } from '@tanstack/react-query';

import {
  getConsultationById,
  getConsultations,
  getConsultationsByClientId
} from '../api/consultations';

export function useConsultations() {
  return useQuery({
    queryKey: ['consultations'],
    queryFn: getConsultations
  });
}

export function useConsultation(id) {
  return useQuery({
    queryKey: ['consultations', id],
    queryFn: () => getConsultationById(id),
    enabled: Boolean(id)
  });
}

export function useClientConsultations(clientId) {
  return useQuery({
    queryKey: ['consultations', 'client', clientId],
    queryFn: () => getConsultationsByClientId(clientId),
    enabled: Boolean(clientId)
  });
}