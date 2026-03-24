interface StatBadgeProps {
  value: string;
  label: string;
  light?: boolean;
  centered?: boolean;
}

export default function StatBadge({ value, label, light = false, centered = false }: StatBadgeProps) {
  return (
    <div style={{ textAlign: centered ? "center" : "left" }}>
      <p
        style={{
          fontFamily: "Poppins, sans-serif",
          fontWeight: 800,
          fontSize: "clamp(2rem, 4vw, 2.75rem)",
          color: light ? "#D5ED9E" : "#01712D",
          lineHeight: 1,
          margin: "0 0 0.375rem 0",
          letterSpacing: "-0.02em",
        }}
      >
        {value}
      </p>
      <p
        style={{
          fontFamily: "Poppins, sans-serif",
          fontSize: "0.875rem",
          color: light ? "rgba(255,255,255,0.7)" : "#666666",
          margin: 0,
          lineHeight: 1.4,
        }}
      >
        {label}
      </p>
    </div>
  );
}
