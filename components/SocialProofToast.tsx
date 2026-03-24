"use client";
import { useState, useEffect, useCallback } from "react";

const PROOFS = [
  { name: "Sarah M.", location: "Phoenix, AZ", time: "12 minutes ago" },
  { name: "James R.", location: "Scottsdale, AZ", time: "28 minutes ago" },
  { name: "Mike T.", location: "Mesa, AZ", time: "1 hour ago" },
  { name: "Lisa K.", location: "Chandler, AZ", time: "2 hours ago" },
  { name: "David W.", location: "Tempe, AZ", time: "3 hours ago" },
  { name: "Chris P.", location: "Gilbert, AZ", time: "5 hours ago" },
  { name: "Amanda L.", location: "Glendale, AZ", time: "6 hours ago" },
  { name: "Ryan S.", location: "Peoria, AZ", time: "Yesterday" },
];

export default function SocialProofToast() {
  const [visible, setVisible] = useState(false);
  const [index, setIndex] = useState(0);
  const [dismissed, setDismissed] = useState(false);

  const showToast = useCallback(() => {
    if (dismissed) return;
    setVisible(true);
    setTimeout(() => {
      setVisible(false);
      setTimeout(() => {
        setIndex((i) => (i + 1) % PROOFS.length);
      }, 500);
    }, 4000);
  }, [dismissed]);

  useEffect(() => {
    if (dismissed) return;
    const firstDelay = setTimeout(showToast, 6000);
    const interval = setInterval(showToast, 20000);
    return () => {
      clearTimeout(firstDelay);
      clearInterval(interval);
    };
  }, [showToast, dismissed]);

  if (dismissed) return null;

  const proof = PROOFS[index];
  const initials = proof.name.charAt(0);

  return (
    <div
      style={{
        position: "fixed",
        bottom: "80px",
        left: "16px",
        zIndex: 85,
        transform: visible ? "translateX(0)" : "translateX(-120%)",
        opacity: visible ? 1 : 0,
        transition: "transform 0.4s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.4s ease",
        background: "#fff",
        borderRadius: "16px",
        boxShadow: "0 8px 32px rgba(0,0,0,0.15), 0 0 0 1px rgba(0,0,0,0.05)",
        padding: "0.875rem 1rem",
        maxWidth: "320px",
        display: "flex",
        alignItems: "center",
        gap: "0.75rem",
        borderLeft: "4px solid #01712D",
      }}
    >
      {/* Avatar */}
      <div style={{
        width: "40px",
        height: "40px",
        borderRadius: "50%",
        background: "linear-gradient(135deg, #D5ED9E 0%, #01712D 100%)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
        color: "#fff",
        fontWeight: 700,
        fontSize: "0.9rem",
      }}>
        {initials}
      </div>

      {/* Content */}
      <div style={{ flex: 1, minWidth: 0 }}>
        <p style={{
          fontSize: "0.8rem",
          color: "#333",
          margin: 0,
          fontWeight: 600,
          lineHeight: 1.3,
        }}>
          {proof.name} <span style={{ fontWeight: 400, color: "#888" }}>from {proof.location}</span>
        </p>
        <p style={{
          fontSize: "0.75rem",
          color: "#01712D",
          margin: "2px 0 0 0",
          fontWeight: 500,
        }}>
          Downloaded the Blueprint
        </p>
        <p style={{
          fontSize: "0.7rem",
          color: "#aaa",
          margin: "2px 0 0 0",
        }}>
          {proof.time}
        </p>
      </div>

      {/* Dismiss */}
      <button
        onClick={() => setDismissed(true)}
        style={{
          background: "none",
          border: "none",
          cursor: "pointer",
          color: "#ccc",
          fontSize: "1rem",
          padding: "4px",
          lineHeight: 1,
          position: "absolute",
          top: "6px",
          right: "8px",
        }}
        aria-label="Dismiss"
      >
        &times;
      </button>
    </div>
  );
}
