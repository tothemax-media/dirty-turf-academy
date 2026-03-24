"use client";
import { useState } from "react";

interface OptInFormProps {
  id?: string;
  dark?: boolean;
}

export default function OptInForm({ id, dark }: OptInFormProps) {
  const [form, setForm] = useState({ firstName: "", email: "" });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [touched, setTouched] = useState({ firstName: false, email: false });

  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    console.log("Opt-in form submitted:", form);
    // TODO: POST to GoHighLevel webhook or email provider API
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 800);
  };

  if (submitted) {
    return (
      <div style={{
        background: dark ? "rgba(213,237,158,0.08)" : "#E8F5EF",
        border: dark ? "1px solid rgba(213,237,158,0.2)" : "1px solid #D5ED9E",
        borderRadius: "16px",
        padding: "2rem",
        textAlign: "center",
      }}>
        <div style={{
          width: "48px",
          height: "48px",
          borderRadius: "50%",
          background: "#01712D",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          margin: "0 auto 1rem",
        }}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>
        <p style={{ fontWeight: 700, fontSize: "1.1rem", color: dark ? "#D5ED9E" : "#01712D", margin: "0 0 0.5rem 0" }}>
          Check your inbox!
        </p>
        <p style={{ fontSize: "0.9rem", color: dark ? "rgba(255,255,255,0.6)" : "#015E25", margin: 0 }}>
          The Blueprint is on its way to {form.email}.
        </p>
      </div>
    );
  }

  return (
    <form id={id} onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
      {/* First Name */}
      <div style={{ position: "relative" }}>
        <input
          type="text"
          placeholder="First Name"
          value={form.firstName}
          onChange={(e) => setForm((p) => ({ ...p, firstName: e.target.value }))}
          onBlur={() => setTouched((t) => ({ ...t, firstName: true }))}
          required
          className={dark ? "dt-input-dark" : "dt-input"}
          style={touched.firstName && form.firstName ? { borderColor: dark ? "#D5ED9E" : "#01712D" } : {}}
        />
        {touched.firstName && form.firstName && (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={dark ? "#D5ED9E" : "#01712D"} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" style={{ position: "absolute", right: "14px", top: "50%", transform: "translateY(-50%)" }}>
            <polyline points="20 6 9 17 4 12" />
          </svg>
        )}
      </div>

      {/* Email */}
      <div style={{ position: "relative" }}>
        <input
          type="email"
          placeholder="Email Address"
          value={form.email}
          onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
          onBlur={() => setTouched((t) => ({ ...t, email: true }))}
          required
          className={dark ? "dt-input-dark" : "dt-input"}
          style={
            touched.email && form.email
              ? { borderColor: emailValid ? (dark ? "#D5ED9E" : "#01712D") : "#dc3545" }
              : {}
          }
          aria-invalid={touched.email && form.email ? !emailValid : undefined}
        />
        {touched.email && form.email && emailValid && (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={dark ? "#D5ED9E" : "#01712D"} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" style={{ position: "absolute", right: "14px", top: "50%", transform: "translateY(-50%)" }}>
            <polyline points="20 6 9 17 4 12" />
          </svg>
        )}
        {touched.email && form.email && !emailValid && (
          <p style={{ fontSize: "0.75rem", color: "#dc3545", margin: "4px 0 0 0" }}>
            Please enter a valid email address
          </p>
        )}
      </div>

      <button
        type="submit"
        className="dt-btn-orange"
        disabled={loading}
        style={{
          padding: "1rem",
          fontSize: "1rem",
          width: "100%",
          opacity: loading ? 0.8 : 1,
        }}
      >
        {loading ? (
          <span style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem" }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" style={{ animation: "spin-slow 1s linear infinite" }}>
              <path d="M21 12a9 9 0 1 1-6.219-8.56" />
            </svg>
            Sending...
          </span>
        ) : (
          "Send Me the Blueprint"
        )}
      </button>
    </form>
  );
}
