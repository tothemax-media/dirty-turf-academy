interface TestimonialCardProps {
  quote: string;
  name: string;
  location: string;
  stars?: number;
  light?: boolean;
}

export default function TestimonialCard({
  quote,
  name,
  location,
  stars = 5,
  light = false,
}: TestimonialCardProps) {
  return (
    <div
      style={{
        background: light ? "rgba(255,255,255,0.08)" : "#fff",
        border: light ? "1px solid rgba(255,255,255,0.12)" : "1px solid #e4e4e4",
        padding: "2rem",
        borderRadius: "2px",
      }}
    >
      {/* Stars */}
      <div style={{ display: "flex", gap: "2px", marginBottom: "1rem" }}>
        {Array(stars).fill(null).map((_, i) => (
          <span key={i} style={{ color: "#C9A84C", fontSize: "0.875rem" }}>★</span>
        ))}
      </div>

      {/* Quote */}
      <p
        style={{
          fontFamily: "Poppins, sans-serif",
          fontSize: "0.95rem",
          lineHeight: 1.7,
          color: light ? "rgba(255,255,255,0.85)" : "#444444",
          margin: "0 0 1.25rem 0",
          fontStyle: "italic",
        }}
      >
        &ldquo;{quote}&rdquo;
      </p>

      {/* Attribution */}
      <div style={{ borderTop: light ? "1px solid rgba(255,255,255,0.1)" : "1px solid #eee", paddingTop: "1rem" }}>
        <p
          style={{
            fontFamily: "Poppins, sans-serif",
            fontWeight: 700,
            fontSize: "0.875rem",
            color: light ? "#fff" : "#01712D",
            margin: "0 0 0.2rem 0",
          }}
        >
          {name}
        </p>
        <p
          style={{
            fontFamily: "Poppins, sans-serif",
            fontSize: "0.8rem",
            color: light ? "rgba(255,255,255,0.5)" : "#666666",
            margin: 0,
          }}
        >
          {location}
        </p>
      </div>
    </div>
  );
}
