import { Skeleton } from "@/components/ui/Display";

/**
 * Shown inside the app shell the moment someone taps a tab, while the server renders the
 * page. Without it the old screen stays frozen until the data arrives, which reads as lag.
 */
export default function AppLoading() {
  return (
    <div className="grid gap-6" role="status" aria-live="polite">
      <span className="sr-only">Loading</span>
      <div className="grid gap-2">
        <Skeleton className="h-8 w-56 max-w-[70%]" />
        <Skeleton className="h-4 w-36" />
      </div>
      <Skeleton className="h-28 w-full" />
      <div className="grid gap-3 md:grid-cols-2">
        <Skeleton className="h-24 w-full" />
        <Skeleton className="h-24 w-full" />
      </div>
      <Skeleton className="h-40 w-full" />
    </div>
  );
}
