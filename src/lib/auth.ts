import { cookies } from "next/headers";
import { db } from "./db";
import { verifyToken, type SessionUser } from "./session-token";

export type { SessionUser };
export { createToken } from "./session-token";

export async function getSession(): Promise<SessionUser | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get("auth-token")?.value;
  if (!token) return null;
  const session = await verifyToken(token);
  if (!session) return null;
  const user = db.users.findById(session.id);
  if (!user || user.sessionVersion !== session.sessionVersion) return null;
  return { id: session.id, name: session.name, email: session.email };
}
