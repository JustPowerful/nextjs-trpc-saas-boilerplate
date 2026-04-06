import "server-only";
import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import { FetchCreateContextFnOptions } from "@trpc/server/adapters/fetch";

export async function createContext(opts: FetchCreateContextFnOptions) {
  const session = await auth.api.getSession({
    headers: opts.req.headers,
  });

  return {
    db,
    session,
    ...opts,
  };
}
