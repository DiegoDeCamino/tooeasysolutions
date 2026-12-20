import { cn } from "@/lib/cn";

/**
 * Fades a block up as it scrolls into view, in pure CSS (scroll-driven animation, see
 * `.reveal` in globals.css). No JavaScript, so content is never hidden waiting for hydration;
 * browsers without scroll timelines and reduced-motion users just see it in place.
 * `delay` (seconds, as before) shifts the start of the fade a little for staggered groups.
 */
export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const style = delay ? ({ "--reveal-offset": `${Math.round(delay * 100)}%` } as React.CSSProperties) : undefined;
  return (
    <div className={cn("reveal", className)} style={style}>
      {children}
    </div>
  );
}
