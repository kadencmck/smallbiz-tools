"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

/** Returns true if the user has accepted cookies, or if no choice has been made yet. */
export function hasConsent(): boolean {
  if (typeof window === "undefined") return false;
  return localStorage.getItem("cookie-consent") !== "declined";
}

export default function CookieConsent() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem("cookie-consent");
    if (!consent) setShow(true);
  }, []);

  function accept() {
    localStorage.setItem("cookie-consent", "accepted");
    setShow(false);
  }

  function decline() {
    localStorage.setItem("cookie-consent", "declined");
    setShow(false);
  }

  if (!show) return null;

  return (
    <div
      className="no-print"
      style={{
        position: "fixed",
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: "var(--surface)",
        borderTop: "1px solid var(--border)",
        padding: "1rem",
        zIndex: 9999,
      }}
    >
      <div
        style={{
          maxWidth: "72rem",
          margin: "0 auto",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "1rem",
          flexWrap: "wrap",
        }}
      >
        <p style={{ fontSize: "0.8125rem", color: "var(--muted)", margin: 0, flex: "1 1 300px" }}>
          We use cookies for analytics and to show relevant ads.{" "}
          <Link href="/privacy" style={{ color: "var(--accent)", textDecoration: "underline" }}>
            Privacy Policy
          </Link>
        </p>
        <div style={{ display: "flex", gap: "0.5rem" }}>
          <button
            onClick={decline}
            style={{
              padding: "0.5rem 1rem",
              fontSize: "0.8125rem",
              border: "1px solid var(--border)",
              borderRadius: "0.375rem",
              backgroundColor: "transparent",
              color: "var(--muted)",
              cursor: "pointer",
            }}
          >
            Decline
          </button>
          <button
            onClick={accept}
            style={{
              padding: "0.5rem 1rem",
              fontSize: "0.8125rem",
              border: "none",
              borderRadius: "0.375rem",
              backgroundColor: "var(--accent)",
              color: "#fff",
              cursor: "pointer",
              fontWeight: 600,
            }}
          >
            Accept
          </button>
        </div>
      </div>
    </div>
  );
}
