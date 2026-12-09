"use client";

interface ToolCTAProps {
  headline: string;
  description: string;
  ctaText: string;
  ctaHref: string;
}

export default function ToolCTA({ headline, description, ctaText, ctaHref }: ToolCTAProps) {
  return (
    <div
      style={{
        border: "1px solid var(--border)",
        borderRadius: "0.5rem",
        padding: "1.5rem",
        backgroundColor: "var(--surface)",
        marginTop: "2rem",
        marginBottom: "2rem",
      }}
    >
      <h3 style={{ fontSize: "1rem", fontWeight: 600, marginBottom: "0.375rem" }}>
        {headline}
      </h3>
      <p
        style={{
          fontSize: "0.875rem",
          color: "var(--muted)",
          marginBottom: "1rem",
          lineHeight: 1.5,
        }}
      >
        {description}
      </p>
      <a
        href={ctaHref}
        target="_blank"
        rel="noopener noreferrer"
        style={{
          display: "inline-block",
          padding: "0.5rem 1.25rem",
          backgroundColor: "var(--accent)",
          color: "#fff",
          borderRadius: "0.375rem",
          fontSize: "0.875rem",
          fontWeight: 600,
          textDecoration: "none",
        }}
        onMouseEnter={(e) =>
          (e.currentTarget.style.backgroundColor = "var(--accent-hover)")
        }
        onMouseLeave={(e) =>
          (e.currentTarget.style.backgroundColor = "var(--accent)")
        }
      >
        {ctaText}
      </a>
    </div>
  );
}
