import type { Metadata } from "next";
import Link from "next/link";
import MinimalHeader from "@/components/MinimalHeader";

export const metadata: Metadata = {
  title: "Application Received - Dirty Turf Academy",
  description: "Your application has been received. Steve will reach out within 24 hours.",
};

export default function ApplyThankYouPage() {
  return (
    <>
      <MinimalHeader />

      <section
        style={{
          background: "#01712D",
          minHeight: "calc(100vh - 64px)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "5rem 1.5rem",
          textAlign: "center",
        }}
      >
        <div style={{ maxWidth: "580px" }}>
          {/* Checkmark */}
          <div
            style={{
              width: "80px",
              height: "80px",
              background: "rgba(1, 113, 45, 0.12)",
              border: "2px solid #D5ED9E",
              borderRadius: "50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              margin: "0 auto 2rem",
              fontSize: "2.25rem",
              color: "#D5ED9E",
            }}
          >
            ✓
          </div>

          <h1
            style={{
              fontFamily: "Poppins, sans-serif",
              fontWeight: 800,
              fontSize: "clamp(2rem, 5vw, 3rem)",
              color: "#fff",
              margin: "0 0 1rem 0",
              letterSpacing: "-0.02em",
              lineHeight: 1.1,
            }}
          >
            Application Received.
          </h1>

          <p
            style={{
              fontFamily: "Poppins, sans-serif",
              fontSize: "1.1rem",
              color: "rgba(255,255,255,0.7)",
              lineHeight: 1.65,
              margin: "0 0 0.75rem 0",
            }}
          >
            Steve will reach out to you within 24 hours. Check your email for a confirmation.
          </p>

          <p
            style={{
              fontFamily: "Poppins, sans-serif",
              fontSize: "1rem",
              color: "rgba(255,255,255,0.55)",
              lineHeight: 1.65,
              margin: "0 0 2.5rem 0",
            }}
          >
            In the meantime, if you have not watched the free training yet, it covers everything about the program in detail.
          </p>

          <Link
            href="/watch"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.5rem",
              padding: "0.875rem 2rem",
              border: "2px solid rgba(255,255,255,0.5)",
              color: "#fff",
              fontFamily: "Poppins, sans-serif",
              fontWeight: 700,
              fontSize: "0.95rem",
              textDecoration: "none",
              background: "transparent",
              letterSpacing: "0.01em",
            }}
          >
            Watch the Free Training →
          </Link>
        </div>
      </section>
    </>
  );
}
