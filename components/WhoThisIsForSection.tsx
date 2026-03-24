"use client";
import AnimatedSection from "./AnimatedSection";

const forYou = [
  "You want to build a real, profitable business",
  "You're willing to put in the work to grow",
  "You want a proven system — not guesswork",
  "You're ready to serve your local community",
  "You want to learn from operators who've done it",
];

const notForYou = [
  "You're looking for get-rich-quick schemes",
  "You don't want to do any actual work",
  "You expect overnight results with zero effort",
  "You're not serious about starting a business",
  "You think you already know everything",
];

export default function WhoThisIsForSection() {
  return (
    <section style={{ background: "#F4FAEE", padding: "5.5rem 1.5rem" }}>
      <div style={{ maxWidth: "900px", margin: "0 auto" }}>
        <AnimatedSection>
          <div style={{ textAlign: "center", marginBottom: "3rem" }}>
            <p style={{
              fontWeight: 600,
              fontSize: "0.8rem",
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              color: "#FF9002",
              margin: "0 0 0.75rem 0",
            }}>
              Is This For You?
            </p>
            <h2 style={{
              fontWeight: 800,
              fontSize: "clamp(1.75rem, 4.5vw, 2.5rem)",
              color: "#01712D",
              margin: 0,
              letterSpacing: "-0.02em",
            }}>
              Who This Blueprint Is For
            </h2>
          </div>
        </AnimatedSection>

        <div style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "1.5rem",
        }} className="feature-grid">
          {/* FOR YOU */}
          <AnimatedSection delay={0}>
            <div style={{
              background: "#fff",
              borderRadius: "20px",
              padding: "2rem",
              border: "2px solid #D5ED9E",
            }}>
              <div style={{
                display: "flex",
                alignItems: "center",
                gap: "0.5rem",
                marginBottom: "1.5rem",
              }}>
                <div style={{
                  width: "36px",
                  height: "36px",
                  borderRadius: "50%",
                  background: "#01712D",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
                <h3 style={{
                  fontWeight: 700,
                  fontSize: "1.1rem",
                  color: "#01712D",
                  margin: 0,
                }}>
                  This is for you if...
                </h3>
              </div>
              <ul style={{
                listStyle: "none",
                padding: 0,
                margin: 0,
                display: "flex",
                flexDirection: "column",
                gap: "0.875rem",
              }}>
                {forYou.map((item) => (
                  <li key={item} style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "0.6rem",
                  }}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#01712D" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0, marginTop: "2px" }}>
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    <span style={{
                      fontSize: "0.9rem",
                      color: "#444",
                      lineHeight: 1.5,
                    }}>
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </AnimatedSection>

          {/* NOT FOR YOU */}
          <AnimatedSection delay={150}>
            <div style={{
              background: "#fff",
              borderRadius: "20px",
              padding: "2rem",
              border: "2px solid #f0d0d0",
            }}>
              <div style={{
                display: "flex",
                alignItems: "center",
                gap: "0.5rem",
                marginBottom: "1.5rem",
              }}>
                <div style={{
                  width: "36px",
                  height: "36px",
                  borderRadius: "50%",
                  background: "#dc3545",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                </div>
                <h3 style={{
                  fontWeight: 700,
                  fontSize: "1.1rem",
                  color: "#dc3545",
                  margin: 0,
                }}>
                  This is NOT for you if...
                </h3>
              </div>
              <ul style={{
                listStyle: "none",
                padding: 0,
                margin: 0,
                display: "flex",
                flexDirection: "column",
                gap: "0.875rem",
              }}>
                {notForYou.map((item) => (
                  <li key={item} style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "0.6rem",
                  }}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#dc3545" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0, marginTop: "2px" }}>
                      <line x1="18" y1="6" x2="6" y2="18" />
                      <line x1="6" y1="6" x2="18" y2="18" />
                    </svg>
                    <span style={{
                      fontSize: "0.9rem",
                      color: "#444",
                      lineHeight: 1.5,
                    }}>
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
