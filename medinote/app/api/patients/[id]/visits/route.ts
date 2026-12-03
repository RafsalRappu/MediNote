import { NextResponse } from "next/server";
import { count, desc, eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { patients, visits } from "@/lib/db/schema";
import { parseVisit } from "@/lib/validation/visit";
import { getFeeStatus } from "@/lib/visits/fee";
import { FEE_VALID_DAYS } from "@/lib/config/clinic";

type Context = { params: Promise<{ id: string }> };

function toId(raw: string) {
  const id = Number(raw);
  return Number.isInteger(id) && id > 0 ? id : null;
}

const notFound = () =>
  NextResponse.json({ error: "Patient not found." }, { status: 404 });

async function patientExists(id: number) {
  const [row] = await db
    .select({ id: patients.id })
    .from(patients)
    .where(eq(patients.id, id));
  return !!row;
}

export async function GET(_request: Request, { params }: Context) {
  const id = toId((await params).id);
  if (!id || !(await patientExists(id))) return notFound();

  const rows = await db
    .select()
    .from(visits)
    .where(eq(visits.patientId, id))
    .orderBy(desc(visits.visitDate));
  const fee = await getFeeStatus(id);

  return NextResponse.json({ visits: rows, fee });
}

export async function POST(request: Request, { params }: Context) {
  const id = toId((await params).id);
  if (!id || !(await patientExists(id))) return notFound();

  const body = await request.json().catch(() => null);
  const { data, error } = await parseVisit(body);
  if (!data) return NextResponse.json({ error }, { status: 400 });

  // The server decides the fee, so the browser can't change it
  const fee = await getFeeStatus(id);
  const [{ value: previousVisits }] = await db
    .select({ value: count() })
    .from(visits)
    .where(eq(visits.patientId, id));

  const now = new Date();
  const { paymentMode, ...visitData } = data;

  const [row] = await db
    .insert(visits)
    .values({
      ...visitData,
      patientId: id,
      visitDate: now,
      visitType: previousVisits === 0 ? "new" : "revisit",
      consultationFee: fee.amount,
      feeWaived: !fee.feeDue,
      paymentMode: fee.feeDue ? paymentMode : "",
      feeValidUntil: fee.feeDue
        ? new Date(now.getTime() + FEE_VALID_DAYS * 24 * 60 * 60 * 1000)
        : null,
    })
    .returning();

  return NextResponse.json(row, { status: 201 });
}
