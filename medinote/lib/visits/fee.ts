import { and, desc, eq, gt } from "drizzle-orm";
import { db } from "@/lib/db";
import { visits } from "@/lib/db/schema";
import { CONSULTATION_FEE } from "@/lib/config/clinic";

export interface FeeStatus {
  feeDue: boolean;
  amount: number;
  validUntil: Date | null;
}

export async function getFeeStatus(patientId: number): Promise<FeeStatus> {
  const [paid] = await db
    .select({ validUntil: visits.feeValidUntil })
    .from(visits)
    .where(
      and(
        eq(visits.patientId, patientId),
        eq(visits.feeWaived, false),
        gt(visits.feeValidUntil, new Date()),
      ),
    )
    .orderBy(desc(visits.visitDate))
    .limit(1);

  if (paid?.validUntil) {
    return { feeDue: false, amount: 0, validUntil: paid.validUntil };
  }
  return { feeDue: true, amount: CONSULTATION_FEE, validUntil: null };
}
