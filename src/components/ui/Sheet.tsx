"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import { cn } from "@/lib/cn";

type SheetProps = {
  open: boolean;
  onClose: () => void;
  title: React.ReactNode;
  description?: React.ReactNode;
  children: React.ReactNode;
  footer?: React.ReactNode;
  className?: string;
};

/** How long the closing slide takes; keep in step with `.sheet` in globals.css. */
const EXIT_MS = 220;

/**
 * Bottom sheet on phones, centred dialog from 768px.
 * Portals into #sheet-root when present (inside the themed app shell), else <body>.
 * Animated in CSS (`.sheet` in globals.css): it stays mounted for EXIT_MS after closing.
 */
export function Sheet({ open, onClose, title, description, children, footer, className }: SheetProps) {
  const [mounted, setMounted] = useState(false);
  const [present, setPresent] = useState(open);
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef(onClose);
  closeRef.current = onClose;

  useEffect(() => setMounted(true), []);

  // Mount as soon as it opens; unmount once the closing animation has played.
  if (open && !present) setPresent(true);
  useEffect(() => {
    if (open || !present) return;
    const t = window.setTimeout(() => setPresent(false), EXIT_MS);
    return () => window.clearTimeout(t);
  }, [open, present]);

  useEffect(() => {
    if (!open) return;
    const prev = document.activeElement as HTMLElement | null;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && closeRef.current();
    document.addEventListener("keydown", onKey);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const t = window.setTimeout(() => {
      const first = panelRef.current?.querySelector<HTMLElement>(
        "input:not([type=hidden]), textarea, select, button:not([data-close])",
      );
      first?.focus({ preventScroll: true });
    }, 60);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
      window.clearTimeout(t);
      prev?.focus?.();
    };
  }, [open]);

  if (!mounted || !present) return null;
  const root = document.getElementById("sheet-root") ?? document.body;

  return createPortal(
    <div
      className="sheet fixed inset-0 z-[70] flex items-end justify-center md:items-center md:p-6"
      data-state={open ? "open" : "closed"}
      inert={!open}
    >
      <div className="sheet-backdrop absolute inset-0 bg-[rgb(20_18_16/0.4)]" onClick={onClose} />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label={typeof title === "string" ? title : undefined}
        className={cn(
          "sheet-panel relative flex max-h-[92dvh] w-full flex-col overflow-hidden rounded-t-[20px] bg-surface text-ink shadow-lift",
          "md:max-w-lg md:rounded-(--r-card) md:border md:border-line",
          className,
        )}
      >
        <div className="mx-auto mt-2.5 h-1.5 w-10 rounded-full bg-line md:hidden" aria-hidden />
        <div className="flex items-start justify-between gap-3 px-5 pb-2 pt-3 md:pt-5">
          <div className="grid gap-1">
            <h2 className="text-lg font-semibold leading-tight">{title}</h2>
            {description && <p className="text-sm text-ink-2">{description}</p>}
          </div>
          <button
            type="button"
            data-close
            aria-label="Close"
            onClick={onClose}
            className="-mr-2 -mt-1 inline-flex size-9 shrink-0 items-center justify-center rounded-(--r-control) text-ink-2 hover:bg-surface-2 hover:text-ink"
          >
            <X className="size-5" />
          </button>
        </div>
        <div className="overflow-y-auto px-5 pb-5">{children}</div>
        {footer && <div className="border-t border-line bg-surface px-5 py-3 pb-safe md:pb-3">{footer}</div>}
      </div>
    </div>,
    root,
  );
}
