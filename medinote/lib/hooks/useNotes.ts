"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createNote, getNotes } from "@/lib/api/notes";

export const NOTES_KEY = ["notes"];

export function useNotes() {
  return useQuery({
    queryKey: NOTES_KEY,
    queryFn: getNotes,
  });
}

export function useCreateNote() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createNote,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: NOTES_KEY });
    },
  });
}
