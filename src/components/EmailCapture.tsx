"use client";

import { useState, FormEvent } from "react";

export default function EmailCapture() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    // Store in localStorage for now
    const existing = JSON.parse(localStorage.getItem("emailSubscribers") || "[]");
    if (existing.includes(email)) {
      setError("You're already subscribed!");
      return;
    }
    existing.push(email);
    localStorage.setItem("emailSubscribers", JSON.stringify(existing));
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <section
        style={{
          backgroundColor: "var(--surface)",
          borderTop: "1px solid var(--border)",
          borderBottom: "1px solid var(--border)",
        }}
      >
        <div
          style={{
            maxWidth: "72rem",
            margin: "0 auto",
            padding: "3rem 1rem",
            textAlign: "center",
          }}
        >
          <p style={{ fontSize: "1.25rem", fontWeight: 600 }}>
            You&apos;re in! Thanks for subscribing.
          </p>
          <p style={{ color: "var(--muted)", marginTop: "0.5rem", fontSize: "0.875rem" }}>
            We&apos;ll send you useful tips and let you know when we launch new tools.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section
      style={{
        backgroundColor: "var(--surface)",
        borderTop: "1px solid var(--border)",
        borderBottom: "1px solid var(--border)",
      }}
    >
      <div
        style={{
          maxWidth: "72rem",
          margin: "0 auto",
          padding: "3rem 1rem",
          textAlign: "center",
        }}
      >
        <h2 style={{ fontSize: "1.5rem", fontWeight: 700, marginBottom: "0.5rem" }}>
          Get free business tips &amp; new tools
        </h2>
        <p
          style={{
            color: "var(--muted)",
            fontSize: "0.875rem",
            marginBottom: "1.5rem",
          }}
        >
          Free weekly tips for small business owners. No spam, unsubscribe anytime.
        </p>
        <form
          onSubmit={handleSubmit}
          style={{
            display: "flex",
            gap: "0.5rem",
            maxWidth: "28rem",
            margin: "0 auto",
            flexWrap: "wrap",
            justifyContent: "center",
          }}
        >
          <input
            type="email"
            placeholder="you@business.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{
              flex: "1 1 200px",
              padding: "0.625rem 0.875rem",
              border: "1px solid var(--border)",
              borderRadius: "0.5rem",
              fontSize: "0.875rem",
              outline: "none",
              backgroundColor: "transparent",
              color: "inherit",
            }}
          />
          <button
            type="submit"
            style={{
              padding: "0.625rem 1.5rem",
              backgroundColor: "var(--accent)",
              color: "#fff",
              border: "none",
              borderRadius: "0.5rem",
              fontSize: "0.875rem",
              fontWeight: 600,
              cursor: "pointer",
              whiteSpace: "nowrap",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.backgroundColor = "var(--accent-hover)")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.backgroundColor = "var(--accent)")
            }
          >
            Subscribe
          </button>
        </form>
        {error && (
          <p style={{ color: "#ef4444", fontSize: "0.8125rem", marginTop: "0.5rem" }}>
            {error}
          </p>
        )}
      </div>
    </section>
  );
}
