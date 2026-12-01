"use client";

import {
  keepPreviousData,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import {
  createPatient,
  deletePatient,
  getPatients,
  updatePatient,
} from "@/lib/api/patients";

export const PATIENTS_KEY = ["patients"];

export function usePatients(search: string) {
  return useQuery({
    queryKey: [...PATIENTS_KEY, search],
    queryFn: () => getPatients(search),
    placeholderData: keepPreviousData, // keeps old rows on screen while a new search loads
  });
}

function useRefreshPatients() {
  const queryClient = useQueryClient();
  return () => queryClient.invalidateQueries({ queryKey: PATIENTS_KEY });
}

export function useCreatePatient() {
  const refresh = useRefreshPatients();
  return useMutation({ mutationFn: createPatient, onSuccess: refresh });
}

export function useUpdatePatient() {
  const refresh = useRefreshPatients();
  return useMutation({ mutationFn: updatePatient, onSuccess: refresh });
}

export function useDeletePatient() {
  const refresh = useRefreshPatients();
  return useMutation({ mutationFn: deletePatient, onSuccess: refresh });
}
