import { apiFetch } from "./client";
import type { VisitFormValues } from "@/lib/validation/visit";

export interface Visit {
  id: number;
  patientId: number;
  visitDate: string;
  visitType: "new" | "revisit";
  complaint: string;
  bpSystolic: number | null;
  bpDiastolic: number | null;
  pulse: number | null;
  spo2: number | null;
  temperature: number | null;
  respiratoryRate: number | null;
  weight: number | null;
  height: number | null;
  diagnosis: string;
  prescription: string;
  followUpDate: string;
  consultationFee: number;
  feeWaived: boolean;
  paymentMode: string;
  feeValidUntil: string | null;
}

export interface FeeStatus {
  feeDue: boolean;
  amount: number;
  validUntil: string | null;
}

export const getVisits = (patientId: number) =>
  apiFetch<{ visits: Visit[]; fee: FeeStatus }>(
    `/api/patients/${patientId}/visits`,
  );

export const createVisit = ({
  patientId,
  data,
}: {
  patientId: number;
  data: VisitFormValues;
}) =>
  apiFetch<Visit>(`/api/patients/${patientId}/visits`, {
    method: "POST",
    body: JSON.stringify(data),
  });
