"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createVisit, getVisits } from "@/lib/api/visits";

export const VISITS_KEY = "visits";

export function useVisits(patientId: number | null) {
  return useQuery({
    queryKey: [VISITS_KEY, patientId],
    queryFn: () => getVisits(patientId as number),
    enabled: patientId !== null,
    staleTime: 0, // fee validity depends on time, so always re-check
  });
}

export function useCreateVisit() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createVisit,
    onSuccess: (_visit, variables) => {
      queryClient.invalidateQueries({
        queryKey: [VISITS_KEY, variables.patientId],
      });
    },
  });
}
