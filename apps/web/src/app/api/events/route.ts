import { NextRequest, NextResponse } from "next/server";
import { db } from "@Certiflow/db";
import { event } from "@Certiflow/db/schema";
import { requireClubScope } from "@/lib/with-club-scope";
import { scopedToClub } from "@Certiflow/db/lib/scope";
function slugify(name: string) {
  return name
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, "")
    .slice(0, 20);
}

export async function GET(request: NextRequest) {
  const { clubId } = await requireClubScope(request);

  const rows = await db
    .select()
    .from(event)
    .where(scopedToClub(event.clubId, clubId));

  return NextResponse.json(rows);
}
export async function POST(request: NextRequest) {
   const { clubId } = await requireClubScope(request);
   const body = await request.json();
   const [created] = await db
     .insert(event)
     .values({
       clubId,
       name: body.name,
       slug: slugify(body.name),
       date: body.date,
       venue: body.venue,
       description: body.description,
       type: body.type,
       status: body.status ?? "draft",
     })
     .returning();
    return NextResponse.json(created, { status: 201 });
}

