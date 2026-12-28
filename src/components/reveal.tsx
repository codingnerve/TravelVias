import type { ReactNode } from "react";

/**
 * Lifts content in as it scrolls into view. The motion is pure CSS tied to the
 * scroll position (see .reveal in globals.css), so content can never get stuck
 * hidden, and browsers without scroll-driven animations just show it.
 */
export function Reveal({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={`reveal ${className}`}>{children}</div>;
}
