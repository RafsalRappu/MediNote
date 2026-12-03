import { apiFetch } from "./client";
import type { PatientFormValues } from "@/lib/validation/patient";

export interface Patient {
  id: number;
  name: string;
  age: number;
  gender: string;
  phone: string;
  email: string;
  bloodGroup: string;
  address: string;
  allergies: string;
  chronicConditions: string;
  currentMedications: string;
  pastSurgeries: string;
  familyHistory: string;
  emergencyContactName: string;
  emergencyContactPhone: string;
  notes: string;
  createdAt: string;
  updatedAt: string;
}

export const getPatients = (search = "") =>
  apiFetch<Patient[]>(
    `/api/patients${search ? `?search=${encodeURIComponent(search)}` : ""}`,
  );

export const createPatient = (data: PatientFormValues) =>
  apiFetch<Patient>("/api/patients", {
    method: "POST",
    body: JSON.stringify(data),
  });

export const updatePatient = ({
  id,
  data,
}: {
  id: number;
  data: PatientFormValues;
}) =>
  apiFetch<Patient>(`/api/patients/${id}`, {
    method: "PUT",
    body: JSON.stringify(data),
  });

export const deletePatient = (id: number) =>
  apiFetch<{ ok: boolean }>(`/api/patients/${id}`, { method: "DELETE" });
