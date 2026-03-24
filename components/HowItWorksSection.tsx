"use client";
import AnimatedSection from "./AnimatedSection";

const steps = [
  {
    num: "01",
    title: "Enter Your Email",
    body: "Drop your name and email below. Takes 10 seconds.",
  },
  {
    num: "02",
    title: "Check Your Inbox",
    body: "The Blueprint lands in your inbox instantly. No waiting.",
  },
  {
    num: "03",
    title: "Start Building",
    body: "Follow the playbook step by step and launch your turf cleaning business.",
  },
];

export default function HowItWorksSection() {
  return (
    <section style={{ background: "#fff", padding: "5.5rem 1.5rem" }}>
      <div style={{ maxWidth: "900px", margin: "0 auto" }}>
        <AnimatedSection>
          <div style={{ textAlign: "center", marginBottom: "3.5rem" }}>
            <p style={{
              fontWeight: 600,
              fontSize: "0.8rem",
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              color: "#FF9002",
              margin: "0 0 0.75rem 0",
            }}>
              How It Works
            </p>
            <h2 style={{
              fontWeight: 800,
              fontSize: "clamp(1.75rem, 4.5vw, 2.5rem)",
              color: "#01712D",
              margin: 0,
              letterSpacing: "-0.02em",
            }}>
              3 Simple Steps
            </h2>
          </div>
        </AnimatedSection>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "2rem",
          position: "relative",
        }}>
          {/* Connector line */}
          <div style={{
            position: "absolute",
            top: "44px",
            left: "calc(16.66% + 24px)",
            right: "calc(16.66% + 24px)",
            height: "2px",
            background: "linear-gradient(90deg, #D5ED9E, #FF9002, #D5ED9E)",
            zIndex: 0,
          }} />

          {steps.map((step, i) => (
            <AnimatedSection key={step.num} delay={i * 150}>
              <div style={{
                textAlign: "center",
                position: "relative",
                zIndex: 1,
              }}>
                {/* Number circle */}
                <div style={{
                  width: "88px",
                  height: "88px",
                  borderRadius: "50%",
                  background: i === 2
                    ? "linear-gradient(135deg, #FF9002 0%, #e6820a 100%)"
                    : "linear-gradient(135deg, #01712D 0%, #006528 100%)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  margin: "0 auto 1.25rem",
                  boxShadow: i === 2
                    ? "0 4px 20px rgba(255,144,2,0.3)"
                    : "0 4px 20px rgba(1,113,45,0.2)",
                }}>
                  <span style={{
                    fontFamily: "'Outfit', sans-serif",
                    fontWeight: 800,
                    fontSize: "1.75rem",
                    color: "#fff",
                  }}>
                    {step.num}
                  </span>
                </div>

                <h3 style={{
                  fontWeight: 700,
                  fontSize: "1.05rem",
                  color: "#01712D",
                  margin: "0 0 0.5rem 0",
                }}>
                  {step.title}
                </h3>
                <p style={{
                  fontSize: "0.875rem",
                  color: "#777",
                  lineHeight: 1.6,
                  margin: 0,
                }}>
                  {step.body}
                </p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
