import { useMutation, useQueryClient } from '@tanstack/react-query';

import { createConsultation, deleteConsultation, updateConsultation } from '../api/consultations';

export function useCreateConsultationMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createConsultation,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['consultations'] });
      queryClient.invalidateQueries({ queryKey: ['clients'] });
    }
  });
}

export function useUpdateConsultationMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, payload }) => updateConsultation(id, payload),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['consultations'] });
      queryClient.invalidateQueries({ queryKey: ['consultations', variables.id] });
      queryClient.invalidateQueries({ queryKey: ['consultations', 'client'] });
      queryClient.invalidateQueries({ queryKey: ['clients'] });
    }
  });
}

export function useDeleteConsultationMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteConsultation,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['consultations'] });
      queryClient.invalidateQueries({ queryKey: ['clients'] });
    }
  });
}