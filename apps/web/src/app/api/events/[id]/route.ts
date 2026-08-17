import { NextRequest, NextResponse } from "next/server";
import { eq, and } from "drizzle-orm";
import { db } from "@Certiflow/db";
import { event } from "@Certiflow/db/schema";
import { requireClubScope } from "@/lib/with-club-scope";

export async function PATCH(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const { clubId } = await requireClubScope(request);
  const body = await request.json();

  const [updated] = await db
    .update(event)
    .set(body)
    .where(
      and(
        eq(event.id, params.id),
        eq(event.clubId, clubId)
      )
    )
    .returning();

  if (!updated) {
    return NextResponse.json(
      { error: "Not found" },
      { status: 404 }
    );
  }

  return NextResponse.json(updated);
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const { clubId } = await requireClubScope(request);

  await db
    .delete(event)
    .where(
      and(
        eq(event.id, params.id),
        eq(event.clubId, clubId)
      )
    );

  return NextResponse.json({ success: true });
}