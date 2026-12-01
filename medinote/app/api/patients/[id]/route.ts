import { NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { patients } from "@/lib/db/schema";
import { parsePatient } from "@/lib/validation/patient";

type Context = { params: Promise<{ id: string }> };

function toId(raw: string) {
  const id = Number(raw);
  return Number.isInteger(id) && id > 0 ? id : null;
}

const notFound = () =>
  NextResponse.json({ error: "Patient not found." }, { status: 404 });

export async function GET(_request: Request, { params }: Context) {
  const id = toId((await params).id);
  if (!id) return notFound();

  const [row] = await db.select().from(patients).where(eq(patients.id, id));
  return row ? NextResponse.json(row) : notFound();
}

export async function PUT(request: Request, { params }: Context) {
  const id = toId((await params).id);
  if (!id) return notFound();

  const body = await request.json().catch(() => null);
  const { data, error } = await parsePatient(body);
  if (!data) return NextResponse.json({ error }, { status: 400 });

  const [row] = await db
    .update(patients)
    .set({ ...data, updatedAt: new Date() })
    .where(eq(patients.id, id))
    .returning();

  return row ? NextResponse.json(row) : notFound();
}

export async function DELETE(_request: Request, { params }: Context) {
  const id = toId((await params).id);
  if (!id) return notFound();

  const [row] = await db
    .delete(patients)
    .where(eq(patients.id, id))
    .returning();
  return row ? NextResponse.json({ ok: true }) : notFound();
}
