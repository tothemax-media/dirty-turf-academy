"use client";
import { useState } from "react";

interface FAQItemProps {
  question: string;
  answer: string;
  dark?: boolean;
}

export default function FAQItem({ question, answer, dark = false }: FAQItemProps) {
  const [open, setOpen] = useState(false);

  return (
    <div style={{ borderBottom: dark ? "1px solid rgba(255,255,255,0.08)" : "1px solid #e4e4e4" }}>
      <button
        onClick={() => setOpen(!open)}
        style={{
          width: "100%",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: "1rem",
          padding: "1.375rem 0",
          background: "none",
          border: "none",
          cursor: "pointer",
          textAlign: "left",
        }}
      >
        <span
          style={{
            fontFamily: "Poppins, sans-serif",
            fontWeight: 600,
            fontSize: "1rem",
            color: dark ? "#D5ED9E" : "#01712D",
            lineHeight: 1.5,
          }}
        >
          {question}
        </span>
        <span
          style={{
            color: dark ? "rgba(213,237,158,0.6)" : "#015E25",
            fontSize: "1.25rem",
            flexShrink: 0,
            fontWeight: 300,
            transition: "transform 0.25s",
            transform: open ? "rotate(45deg)" : "none",
            lineHeight: 1,
          }}
        >
          +
        </span>
      </button>

      {open && (
        <div style={{ paddingBottom: "1.5rem" }}>
          <p
            style={{
              fontFamily: "Poppins, sans-serif",
              fontSize: "0.95rem",
              color: dark ? "rgba(255,255,255,0.62)" : "#666666",
              lineHeight: 1.75,
              margin: 0,
            }}
          >
            {answer}
          </p>
        </div>
      )}
    </div>
  );
}
