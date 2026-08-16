import { auth } from "@Certiflow/auth";
import { getClubIdForUser } from "@Certiflow/db/lib/scope";
import { db } from "@Certiflow/db";

export async function requireClubScope(request: Request) {
  const session = await auth.api.getSession({
    headers: request.headers,
  });

  if (!session?.user) {
    throw new Response("Unauthorized", { status: 401 });
  }

  const clubId = await getClubIdForUser(db, session.user.id);

  if (!clubId) {
    throw new Response("No club found for user", { status: 403 });
  }

  return { userId: session.user.id, clubId };
}