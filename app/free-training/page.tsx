"use client";
import { useState } from "react";
import MinimalHeader from "@/components/MinimalHeader";
import AnimatedSection from "@/components/AnimatedSection";
import CountUpStat from "@/components/CountUpStat";
import StarRating from "@/components/StarRating";
import CheckIcon from "@/components/CheckIcon";
import OptInForm from "@/components/OptInForm";
import TrustBadges from "@/components/TrustBadges";
import StickyCTABar from "@/components/StickyCTABar";
import SocialProofToast from "@/components/SocialProofToast";
import HowItWorksSection from "@/components/HowItWorksSection";
import WhoThisIsForSection from "@/components/WhoThisIsForSection";

/* =============================================
   DIRTY TURF ACADEMY — FREE TRAINING PAGE
   ============================================= */

export default function FreeTrainingPage() {
  return (
    <>
      <MinimalHeader />
      <HeroSection />
      <AuthorityStrip />
      <WhatsInsideSection />
      <HowItWorksSection />
      <WhoThisIsForSection />
      <TestimonialsSection />
      <AuthoritySection />
      <BlueprintFormSection />
      <FAQSection />
      <FinalCTASection />
      <Footer />

      {/* Conversion overlays */}
      <StickyCTABar />
      <SocialProofToast />
    </>
  );
}

/* ===== HERO ===== */
function HeroSection() {
  return (
    <section style={{
      background: "#F4FAEE",
      padding: "3.5rem 1.5rem 3.5rem",
      position: "relative",
      overflow: "hidden",
    }}>
      {/* Decorative shapes */}
      <div className="deco-circle" style={{
        width: "300px", height: "300px",
        background: "radial-gradient(circle, rgba(1,113,45,0.06) 0%, transparent 70%)",
        top: "-80px", right: "-80px",
      }} />
      <div className="deco-circle" style={{
        width: "200px", height: "200px",
        background: "radial-gradient(circle, rgba(255,144,2,0.05) 0%, transparent 70%)",
        bottom: "40px", left: "-60px",
      }} />

      <div className="hero-grid" style={{
        maxWidth: "1100px",
        margin: "0 auto",
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: "4rem",
        alignItems: "center",
        position: "relative",
        zIndex: 1,
      }}>
        {/* Left - Text */}
        <div className="hero-text" style={{ display: "flex", flexDirection: "column", alignItems: "flex-start" }}>
          <div className="animate-fade-up" style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "0.5rem",
            background: "rgba(1,113,45,0.08)",
            borderRadius: "100px",
            padding: "0.4rem 1rem",
            marginBottom: "1.5rem",
          }}>
            <StarRating count={5} />
            <span style={{ fontSize: "0.8rem", fontWeight: 600, color: "#01712D" }}>Free Download</span>
          </div>

          <h1 className="animate-fade-up delay-1" style={{
            fontFamily: "'Poppins', sans-serif",
            fontWeight: 800,
            fontSize: "clamp(2rem, 5vw, 3.25rem)",
            color: "#01712D",
            margin: "0 0 1rem 0",
            lineHeight: 1.15,
            letterSpacing: "-0.02em",
          }}>
            The Turf Cleaning{" "}
            <span style={{ color: "#FF9002" }}>Business Blueprint</span>
          </h1>

          <p className="animate-fade-up delay-2" style={{
            fontSize: "1.05rem",
            color: "#555",
            lineHeight: 1.7,
            margin: "0 0 1.75rem 0",
          }}>
            The exact playbook we used to build the largest turf cleaning operation in Arizona &mdash; now yours for free.
          </p>

          <ul className="animate-fade-up delay-3" style={{
            listStyle: "none", padding: 0, margin: "0 0 2rem 0",
            display: "flex", flexDirection: "column", gap: "0.75rem",
          }}>
            {[
              "How to start a turf cleaning business from scratch",
              "The equipment you actually need (and what to skip)",
              "How to land your first 5 clients in 30 days",
            ].map((item) => (
              <li key={item} style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                <CheckIcon />
                <span style={{ fontSize: "0.95rem", color: "#333", lineHeight: 1.5, fontWeight: 500 }}>{item}</span>
              </li>
            ))}
          </ul>

          <a
            href="#get-blueprint"
            className="dt-btn-orange dt-btn-pulse dt-btn-orange-full"
            style={{
              padding: "16px 40px",
              fontSize: "1.1rem",
              fontWeight: 700,
              textDecoration: "none",
            }}
          >
            Get My Free Blueprint
          </a>

          <TrustBadges />
        </div>

        {/* Right - Stats Card */}
        <div className="animate-fade-up delay-2 hero-stats-card" style={{
          background: "linear-gradient(180deg, #01712D 0%, #006528 100%)",
          borderRadius: "24px",
          padding: "2.5rem",
          color: "#fff",
          position: "relative",
          overflow: "hidden",
          boxShadow: "0 24px 48px rgba(1,113,45,0.25)",
        }}>
          <div className="deco-circle" style={{
            width: "120px", height: "120px",
            background: "rgba(213,237,158,0.08)",
            top: "-40px", right: "-40px",
          }} />
          <div className="deco-circle" style={{
            width: "80px", height: "80px",
            background: "rgba(255,144,2,0.1)",
            bottom: "-30px", left: "-30px",
          }} />

          <div style={{ position: "relative", zIndex: 1 }}>
            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "1.5rem" }}>
              <StarRating count={5} />
              <span style={{ fontSize: "0.8rem", color: "rgba(255,255,255,0.7)" }}>800+ 5-Star Reviews</span>
            </div>

            <CountUpStat
              value="7,800+"
              label="Arizona Homeowners & Businesses Trust Dirty Turf"
              valueStyle={{
                fontFamily: "'Outfit', sans-serif",
                fontSize: "3.5rem",
                fontWeight: 800,
                color: "#D5ED9E",
                margin: "0 0 0.25rem 0",
                lineHeight: 1,
              }}
              labelStyle={{
                fontSize: "0.9rem",
                color: "rgba(255,255,255,0.65)",
                margin: "0 0 2rem 0",
                fontWeight: 500,
              }}
            />

            <div style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "1.25rem",
              borderTop: "1px solid rgba(255,255,255,0.1)",
              paddingTop: "1.5rem",
            }}>
              {[
                { value: "37K", label: "Jobs Completed" },
                { value: "200K", label: "SQFT Cleaned / Month" },
                { value: "30+", label: "Years Experience" },
                { value: "#1", label: "In Arizona" },
              ].map((stat) => (
                <CountUpStat
                  key={stat.label}
                  value={stat.value}
                  label={stat.label}
                  duration={2200}
                  valueStyle={{
                    fontFamily: "'Outfit', sans-serif",
                    fontWeight: 800,
                    fontSize: "1.75rem",
                    color: "#D5ED9E",
                    margin: "0 0 0.15rem 0",
                    lineHeight: 1,
                  }}
                  labelStyle={{
                    fontSize: "0.75rem",
                    color: "rgba(255,255,255,0.5)",
                    margin: 0,
                    fontWeight: 500,
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ===== AUTHORITY STRIP ===== */
function AuthorityStrip() {
  return (
    <section style={{
      background: "linear-gradient(180deg, #01712D 0%, #006528 100%)",
      padding: "3rem 1.5rem",
    }}>
      <div style={{
        maxWidth: "1000px",
        margin: "0 auto",
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        gap: "2.5rem",
        textAlign: "center",
      }}>
        {[
          { value: "Arizona's #1", label: "Turf Cleaning Company" },
          { value: "50+", label: "Years Combined Experience" },
          { value: "1,000+", label: "Turf Jobs Completed" },
          { value: "AZ & NV", label: "Serving" },
        ].map((stat) => (
          <CountUpStat
            key={stat.label}
            value={stat.value}
            label={stat.label}
            duration={1800}
            valueStyle={{
              fontFamily: "'Outfit', sans-serif",
              fontWeight: 800,
              fontSize: "1.6rem",
              color: "#D5ED9E",
              margin: "0 0 0.2rem 0",
              letterSpacing: "-0.02em",
              textAlign: "center",
            }}
            labelStyle={{
              fontSize: "0.78rem",
              color: "rgba(255,255,255,0.55)",
              margin: 0,
              fontWeight: 500,
              textAlign: "center",
            }}
          />
        ))}
      </div>
    </section>
  );
}

/* ===== WHAT'S INSIDE ===== */
function WhatsInsideSection() {
  const cards = [
    {
      icon: (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
          <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
        </svg>
      ),
      title: "The Business Setup",
      body: "How to structure, register, and position your turf cleaning company from day one.",
    },
    {
      icon: (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
        </svg>
      ),
      title: "The Equipment List",
      body: "Exactly what to buy, what to avoid, and where to source it — with no wasted spend.",
    },
    {
      icon: (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      ),
      title: "Your First 5 Clients",
      body: "The outreach strategy we used to get jobs before we had a single review online.",
    },
  ];

  return (
    <section style={{ background: "#F4FAEE", padding: "5.5rem 1.5rem", position: "relative", overflow: "hidden" }}>
      <div className="deco-circle" style={{
        width: "200px", height: "200px",
        background: "radial-gradient(circle, rgba(255,144,2,0.04) 0%, transparent 70%)",
        top: "20px", left: "-60px",
      }} />

      <div style={{ maxWidth: "1000px", margin: "0 auto", position: "relative", zIndex: 1 }}>
        <AnimatedSection>
          <div style={{ textAlign: "center", marginBottom: "3rem" }}>
            <p style={{
              fontWeight: 600, fontSize: "0.8rem", letterSpacing: "0.12em",
              textTransform: "uppercase", color: "#FF9002", margin: "0 0 0.75rem 0",
            }}>
              Inside the Blueprint
            </p>
            <h2 style={{
              fontWeight: 800, fontSize: "clamp(1.75rem, 4.5vw, 2.75rem)",
              color: "#01712D", margin: "0 0 0.75rem 0", letterSpacing: "-0.02em",
            }}>
              Everything You Need to Start
            </h2>
            <p style={{
              fontSize: "1rem", color: "#666", maxWidth: "600px", margin: "0 auto", lineHeight: 1.6,
            }}>
              We break down the exact system behind Arizona&apos;s #1 turf cleaning company into a simple, actionable guide.
            </p>
          </div>
        </AnimatedSection>

        <div className="feature-grid" style={{
          display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1.5rem",
        }}>
          {cards.map((card, i) => (
            <AnimatedSection key={card.title} delay={i * 150}>
              <div className="dt-card-hover" style={{
                background: "#fff",
                border: "1px solid #e4e4e4",
                borderRadius: "20px",
                padding: "2rem",
                height: "100%",
              }}>
                <div className="dt-icon-box" style={{ marginBottom: "1.25rem" }}>
                  {card.icon}
                </div>
                <h3 style={{ fontWeight: 700, fontSize: "1.1rem", color: "#01712D", margin: "0 0 0.625rem 0" }}>
                  {card.title}
                </h3>
                <p style={{ fontSize: "0.9rem", color: "#666", lineHeight: 1.7, margin: 0 }}>
                  {card.body}
                </p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ===== TESTIMONIALS ===== */
function TestimonialsSection() {
  const testimonials = [
    {
      quote: "The service provided was awesome! The crew were professional and courteous. My turf looks and smells fantastic. Highly recommend!",
      name: "Blair S.",
      location: "Phoenix, AZ",
    },
    {
      quote: "They did a great job on our huge public park and were easy to work with. The turf looks like new and smells nice too.",
      name: "Steve K.",
      location: "Paradise Valley, AZ",
    },
    {
      quote: "30 days and still no smell! Steve explains the process well! The team gave us a call ahead of arrival and were right on time.",
      name: "Jenn D.",
      location: "Gilbert, AZ",
    },
  ];

  return (
    <section style={{ background: "#fff", padding: "5.5rem 1.5rem" }}>
      <div style={{ maxWidth: "1000px", margin: "0 auto" }}>
        <AnimatedSection>
          <div style={{ textAlign: "center", marginBottom: "3rem" }}>
            <p style={{
              fontWeight: 600, fontSize: "0.8rem", letterSpacing: "0.12em",
              textTransform: "uppercase", color: "#FF9002", margin: "0 0 0.75rem 0",
            }}>
              From our Customers
            </p>
            <h2 style={{
              fontWeight: 800, fontSize: "clamp(1.75rem, 4.5vw, 2.5rem)",
              color: "#01712D", margin: 0, letterSpacing: "-0.02em",
            }}>
              Rated 5-Stars by 800+ Customers
            </h2>
          </div>
        </AnimatedSection>

        <div className="feature-grid" style={{
          display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1.5rem",
        }}>
          {testimonials.map((t, i) => (
            <AnimatedSection key={t.name} delay={i * 150}>
              <div style={{
                background: "#F4FAEE",
                borderRadius: "20px",
                padding: "2rem",
                display: "flex",
                flexDirection: "column",
                gap: "1rem",
                height: "100%",
                border: "1px solid rgba(213,237,158,0.4)",
              }}>
                <StarRating count={5} />
                <p style={{
                  fontSize: "0.9rem", color: "#444", lineHeight: 1.7,
                  fontStyle: "italic", margin: 0, flex: 1,
                }}>
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div>
                  <p style={{ fontWeight: 700, fontSize: "0.9rem", color: "#01712D", margin: "0 0 0.15rem 0" }}>
                    {t.name}
                  </p>
                  <p style={{ fontSize: "0.8rem", color: "#888", margin: 0 }}>{t.location}</p>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ===== AUTHORITY (WHO THIS IS FROM) ===== */
function AuthoritySection() {
  return (
    <section className="grain" style={{
      background: "linear-gradient(160deg, #0b1610 0%, #0d2015 55%, #0b1610 100%)",
      padding: "5.5rem 1.5rem",
    }}>
      <div className="authority-grid" style={{
        maxWidth: "1100px", margin: "0 auto",
        display: "grid", gridTemplateColumns: "1fr 1fr",
        gap: "4rem", alignItems: "center",
      }}>
        <AnimatedSection animation="slideRight">
          <div>
            <p style={{
              fontWeight: 600, fontSize: "0.8rem", letterSpacing: "0.12em",
              textTransform: "uppercase", color: "#FF9002", margin: "0 0 0.875rem 0",
            }}>
              Who This Is From
            </p>
            <h2 style={{
              fontWeight: 800, fontSize: "clamp(1.6rem, 3.5vw, 2.5rem)",
              color: "#fff", margin: "0 0 1.25rem 0",
              letterSpacing: "-0.02em", lineHeight: 1.15,
            }}>
              Built by the Team Behind{" "}
              <span style={{ color: "#D5ED9E" }}>Dirty Turf</span>
            </h2>
            <p style={{
              fontSize: "0.975rem", color: "rgba(255,255,255,0.65)",
              lineHeight: 1.8, margin: "0 0 1.5rem 0",
            }}>
              Dirty Turf is the most experienced turf cleaning company in Arizona and one of the largest in the country. This blueprint is not theory &mdash; it is the exact system we run every day, shared for the first time as a free guide for operators who are serious about building a real business.
            </p>
            <ul style={{
              listStyle: "none", padding: 0, margin: 0,
              display: "flex", flexDirection: "column", gap: "0.6rem",
            }}>
              {[
                "Truck-Mounted Deep Cleaning Systems",
                "Turf Expertise You Can Trust",
                "Pet Odor Removal Guaranteed",
                "Satisfaction Guaranteed",
              ].map((item) => (
                <li key={item} style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
                  <CheckIcon />
                  <span style={{ fontSize: "0.9rem", color: "rgba(255,255,255,0.75)", fontWeight: 500 }}>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </AnimatedSection>

        <AnimatedSection animation="slideLeft" delay={200}>
          <div style={{
            display: "grid", gridTemplateColumns: "1fr 1fr",
            gap: "1px", background: "rgba(213,237,158,0.12)",
            borderRadius: "20px", overflow: "hidden",
          }}>
            {[
              { value: "Arizona's #1", label: "Turf Cleaning Company" },
              { value: "AZ & NV", label: "Serving" },
              { value: "50+", label: "Years Combined Experience" },
              { value: "Certified", label: "Professionals" },
            ].map((stat) => (
              <div key={stat.label} style={{ padding: "2rem 1.5rem", background: "rgba(11,22,16,0.95)" }}>
                <CountUpStat
                  value={stat.value}
                  label={stat.label}
                  valueStyle={{
                    fontFamily: "'Outfit', sans-serif",
                    fontWeight: 800,
                    fontSize: "1.5rem",
                    color: "#D5ED9E",
                    margin: "0 0 0.25rem 0",
                    lineHeight: 1,
                  }}
                  labelStyle={{
                    fontSize: "0.78rem",
                    color: "rgba(255,255,255,0.45)",
                    margin: 0,
                    fontWeight: 500,
                  }}
                />
              </div>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}

/* ===== BLUEPRINT FORM ===== */
function BlueprintFormSection() {
  return (
    <section id="get-blueprint" style={{
      background: "#F4FAEE", padding: "5.5rem 1.5rem",
      position: "relative", overflow: "hidden",
    }}>
      <div className="deco-circle" style={{
        width: "400px", height: "400px",
        background: "radial-gradient(circle, rgba(1,113,45,0.04) 0%, transparent 60%)",
        top: "-100px", right: "-100px",
      }} />

      <div style={{ maxWidth: "540px", margin: "0 auto", textAlign: "center", position: "relative", zIndex: 1 }}>
        <AnimatedSection>
          <p style={{
            fontWeight: 600, fontSize: "0.8rem", letterSpacing: "0.12em",
            textTransform: "uppercase", color: "#FF9002", margin: "0 0 0.75rem 0",
          }}>
            Free Download
          </p>
          <h2 style={{
            fontWeight: 800, fontSize: "clamp(1.75rem, 4.5vw, 2.75rem)",
            color: "#01712D", margin: "0 0 0.75rem 0",
            letterSpacing: "-0.02em", lineHeight: 1.15,
          }}>
            Get the Blueprint.{" "}
            <span style={{ color: "#FF9002" }}>Start This Week.</span>
          </h2>
          <p style={{ fontSize: "1rem", color: "#666", margin: "0 0 0.5rem 0", lineHeight: 1.6 }}>
            Free. No strings attached. Just the playbook.
          </p>

          {/* Download counter */}
          <p style={{
            fontSize: "0.85rem", color: "#01712D", fontWeight: 600,
            margin: "0 0 2rem 0",
            display: "inline-flex", alignItems: "center", gap: "0.4rem",
          }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#01712D" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
              <circle cx="9" cy="7" r="4" />
              <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
              <path d="M16 3.13a4 4 0 0 1 0 7.75" />
            </svg>
            2,400+ operators have downloaded
          </p>
        </AnimatedSection>

        <AnimatedSection delay={150}>
          <div style={{
            background: "#fff",
            borderRadius: "24px",
            padding: "2.5rem 2rem",
            boxShadow: "0 8px 32px rgba(0,0,0,0.06), 0 0 0 1px rgba(0,0,0,0.03)",
          }}>
            <OptInForm id="blueprint-form" />
            <TrustBadges />
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}

/* ===== FAQ ===== */
function FAQSection() {
  const faqs = [
    {
      q: "Who is this blueprint for?",
      a: "Anyone interested in starting a turf cleaning business. Whether you're brand new to the industry or looking to add turf cleaning as a service line, this guide gives you the foundation.",
    },
    {
      q: "Is this really free?",
      a: "Yes, 100% free. No credit card required. We share this because we believe in growing the industry the right way.",
    },
    {
      q: "How is this different from YouTube videos?",
      a: "This is the actual system behind a real company doing real volume. It's not theory — it's the exact playbook we use every day at Dirty Turf.",
    },
    {
      q: "Do I need experience to get started?",
      a: "No prior turf cleaning experience is needed. The blueprint walks you through everything from business setup to landing your first clients.",
    },
    {
      q: "What equipment do I need?",
      a: "The blueprint includes a complete equipment list with what to buy, what to skip, and where to source everything — so you don't waste money on gear you don't need.",
    },
  ];

  return (
    <section style={{ background: "#fff", padding: "5.5rem 1.5rem" }}>
      <div style={{ maxWidth: "700px", margin: "0 auto" }}>
        <AnimatedSection>
          <div style={{ textAlign: "center", marginBottom: "3rem" }}>
            <p style={{
              fontWeight: 600, fontSize: "0.8rem", letterSpacing: "0.12em",
              textTransform: "uppercase", color: "#FF9002", margin: "0 0 0.75rem 0",
            }}>
              Frequently Asked Questions
            </p>
            <h2 style={{
              fontWeight: 800, fontSize: "clamp(1.75rem, 4.5vw, 2.25rem)",
              color: "#01712D", margin: 0, letterSpacing: "-0.02em",
            }}>
              Got Questions? We&apos;ve Got Answers
            </h2>
          </div>
        </AnimatedSection>

        <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
          {faqs.map((faq, i) => (
            <AnimatedSection key={faq.q} delay={i * 80}>
              <FAQItem question={faq.q} answer={faq.a} />
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}

function FAQItem({ question, answer }: { question: string; answer: string }) {
  const [open, setOpen] = useState(false);

  return (
    <div style={{
      background: "#F4FAEE",
      borderRadius: "16px",
      overflow: "hidden",
      transition: "box-shadow 0.3s",
      boxShadow: open ? "0 4px 16px rgba(0,0,0,0.06)" : "none",
      border: open ? "1px solid rgba(1,113,45,0.1)" : "1px solid transparent",
    }}>
      <button
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        style={{
          width: "100%", padding: "1.25rem 1.5rem",
          background: "none", border: "none", cursor: "pointer",
          display: "flex", alignItems: "center",
          justifyContent: "space-between", gap: "1rem",
          fontFamily: "'Poppins', sans-serif",
          fontWeight: 600, fontSize: "0.95rem",
          color: "#01712D", textAlign: "left",
        }}
      >
        <span>{question}</span>
        <span style={{
          fontSize: "1.25rem", fontWeight: 700, color: "#FF9002",
          transition: "transform 0.3s", transform: open ? "rotate(45deg)" : "rotate(0)",
          flexShrink: 0,
        }}>+</span>
      </button>
      <div
        role="region"
        style={{
          maxHeight: open ? "300px" : "0",
          overflow: "hidden",
          transition: "max-height 0.3s ease",
        }}
      >
        <p style={{
          padding: "0 1.5rem 1.25rem", fontSize: "0.9rem",
          color: "#666", lineHeight: 1.7, margin: 0,
        }}>
          {answer}
        </p>
      </div>
    </div>
  );
}

/* ===== FINAL CTA ===== */
function FinalCTASection() {
  return (
    <section style={{
      background: "linear-gradient(180deg, #01712D 0%, #006528 100%)",
      padding: "4.5rem 1.5rem",
      textAlign: "center",
      position: "relative",
      overflow: "hidden",
    }}>
      <div className="deco-circle" style={{
        width: "300px", height: "300px",
        background: "radial-gradient(circle, rgba(213,237,158,0.06) 0%, transparent 70%)",
        top: "-100px", left: "-100px",
      }} />
      <div className="deco-circle" style={{
        width: "200px", height: "200px",
        background: "radial-gradient(circle, rgba(255,144,2,0.08) 0%, transparent 70%)",
        bottom: "-50px", right: "-50px",
      }} />

      <AnimatedSection>
        <div style={{ maxWidth: "600px", margin: "0 auto", position: "relative", zIndex: 1 }}>
          <h2 style={{
            fontWeight: 800, fontSize: "clamp(1.5rem, 4vw, 2.25rem)",
            color: "#fff", margin: "0 0 1rem 0", lineHeight: 1.2,
          }}>
            Ready to Start Your Turf Cleaning Business?
          </h2>
          <p style={{
            fontSize: "1rem", color: "rgba(255,255,255,0.7)",
            margin: "0 0 1.5rem 0", lineHeight: 1.6,
          }}>
            Download the free blueprint and start building this week.
          </p>
          <a
            href="#get-blueprint"
            className="dt-btn-orange dt-btn-pulse"
            style={{
              padding: "16px 40px", fontSize: "1.1rem",
              fontWeight: 700, textDecoration: "none",
            }}
          >
            Get My Free Blueprint
          </a>
          <TrustBadges dark />
        </div>
      </AnimatedSection>
    </section>
  );
}

/* ===== FOOTER ===== */
function Footer() {
  return (
    <footer style={{ background: "#0b1610", padding: "3rem 1.5rem" }}>
      <div style={{
        maxWidth: "1000px", margin: "0 auto",
        display: "flex", flexWrap: "wrap",
        justifyContent: "space-between", alignItems: "center", gap: "1.5rem",
      }}>
        <div>
          <p style={{ fontWeight: 700, fontSize: "1rem", color: "#D5ED9E", margin: "0 0 0.35rem 0" }}>
            Dirty Turf Academy
          </p>
          <p style={{ fontSize: "0.8rem", color: "rgba(255,255,255,0.35)", margin: 0 }}>
            Arizona&apos;s #1 Turf Cleaning Company
          </p>
        </div>
        <p style={{ fontSize: "0.78rem", color: "rgba(255,255,255,0.2)", margin: 0 }}>
          &copy; {new Date().getFullYear()} Dirty Turf. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
