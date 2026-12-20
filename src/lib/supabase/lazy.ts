"use client";

import type { createBrowserClient } from "./client";

/**
 * The browser Supabase client (Realtime, uploads) without putting supabase-js in a page's
 * first load: the library is fetched the first time something asks for it.
 */
export async function getBrowserClient(): Promise<ReturnType<typeof createBrowserClient>> {
  const { createBrowserClient } = await import("./client");
  return createBrowserClient();
}
