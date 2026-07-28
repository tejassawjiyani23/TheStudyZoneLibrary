// This file provides server middleware that verifies the Supabase auth token
// from the request's Authorization header. It uses the service role key to
// avoid RLS bypass issues, while confirming the user's identity from the JWT.
//
// Usage:
//   import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
//   export const myFn = createServerFn({ method: "POST" })
//     .middleware([requireSupabaseAuth])
//     .handler(async ({ context }) => {
//       // context.userId, context.supabase (user-authenticated client) available
//     });
import { createMiddleware } from "@tanstack/react-start";
import { getRequest } from "@tanstack/react-start/server";
import { createClient } from "@supabase/supabase-js";
import type { Database } from "./types";

/**
 * Verifies a Supabase JWT access token and returns the authenticated user.
 * This is a thin wrapper around supabase.auth.getUser(token) which calls
 * the Supabase Auth service to validate the token server-side.
 */
async function verifyToken(token: string) {
  const SUPABASE_URL = process.env.SUPABASE_URL;
  const SUPABASE_PUBLISHABLE_KEY = process.env.SUPABASE_PUBLISHABLE_KEY;

  if (!SUPABASE_URL || !SUPABASE_PUBLISHABLE_KEY) {
    throw new Error("Missing Supabase environment variables");
  }

  const supabase = createClient<Database>(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
    global: {
      headers: { Authorization: `Bearer ${token}` },
    },
    auth: {
      storage: undefined,
      persistSession: false,
      autoRefreshToken: false,
    },
  });

  const { data, error } = await supabase.auth.getUser(token);
  if (error || !data?.user) {
    throw new Error(error?.message ?? "Unauthorized: Invalid token");
  }

  return { user: data.user, supabase };
}

export const requireSupabaseAuth = createMiddleware({ type: "function" }).server(
  async ({ next }) => {
    const request = getRequest();

    if (!request?.headers) {
      throw new Error("Unauthorized: No request headers available");
    }

    const authHeader = request.headers.get("authorization");
    if (!authHeader) {
      throw new Error("Unauthorized: No authorization header provided");
    }

    if (!authHeader.startsWith("Bearer ")) {
      throw new Error("Unauthorized: Only Bearer tokens are supported");
    }

    const token = authHeader.replace("Bearer ", "").trim();
    if (!token) {
      throw new Error("Unauthorized: No token provided");
    }

    // Basic JWT format check (3 dot-separated base64url parts)
    if (token.split(".").length !== 3) {
      throw new Error("Unauthorized: Invalid token format");
    }

    const { user, supabase } = await verifyToken(token);

    return next({
      context: {
        supabase,
        userId: user.id,
        claims: { sub: user.id, email: user.email, aud: user.aud },
      },
    });
  },
);
