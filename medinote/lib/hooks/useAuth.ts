"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { login, logout } from "@/lib/api/auth";

export function useLogin() {
  return useMutation({ mutationFn: login });
}

export function useLogout() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: logout,
    onSettled: () => {
      // remove cached data so the next user never sees the previous user's notes
      queryClient.clear();
    },
  });
}
