import { apiFetch } from "./client";

export interface LoginCredentials {
  email: string;
  password: string;
}

export const login = (credentials: LoginCredentials) =>
  apiFetch<{ ok: boolean }>("/api/auth/login", {
    method: "POST",
    body: JSON.stringify(credentials),
  });

export const logout = () =>
  apiFetch<{ ok: boolean }>("/api/auth/logout", { method: "POST" });
