"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { getBrowserClient } from "@/lib/supabase/lazy";

/** Re-render server data when any of the given tables change (Realtime, RLS-filtered). */
export function LiveRefresh({ tables, channel }: { tables: string[]; channel: string }) {
  const router = useRouter();
  useEffect(() => {
    let cancelled = false;
    let unsubscribe = () => {};
    let timer: number | undefined;
    const bump = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => router.refresh(), 250);
    };
    void getBrowserClient().then((supabase) => {
      if (cancelled) return;
      let ch = supabase.channel(channel);
      for (const table of tables) ch = ch.on("postgres_changes", { event: "*", schema: "public", table }, bump);
      ch.subscribe();
      unsubscribe = () => void supabase.removeChannel(ch);
    });
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      unsubscribe();
    };
  }, [router, channel, tables]);
  return null;
}
