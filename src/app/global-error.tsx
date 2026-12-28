"use client";

import { useEffect } from "react";
import { site } from "@/lib/site";

/** Replaces the root layout when it fails, so it carries its own styles. */
export default function GlobalError({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "grid",
          placeItems: "center",
          padding: 24,
          boxSizing: "border-box",
          background: "#10243A",
          color: "#fff",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <title>Something went wrong | TravelVias</title>
        <main style={{ maxWidth: 520 }}>
          <h1 style={{ fontSize: 36, lineHeight: 1.1 }}>
            TravelVias is having trouble loading
          </h1>
          <p style={{ fontSize: 18, lineHeight: 1.6 }}>
            Try again in a moment, or call us on{" "}
            <a href={site.phone.href} style={{ color: "#F59E0B" }}>
              {site.phone.display}
            </a>
            .
          </p>
          <button
            type="button"
            onClick={() => retry()}
            style={{
              marginTop: 12,
              padding: "14px 24px",
              border: 0,
              borderRadius: 12,
              background: "#F59E0B",
              color: "#10243A",
              font: "inherit",
              fontWeight: 700,
              cursor: "pointer",
            }}
          >
            Try again
          </button>
        </main>
      </body>
    </html>
  );
}
