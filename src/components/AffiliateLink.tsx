"use client";

interface AffiliateLinkProps {
  href: string;
  label: string;
  description: string;
  sponsored?: boolean;
}

export default function AffiliateLink({
  href,
  label,
  description,
  sponsored = false,
}: AffiliateLinkProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel={sponsored ? "sponsored nofollow noopener" : "noopener noreferrer"}
      className="no-print"
      style={{
        display: "block",
        border: "1px solid var(--border)",
        borderRadius: "0.5rem",
        padding: "1.25rem 1.5rem",
        backgroundColor: "var(--surface)",
        textDecoration: "none",
        color: "inherit",
        marginTop: "1.5rem",
        marginBottom: "1.5rem",
        transition: "border-color 0.15s ease",
      }}
      onMouseEnter={(e) =>
        (e.currentTarget.style.borderColor = "var(--accent)")
      }
      onMouseLeave={(e) =>
        (e.currentTarget.style.borderColor = "var(--border)")
      }
    >
      <p
        style={{
          fontSize: "0.9375rem",
          fontWeight: 600,
          marginBottom: "0.25rem",
        }}
      >
        {label}
      </p>
      <p
        style={{
          fontSize: "0.8125rem",
          color: "var(--muted)",
          lineHeight: 1.5,
          marginBottom: "0.75rem",
        }}
      >
        {description}
      </p>
      <span
        style={{
          fontSize: "0.8125rem",
          fontWeight: 600,
          color: "var(--accent)",
        }}
      >
        Learn more →
      </span>
    </a>
  );
}
