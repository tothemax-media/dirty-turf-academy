import type { Metadata } from "next";
import Link from "next/link";
import MinimalHeader from "@/components/MinimalHeader";
import SectionLabel from "@/components/SectionLabel";
import TestimonialCard from "@/components/TestimonialCard";

export const metadata: Metadata = {
  title: "You're In - Dirty Turf Academy",
  description: "The Blueprint is on its way. Watch the free training while you wait.",
};

export default function ThankYouPage() {
  return (
    <>
      <MinimalHeader />

      {/* ===== SECTION 1: Confirmation ===== */}
      <section style={{ background: "#01712D", padding: "5rem 1.5rem", textAlign: "center" }}>
        <div style={{ maxWidth: "600px", margin: "0 auto" }}>
          {/* Checkmark */}
          <div
            style={{
              width: "72px",
              height: "72px",
              background: "rgba(1, 113, 45, 0.15)",
              border: "2px solid #D5ED9E",
              borderRadius: "50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              margin: "0 auto 1.75rem",
              fontSize: "2rem",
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
              lineHeight: 1.15,
            }}
          >
            You&apos;re in. Check your inbox.
          </h1>

          <p
            style={{
              fontFamily: "Poppins, sans-serif",
              fontSize: "1.1rem",
              color: "rgba(255,255,255,0.7)",
              lineHeight: 1.65,
              margin: 0,
            }}
          >
            The Dirty Turf Business Blueprint is on its way to your email. While you wait - watch the free training below.
          </p>
        </div>
      </section>

      {/* ===== SECTION 2: Next step ===== */}
      <section style={{ background: "#F4FAEE", padding: "5rem 1.5rem" }}>
        <div style={{ maxWidth: "700px", margin: "0 auto", textAlign: "center" }}>
          <SectionLabel>Next Step</SectionLabel>
          <h2
            style={{
              fontFamily: "Poppins, sans-serif",
              fontWeight: 800,
              fontSize: "clamp(1.6rem, 4vw, 2.5rem)",
              color: "#01712D",
              margin: "0 0 1rem 0",
              letterSpacing: "-0.02em",
              lineHeight: 1.2,
            }}
          >
            Watch: How We Built the #1 Turf Cleaning Company in Arizona
          </h2>
          <p
            style={{
              fontFamily: "Poppins, sans-serif",
              fontSize: "1rem",
              color: "#666666",
              lineHeight: 1.7,
              margin: "0 0 2rem 0",
            }}
          >
            In this free training, Steve walks through exactly how Dirty Turf grew from a single van to the largest operation in the state - and how the Dirty Turf Academy teaches you to copy that model in your own market.
          </p>

          {/* Video placeholder */}
          <div
            className="video-placeholder"
            style={{
              width: "100%",
              aspectRatio: "16/9",
              marginBottom: "1.75rem",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: "1rem",
              background: "#01712D",
              border: "2px solid #015E25",
              cursor: "pointer",
            }}
          >
            {/* Play button */}
            <div
              style={{
                width: "64px",
                height: "64px",
                background: "#FF9002",
                borderRadius: "50%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <span style={{ color: "#fff", fontSize: "1.5rem", marginLeft: "4px" }}>▶</span>
            </div>
            <p style={{ fontFamily: "Poppins, sans-serif", fontWeight: 600, fontSize: "0.875rem", color: "rgba(255,255,255,0.7)", margin: 0, letterSpacing: "0.05em", textTransform: "uppercase" }}>
              Free Training Video
            </p>
          </div>

          <Link
            href="/watch"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.5rem",
              padding: "1rem 2rem",
              background: "#FF9002",
              color: "#fff",
              fontFamily: "Poppins, sans-serif",
              fontWeight: 700,
              fontSize: "1rem",
              textDecoration: "none",
              letterSpacing: "0.01em",
            }}
          >
            Watch the Free Training →
          </Link>
        </div>
      </section>

      {/* ===== SECTION 3: Testimonials ===== */}
      <section style={{ background: "#015E25", padding: "5rem 1.5rem" }}>
        <div style={{ maxWidth: "900px", margin: "0 auto" }}>
          <h2
            style={{
              fontFamily: "Poppins, sans-serif",
              fontWeight: 800,
              fontSize: "clamp(1.5rem, 3.5vw, 2rem)",
              color: "#fff",
              margin: "0 0 2.5rem 0",
              letterSpacing: "-0.02em",
              textAlign: "center",
            }}
          >
            Already Trusted by Operators Across the Country
          </h2>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "1.5rem" }}>
            {/* TODO: Replace with real testimonials */}
            <TestimonialCard
              quote="I had zero experience in turf cleaning. After going through the Blueprint and then the Academy, I had my first client within 3 weeks. The system works."
              name="[Testimonial Name]"
              location="Phoenix, AZ"
              light
            />
            <TestimonialCard
              quote="The equipment list alone saved me from making a $4,000 mistake. I bought exactly what I needed and nothing extra."
              name="[Testimonial Name]"
              location="Las Vegas, NV"
              light
            />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ background: "#01712D", padding: "1.5rem", textAlign: "center" }}>
        <p style={{ fontFamily: "Poppins, sans-serif", fontSize: "0.8rem", color: "rgba(255,255,255,0.35)", margin: 0 }}>
          &copy; {new Date().getFullYear()} Dirty Turf Academy. All rights reserved.
        </p>
      </footer>
    </>
  );
}
