"use client";
import { useState } from "react";
import SiteHeader from "@/components/SiteHeader";

// TODO: Connect form to Stripe and GoHighLevel
// TODO: Insert Stripe Elements for payment processing

const tier1Features = [
  "Full Turf Cleaning Mastery Course",
  "Dirty Turf Certification",
  "Equipment Reference Guide",
  "Cleaning Products Guide",
  "Digital Toolkit Access",
];

export default function CheckoutPage() {
  const [form, setForm] = useState({ fullName: "", email: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Checkout form submitted:", form);
    // TODO: Integrate with Stripe payment processing
    // TODO: On success, POST enrollment to GoHighLevel
    setSubmitted(true);
  };

  const labelStyle: React.CSSProperties = {
    display: "block",
    fontFamily: "Poppins, sans-serif",
    fontWeight: 600,
    fontSize: "0.75rem",
    letterSpacing: "0.08em",
    textTransform: "uppercase",
    color: "#01712D",
    marginBottom: "0.5rem",
  };

  return (
    <>
      <SiteHeader />

      <section style={{ background: "#F4FAEE", padding: "3.5rem 1.5rem", minHeight: "calc(100vh - 72px)" }}>
        <div style={{ maxWidth: "1020px", margin: "0 auto" }}>
          <div className="checkout-grid" style={{
            display: "grid",
            gridTemplateColumns: "1fr 1.15fr",
            gap: "2.5rem",
            alignItems: "start",
          }}>

            {/* ===== LEFT: Order Summary ===== */}
            <div>
              {/* Dark order card */}
              <div className="grain" style={{
                background: "linear-gradient(160deg, #0b1610 0%, #0d2015 100%)",
                padding: "2.25rem",
                marginBottom: "1.25rem",
                border: "1px solid rgba(213,237,158,0.1)",
              }}>
                <div style={{ marginBottom: "1.5rem" }}>
                  <span style={{
                    display: "inline-block",
                    fontWeight: 700,
                    fontSize: "0.62rem",
                    letterSpacing: "0.18em",
                    textTransform: "uppercase",
                    color: "#D5ED9E",
                    border: "1px solid rgba(213,237,158,0.25)",
                    padding: "0.3rem 0.75rem",
                    marginBottom: "1rem",
                  }}>
                    Tier 1
                  </span>
                  <h2 style={{
                    fontWeight: 900,
                    fontSize: "2rem",
                    color: "#fff",
                    margin: "0 0 0.25rem 0",
                    letterSpacing: "-0.04em",
                    lineHeight: 1,
                  }}>
                    The Foundation
                  </h2>
                  <p style={{ fontSize: "0.875rem", color: "rgba(255,255,255,0.45)", margin: 0 }}>
                    Knowledge + Certification
                  </p>
                </div>

                <div style={{ borderTop: "1px solid rgba(213,237,158,0.1)", paddingTop: "1.25rem", marginBottom: "1.75rem" }}>
                  <p style={{
                    fontWeight: 900,
                    fontSize: "2.5rem",
                    color: "#fff",
                    margin: 0,
                    letterSpacing: "-0.05em",
                    lineHeight: 1,
                  }}>
                    [Price TBD]
                  </p>
                </div>

                <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                  {tier1Features.map((f) => (
                    <li key={f} style={{ display: "flex", alignItems: "flex-start", gap: "0.75rem" }}>
                      <span style={{ color: "#D5ED9E", flexShrink: 0, fontSize: "0.875rem", marginTop: "1px", fontWeight: 700 }}>✓</span>
                      <span style={{ fontSize: "0.875rem", color: "rgba(255,255,255,0.75)", lineHeight: 1.5 }}>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Trust badges */}
              <div style={{
                display: "grid",
                gridTemplateColumns: "repeat(3, 1fr)",
                gap: "1px",
                background: "#e4e4e4",
                border: "1px solid #e4e4e4",
              }}>
                {[
                  { icon: "🔒", label: "Secure Checkout" },
                  { icon: "⚡", label: "Instant Access" },
                  { icon: "✓", label: "30-Day Guarantee" },
                ].map((badge) => (
                  <div key={badge.label} style={{ background: "#fff", padding: "1.125rem 0.75rem", textAlign: "center" }}>
                    <span style={{ fontSize: "1.25rem", display: "block", marginBottom: "0.375rem" }}>{badge.icon}</span>
                    <p style={{ fontWeight: 600, fontSize: "0.72rem", color: "#01712D", margin: 0, lineHeight: 1.3 }}>
                      {badge.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* ===== RIGHT: Checkout Form ===== */}
            <div style={{ background: "#fff", border: "1px solid #e4e4e4", padding: "2.25rem", boxShadow: "0 4px 20px rgba(0,0,0,0.06)" }}>
              <p style={{ fontWeight: 700, fontSize: "0.65rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#015E25", margin: "0 0 0.5rem 0" }}>
                Complete Your Enrollment
              </p>
              <h2 style={{
                fontWeight: 900,
                fontSize: "1.75rem",
                color: "#111",
                margin: "0 0 2rem 0",
                letterSpacing: "-0.03em",
              }}>
                Your Information
              </h2>

              {submitted ? (
                <div style={{ background: "#E8F5EF", border: "1px solid #D5ED9E", padding: "1.75rem", textAlign: "center" }}>
                  <p style={{ fontWeight: 700, fontSize: "1.1rem", color: "#01712D", margin: "0 0 0.5rem 0" }}>
                    Enrollment Complete!
                  </p>
                  <p style={{ fontSize: "0.9rem", color: "#015E25", margin: 0 }}>
                    Check your inbox for access instructions.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
                  <div>
                    <label style={labelStyle} htmlFor="fullName">Full Name *</label>
                    <input
                      id="fullName" name="fullName" type="text" required
                      placeholder="Your full name"
                      value={form.fullName} onChange={handleChange}
                      className="dt-input"
                    />
                  </div>

                  <div>
                    <label style={labelStyle} htmlFor="email">Email *</label>
                    <input
                      id="email" name="email" type="email" required
                      placeholder="your@email.com"
                      value={form.email} onChange={handleChange}
                      className="dt-input"
                    />
                  </div>

                  {/* Stripe placeholder */}
                  <div>
                    <label style={labelStyle}>Payment Information *</label>
                    <div style={{
                      border: "1.5px solid #D5E8D5",
                      padding: "1.25rem",
                      background: "#fafafa",
                      minHeight: "80px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: "0.5rem",
                    }}>
                      {/* TODO: Insert Stripe Elements here */}
                      <span style={{ fontSize: "1rem" }}>🔒</span>
                      <p style={{ fontSize: "0.85rem", color: "#999", margin: 0, textAlign: "center", lineHeight: 1.5 }}>
                        Secure payment powered by Stripe
                        <br />
                        <span style={{ fontSize: "0.75rem", color: "#bbb" }}>(Payment element loads here)</span>
                      </p>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="dt-btn-orange"
                    style={{
                      padding: "1.125rem",
                      fontSize: "1rem",
                      letterSpacing: "0.02em",
                      width: "100%",
                      marginTop: "0.25rem",
                    }}
                  >
                    Complete My Enrollment
                  </button>

                  <p style={{ fontSize: "0.78rem", color: "#aaa", textAlign: "center", margin: 0, lineHeight: 1.5 }}>
                    You will receive immediate access to the full course and certification program.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ background: "#0b1610", padding: "2rem 1.5rem", textAlign: "center" }}>
        <p style={{ fontSize: "0.8rem", color: "rgba(255,255,255,0.2)", margin: 0 }}>
          &copy; {new Date().getFullYear()} Dirty Turf Academy. All rights reserved.
        </p>
      </footer>
    </>
  );
}
