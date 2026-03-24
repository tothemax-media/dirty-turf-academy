import Link from "next/link";

interface TierCardProps {
  tierLabel: string;
  name: string;
  price: string;
  tagline: string;
  features: string[];
  ctaText: string;
  ctaHref: string;
  featured?: boolean;
  variant?: "default" | "gold" | "orange";
}

export default function TierCard({
  tierLabel,
  name,
  price,
  tagline,
  features,
  ctaText,
  ctaHref,
  featured = false,
  variant = "default",
}: TierCardProps) {
  const accentColor =
    variant === "gold" ? "#C9A84C" : variant === "orange" ? "#FF9002" : "#015E25";

  const cardBg = featured ? "#01712D" : "#fff";
  const textColor = featured ? "#fff" : "#222";
  const subtextColor = featured ? "rgba(255,255,255,0.6)" : "#666666";
  const borderColor = featured ? accentColor : "#e4e4e4";
  const featureIconColor = featured ? "#D5ED9E" : accentColor;
  const dividerColor = featured ? "rgba(255,255,255,0.1)" : "#eee";
  const ctaBg = variant === "default" && !featured ? "#01712D" : "#FF9002";

  return (
    <div
      className={featured ? "" : "dt-card-hover"}
      style={{
        background: cardBg,
        border: `2px solid ${borderColor}`,
        padding: "2rem",
        position: "relative",
        display: "flex",
        flexDirection: "column",
        boxShadow: featured
          ? "0 24px 60px rgba(0,0,0,0.3), 0 0 0 1px rgba(201,168,76,0.3)"
          : "0 2px 16px rgba(0,0,0,0.07)",
        transform: featured ? "scale(1.03)" : "none",
        zIndex: featured ? 2 : 1,
      }}
    >
      {/* Most Popular badge */}
      {featured && (
        <div
          style={{
            position: "absolute",
            top: "-1px",
            left: "50%",
            transform: "translateX(-50%)",
            background: accentColor,
            color: variant === "gold" ? "#01712D" : "#fff",
            fontFamily: "Poppins, sans-serif",
            fontWeight: 700,
            fontSize: "0.62rem",
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            padding: "0.3rem 1.125rem",
            whiteSpace: "nowrap",
          }}
        >
          Most Popular
        </div>
      )}

      {/* Tier label */}
      <p style={{
        fontFamily: "Poppins, sans-serif",
        fontWeight: 700,
        fontSize: "0.62rem",
        letterSpacing: "0.18em",
        textTransform: "uppercase",
        color: accentColor,
        margin: "0 0 0.5rem 0",
        marginTop: featured ? "0.875rem" : 0,
      }}>
        {tierLabel}
      </p>

      {/* Name */}
      <h3 style={{
        fontFamily: "Poppins, sans-serif",
        fontWeight: 900,
        fontSize: "1.5rem",
        color: textColor,
        margin: "0 0 0.25rem 0",
        letterSpacing: "-0.03em",
      }}>
        {name}
      </h3>

      {/* Tagline */}
      <p style={{
        fontFamily: "Poppins, sans-serif",
        fontSize: "0.85rem",
        color: subtextColor,
        margin: "0 0 1.25rem 0",
        lineHeight: 1.5,
      }}>
        {tagline}
      </p>

      {/* Price */}
      <div style={{ borderTop: `1px solid ${dividerColor}`, paddingTop: "1.25rem", marginBottom: "1.5rem" }}>
        <p style={{
          fontFamily: "Poppins, sans-serif",
          fontWeight: 900,
          fontSize: "2.1rem",
          color: textColor,
          margin: 0,
          letterSpacing: "-0.04em",
          lineHeight: 1,
        }}>
          {price}
        </p>
      </div>

      {/* Features */}
      <ul style={{
        listStyle: "none",
        padding: 0,
        margin: "0 0 2rem 0",
        display: "flex",
        flexDirection: "column",
        gap: "0.75rem",
        flex: 1,
      }}>
        {features.map((feature) => (
          <li key={feature} style={{
            display: "flex",
            alignItems: "flex-start",
            gap: "0.625rem",
            fontSize: "0.875rem",
            color: featured ? "rgba(255,255,255,0.85)" : "#444444",
            lineHeight: 1.5,
          }}>
            <span style={{ color: featureIconColor, flexShrink: 0, marginTop: "1px", fontWeight: 700 }}>✓</span>
            {feature}
          </li>
        ))}
      </ul>

      {/* CTA */}
      <Link
        href={ctaHref}
        className="dt-btn-orange"
        style={{
          display: "block",
          textAlign: "center",
          padding: "0.9rem 1.5rem",
          background: ctaBg,
          color: "#fff",
          fontFamily: "Poppins, sans-serif",
          fontWeight: 700,
          fontSize: "0.95rem",
          textDecoration: "none",
          letterSpacing: "0.01em",
          boxShadow: `0 4px 16px ${ctaBg === "#FF9002" ? "rgba(255,144,2,0.3)" : "rgba(1,94,37,0.3)"}`,
        }}
      >
        {ctaText}
      </Link>
    </div>
  );
}
