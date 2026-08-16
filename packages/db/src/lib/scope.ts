import { eq } from "drizzle-orm";
import { club } from "../schema/club";

export async function getClubIdForUser(
  db: any,
  userId: string
): Promise<string | null> {
  const result = await db
    .select({ id: club.id })
    .from(club)
    .where(eq(club.ownerId, userId))
    .limit(1);

  return result[0]?.id ?? null;
}

export function scopedToClub(clubIdColumn: any, clubId: string) {
  return eq(clubIdColumn, clubId);
}