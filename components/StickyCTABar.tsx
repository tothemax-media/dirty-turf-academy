"use client";
import { useScrollPosition } from "@/hooks/useScrollPosition";

export default function StickyCTABar() {
  const scrollY = useScrollPosition();
  const show = scrollY > 600;

  return (
    <div
      style={{
        position: "fixed",
        bottom: 0,
        left: 0,
        right: 0,
        zIndex: 90,
        transform: show ? "translateY(0)" : "translateY(100%)",
        transition: "transform 0.35s cubic-bezier(0.4, 0, 0.2, 1)",
        background: "linear-gradient(180deg, #01712D 0%, #006528 100%)",
        borderTop: "1px solid rgba(213,237,158,0.15)",
        boxShadow: "0 -4px 20px rgba(0,0,0,0.3)",
        padding: "0.75rem 1.5rem",
      }}
    >
      <div style={{
        maxWidth: "900px",
        margin: "0 auto",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: "1rem",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="#D5ED9E" style={{ flexShrink: 0 }}>
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
            <polyline points="14 2 14 8 20 8" fill="none" stroke="#01712D" strokeWidth="2" />
          </svg>
          <span style={{
            color: "#fff",
            fontSize: "0.9rem",
            fontWeight: 600,
            whiteSpace: "nowrap",
          }}>
            Get the Free Blueprint
          </span>
        </div>
        <a
          href="#get-blueprint"
          className="dt-btn-orange"
          style={{
            padding: "10px 28px",
            fontSize: "0.85rem",
            textDecoration: "none",
            whiteSpace: "nowrap",
          }}
        >
          Download Now
        </a>
      </div>
    </div>
  );
}
