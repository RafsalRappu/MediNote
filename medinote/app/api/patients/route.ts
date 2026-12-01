import { NextResponse } from "next/server";
import { desc, ilike, or } from "drizzle-orm";
import { db } from "@/lib/db";
import { patients } from "@/lib/db/schema";
import { parsePatient } from "@/lib/validation/patient";

export async function GET(request: Request) {
  const search = new URL(request.url).searchParams.get("search")?.trim();

  const rows = await db
    .select()
    .from(patients)
    .where(
      search
        ? or(
            ilike(patients.name, `%${search}%`),
            ilike(patients.phone, `%${search}%`),
            ilike(patients.email, `%${search}%`),
          )
        : undefined,
    )
    .orderBy(desc(patients.createdAt));

  return NextResponse.json(rows);
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const { data, error } = await parsePatient(body);

  if (!data) {
    return NextResponse.json({ error }, { status: 400 });
  }

  const [row] = await db.insert(patients).values(data).returning();
  return NextResponse.json(row, { status: 201 });
}
