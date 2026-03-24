import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import TierCard from "@/components/TierCard";
import FAQItem from "@/components/FAQItem";
import TestimonialCard from "@/components/TestimonialCard";
import CTAButton, { CTAButtonLight } from "@/components/CTAButton";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Free Training - Dirty Turf Academy",
  description: "Watch the free training and discover how to start a turf cleaning business using the system behind Arizona's #1 operation.",
};

const modules = [
  "Turf Materials Knowledge",
  "How Turf Is Installed",
  "Turf Inspection",
  "Infill: Types, Application, Troubleshooting",
  "Power Brooming Techniques",
  "Cleaning Products and Chemistry",
  "Extraction: Portable and Truck-Mount",
  "Cleaning Equipment Guide",
  "Maintenance Equipment Guide",
  "Marketing, CRM, and Sales Strategy",
];

const faqs = [
  {
    q: "Do I need any prior cleaning experience?",
    a: "No. The Foundation course starts from zero. We have had students with no cleaning background complete the program and launch within 30 days.",
  },
  {
    q: "What makes this different from other courses?",
    a: "This is not a course built by someone who read about turf cleaning. It is the operational playbook of the most experienced turf cleaning company in the country. You are learning from the people who actually do this every day.",
  },
  {
    q: "What is the Dirty Turf Certification?",
    a: "It is a credential issued by Dirty Turf - the most recognized name in professional turf cleaning. It signals to customers that you have been trained to the highest standard in the industry.",
  },
  {
    q: "Who handles my marketing in Tier 2?",
    a: "The marketing system in Tier 2 is set up and configured by the same team that runs Dirty Turf's own marketing. You get a working system, not just training on how to figure it out yourself.",
  },
  {
    q: "How long does the course take to complete?",
    a: "The core curriculum is designed to be completed in 2 to 4 weeks. You move at your own pace. There is no expiration.",
  },
  {
    q: "What if I have questions after I complete the course?",
    a: "Tier 2 and Tier 3 students get access to monthly live Q&A calls with the Dirty Turf team. All students have access to the Dirty Turf Academy community.",
  },
];

// SVG Icons
function IconGradCap() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 10v6M2 10l10-5 10 5-10 5-10-5z"/>
      <path d="M6 12v5c3 3 9 3 12 0v-5"/>
    </svg>
  );
}
function IconGear() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="3"/>
      <path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z"/>
    </svg>
  );
}
function IconMegaphone() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M11 5L6 9H2v6h4l5 4V5z"/>
      <path d="M19.07 4.93a10 10 0 010 14.14"/>
      <path d="M15.54 8.46a5 5 0 010 7.07"/>
    </svg>
  );
}
function IconBadge() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="8" r="6"/>
      <path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11"/>
    </svg>
  );
}
function IconWrench() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z"/>
    </svg>
  );
}
function IconPeople() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/>
      <circle cx="9" cy="7" r="4"/>
      <path d="M23 21v-2a4 4 0 00-3-3.87"/>
      <path d="M16 3.13a4 4 0 010 7.75"/>
    </svg>
  );
}

const features = [
  { Icon: IconGradCap, title: "Turf Expertise", body: "Learn materials, installation, chemistry, and cleaning techniques from operators with 50+ years of combined experience." },
  { Icon: IconGear,    title: "Business Systems", body: "CRM, sales scripts, pricing strategy, client management - the full business in a box." },
  { Icon: IconMegaphone, title: "Marketing That Works", body: "The exact ads, social strategy, and website system that brings in consistent leads." },
  { Icon: IconBadge,  title: "Real Certification", body: "Graduate with a Dirty Turf Certification - the most recognized credential in turf cleaning." },
  { Icon: IconWrench, title: "Equipment Guidance", body: "Know exactly what to buy, what it costs, and where to get it before you spend a dollar." },
  { Icon: IconPeople, title: "Ongoing Support", body: "Access to a community of operators and monthly Q&A calls with the Dirty Turf team." },
];

const dark  = "#0b1610";
const dark2 = "#111e15";
const card  = "#162019";
const lime  = "#D5ED9E";
const orange = "#FF9002";
const dimText = "rgba(255,255,255,0.58)";

export default function WatchPage() {
  return (
    <>
      <SiteHeader dark />

      {/* ===== SECTION 1: Hero ===== */}
      <section className="grain" style={{ background: `linear-gradient(160deg, ${dark} 0%, #0d2015 55%, ${dark} 100%)`, padding: "5rem 1.5rem 5rem", textAlign: "center" }}>
        <div style={{ maxWidth: "820px", margin: "0 auto" }}>
          <div className="animate-fade-up" style={{
            display: "inline-block",
            background: orange,
            color: "#fff",
            fontWeight: 700,
            fontSize: "0.65rem",
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            padding: "0.35rem 1rem",
            marginBottom: "1.5rem",
          }}>
            Free Training
          </div>
          <h1 className="animate-fade-up delay-1" style={{
            fontWeight: 900,
            fontSize: "clamp(2rem, 5.5vw, 3.5rem)",
            color: "#fff",
            margin: "0 0 1.25rem 0",
            letterSpacing: "-0.03em",
            lineHeight: 1.1,
          }}>
            How to Start a Turf Cleaning Business Using the Exact System That Built Arizona&apos;s{" "}
            <span style={{ color: lime }}>#1 Operation</span>
          </h1>
          <p className="animate-fade-up delay-2" style={{ fontSize: "1.05rem", color: dimText, lineHeight: 1.7, margin: 0 }}>
            Watch the full training below - then choose the path that fits where you are right now.
          </p>
        </div>
      </section>

      {/* ===== SECTION 2: Video ===== */}
      <section style={{ background: dark2, padding: "3.5rem 1.5rem 4rem" }}>
        <div style={{ maxWidth: "900px", margin: "0 auto" }}>
          {/* Video placeholder */}
          <div className="video-placeholder animate-fade-up" style={{ width: "100%", aspectRatio: "16/9", marginBottom: "2rem" }}>
            <div className="play-btn-pulse" style={{
              width: "80px", height: "80px",
              background: orange,
              borderRadius: "50%",
              display: "flex", alignItems: "center", justifyContent: "center",
            }}>
              <svg width="28" height="28" viewBox="0 0 24 24" fill="#fff"><polygon points="5,3 19,12 5,21"/></svg>
            </div>
            <div style={{ textAlign: "center" }}>
              <p style={{ fontWeight: 700, fontSize: "1rem", color: "#fff", margin: "0 0 0.3rem 0" }}>
                Steve&apos;s Free Training - Watch Now
              </p>
              <p style={{ fontSize: "0.8rem", color: "rgba(255,255,255,0.35)", margin: 0 }}>Dirty Turf Academy</p>
            </div>
          </div>

          {/* Quick bullets */}
          <div className="video-bullets" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1rem", textAlign: "center" }}>
            {[
              { stat: "14 minutes", label: "Quick to watch" },
              { stat: "No fluff", label: "Just the system" },
              { stat: "Free", label: "No credit card" },
            ].map((b) => (
              <div key={b.stat} style={{
                padding: "1.125rem 0.75rem",
                background: "rgba(213,237,158,0.04)",
                border: "1px solid rgba(213,237,158,0.1)",
              }}>
                <p style={{ fontWeight: 700, fontSize: "1rem", color: lime, margin: "0 0 0.2rem 0" }}>{b.stat}</p>
                <p style={{ fontSize: "0.78rem", color: "rgba(255,255,255,0.42)", margin: 0 }}>{b.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== SECTION 3: Problem / Agitation ===== */}
      <section className="grain" style={{ background: dark, padding: "5.5rem 1.5rem" }}>
        <div style={{ maxWidth: "1000px", margin: "0 auto" }}>
          <div style={{ marginBottom: "3rem" }}>
            <p style={{ fontWeight: 700, fontSize: "0.65rem", letterSpacing: "0.18em", textTransform: "uppercase", color: lime, margin: "0 0 0.875rem 0" }}>
              If This Is You...
            </p>
            <h2 style={{
              fontWeight: 900,
              fontSize: "clamp(1.75rem, 4.5vw, 3rem)",
              color: "#fff",
              margin: 0,
              letterSpacing: "-0.03em",
              lineHeight: 1.15,
              maxWidth: "720px",
            }}>
              You&apos;ve Thought About Starting a Cleaning Business. But You Don&apos;t Know{" "}
              <span style={{ color: lime }}>Where to Start.</span>
            </h2>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "1.25rem", marginBottom: "3rem" }}>
            {[
              "You don't know what equipment to buy - and you're afraid of wasting money on the wrong stuff.",
              "You don't know how to get clients. You can't just put up a Facebook page and wait.",
              "You don't have a certification or brand name behind you. It's hard to charge real prices without credibility.",
            ].map((pain) => (
              <div className="dt-card-dark-hover" key={pain} style={{
                background: card,
                border: "1px solid rgba(213,237,158,0.1)",
                borderLeft: `3px solid ${orange}`,
                padding: "1.5rem 1.5rem 1.5rem 1.25rem",
              }}>
                <p style={{ fontSize: "0.9rem", color: "rgba(255,255,255,0.75)", lineHeight: 1.75, margin: 0 }}>
                  {pain}
                </p>
              </div>
            ))}
          </div>

          <p style={{
            fontWeight: 800,
            fontSize: "1.2rem",
            color: lime,
            textAlign: "center",
            margin: 0,
            letterSpacing: "-0.01em",
          }}>
            That is exactly why the Dirty Turf Academy exists.
          </p>
        </div>
      </section>

      {/* ===== SECTION 4: What you get ===== */}
      <section style={{ background: dark2, padding: "5.5rem 1.5rem" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
          <div style={{ marginBottom: "3.5rem" }}>
            <p style={{ fontWeight: 700, fontSize: "0.65rem", letterSpacing: "0.18em", textTransform: "uppercase", color: lime, margin: "0 0 0.875rem 0" }}>
              The Academy
            </p>
            <h2 style={{
              fontWeight: 900,
              fontSize: "clamp(1.75rem, 4.5vw, 3rem)",
              color: "#fff",
              margin: "0 0 1rem 0",
              letterSpacing: "-0.03em",
              lineHeight: 1.15,
              maxWidth: "750px",
            }}>
              The Complete System for Starting and Running a{" "}
              <span style={{ color: lime }}>Profitable Turf Cleaning Business</span>
            </h2>
            <p style={{ fontSize: "1rem", color: dimText, lineHeight: 1.75, maxWidth: "680px", margin: 0 }}>
              The Dirty Turf Academy is not a generic online course. It is the actual operational playbook of the largest turf cleaning company in Arizona - packaged into a training program, with certification, marketing, equipment, and support.
            </p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "1.25rem" }}>
            {features.map(({ Icon, title, body }) => (
              <div className="dt-card-dark-hover" key={title} style={{
                background: card,
                border: "1px solid rgba(213,237,158,0.1)",
                padding: "1.875rem",
              }}>
                <div style={{ color: lime, marginBottom: "1rem" }}>
                  <Icon />
                </div>
                <h3 style={{ fontWeight: 700, fontSize: "1.05rem", color: "#fff", margin: "0 0 0.625rem 0" }}>
                  {title}
                </h3>
                <p style={{ fontSize: "0.875rem", color: dimText, lineHeight: 1.7, margin: 0 }}>
                  {body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== SECTION 5: Three Tiers ===== */}
      <section className="grain" style={{ background: "#01712D", padding: "5.5rem 1.5rem" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "3.5rem" }}>
            <p style={{ fontWeight: 700, fontSize: "0.65rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#D5ED9E", margin: "0 0 0.875rem 0" }}>
              Choose Your Path
            </p>
            <h2 style={{
              fontWeight: 900,
              fontSize: "clamp(1.75rem, 4.5vw, 3rem)",
              color: "#fff",
              margin: "0 0 0.75rem 0",
              letterSpacing: "-0.03em",
            }}>
              Three Ways to Get Started
            </h2>
            <p style={{ fontSize: "1rem", color: "rgba(255,255,255,0.6)", maxWidth: "520px", margin: "0 auto", lineHeight: 1.7 }}>
              Every tier includes the full core curriculum and Dirty Turf Certification. Choose based on how much support you want.
            </p>
          </div>

          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))",
            gap: "1.5rem",
            alignItems: "start",
          }}>
            <TierCard
              tierLabel="Tier 1"
              name="The Foundation"
              price="[Price TBD]"
              tagline="Knowledge + Certification"
              features={[
                "Full Turf Cleaning Mastery Course",
                "Dirty Turf Certification",
                "Equipment Reference Guide",
                "Cleaning Products Guide",
                "Digital Toolkit Access",
              ]}
              ctaText="Get Started"
              ctaHref="/checkout"
              variant="default"
            />
            <TierCard
              tierLabel="Tier 2"
              name="The Full Launch"
              price="[Price TBD]"
              tagline="Everything to dominate your market"
              features={[
                "Everything in The Foundation",
                "Complete Digital Marketing System",
                "Google Ads + Facebook Ads Setup",
                "Professional Website",
                "Demand Capture CRM (configured)",
                "SEO Foundation",
                "Instagram Strategy",
                "Sales Scripts + Closer Training",
              ]}
              ctaText="Apply Now"
              ctaHref="/apply"
              featured
              variant="gold"
            />
            <TierCard
              tierLabel="Tier 3"
              name="The Operator"
              price="[Price TBD]"
              tagline="Walk in. Turn key. Start cleaning."
              features={[
                "Everything in The Full Launch",
                "Pro Equipment Package",
                "Sprayers, Hoses, Reels",
                "Power Broom",
                "Portable Extraction Unit",
                "Cleaning Products Starter Kit",
                "Supplier Connections",
              ]}
              ctaText="Apply Now"
              ctaHref="/apply"
              variant="orange"
            />
          </div>
        </div>
      </section>

      {/* ===== SECTION 6: Curriculum ===== */}
      <section style={{ background: dark, padding: "5.5rem 1.5rem" }}>
        <div style={{ maxWidth: "1000px", margin: "0 auto" }}>
          <div style={{ marginBottom: "3rem" }}>
            <p style={{ fontWeight: 700, fontSize: "0.65rem", letterSpacing: "0.18em", textTransform: "uppercase", color: lime, margin: "0 0 0.875rem 0" }}>
              What You Learn
            </p>
            <h2 style={{
              fontWeight: 900,
              fontSize: "clamp(1.75rem, 4.5vw, 2.75rem)",
              color: "#fff",
              margin: 0,
              letterSpacing: "-0.03em",
            }}>
              Every Module. Every Skill.
            </h2>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "1px", background: "rgba(213,237,158,0.08)", border: "1px solid rgba(213,237,158,0.08)" }}>
            {modules.map((mod, i) => (
              <div key={mod} style={{
                background: card,
                padding: "1.5rem 1.25rem",
                display: "flex",
                alignItems: "flex-start",
                gap: "1rem",
                transition: "background 0.2s",
              }}
              className="dt-card-dark-hover"
              >
                <span style={{
                  fontWeight: 800,
                  fontSize: "0.7rem",
                  color: lime,
                  letterSpacing: "0.05em",
                  flexShrink: 0,
                  paddingTop: "3px",
                  opacity: 0.7,
                }}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p style={{ fontWeight: 600, fontSize: "0.875rem", color: "rgba(255,255,255,0.82)", margin: 0, lineHeight: 1.5 }}>
                  {mod}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== SECTION 7: Testimonials ===== */}
      <section style={{ background: dark2, padding: "5.5rem 1.5rem" }}>
        <div style={{ maxWidth: "1000px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "3rem" }}>
            <p style={{ fontWeight: 700, fontSize: "0.65rem", letterSpacing: "0.18em", textTransform: "uppercase", color: lime, margin: "0 0 0.875rem 0" }}>
              What Students Say
            </p>
            <h2 style={{
              fontWeight: 900,
              fontSize: "clamp(1.75rem, 4.5vw, 2.75rem)",
              color: "#fff",
              margin: 0,
              letterSpacing: "-0.03em",
            }}>
              Real Operators. Real Results.
            </h2>
          </div>

          {/* TODO: Replace with real testimonials */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "1.5rem" }}>
            <TestimonialCard
              quote="I launched my business 6 weeks after completing the Foundation. The Dirty Turf Certification is the first thing clients ask about."
              name="[Testimonial Name]"
              location="Scottsdale, AZ"
              light
            />
            <TestimonialCard
              quote="The Full Launch tier set up everything I needed. Google Ads, website, CRM - it was all ready to go when I finished the program."
              name="[Testimonial Name]"
              location="Henderson, NV"
              light
            />
            <TestimonialCard
              quote="I had my first 3 clients before I even finished the course. The client outreach system in the Blueprint actually works."
              name="[Testimonial Name]"
              location="Tempe, AZ"
              light
            />
          </div>
        </div>
      </section>

      {/* ===== SECTION 8: FAQ ===== */}
      <section style={{ background: dark, padding: "5.5rem 1.5rem" }}>
        <div style={{ maxWidth: "750px", margin: "0 auto" }}>
          <div style={{ marginBottom: "3rem" }}>
            <p style={{ fontWeight: 700, fontSize: "0.65rem", letterSpacing: "0.18em", textTransform: "uppercase", color: lime, margin: "0 0 0.875rem 0" }}>
              Common Questions
            </p>
            <h2 style={{
              fontWeight: 900,
              fontSize: "clamp(1.75rem, 4.5vw, 2.75rem)",
              color: "#fff",
              margin: 0,
              letterSpacing: "-0.03em",
            }}>
              Answers Before You Commit
            </h2>
          </div>

          <div style={{ borderTop: "1px solid rgba(255,255,255,0.08)" }}>
            {faqs.map((faq) => (
              <FAQItem key={faq.q} question={faq.q} answer={faq.a} dark />
            ))}
          </div>
        </div>
      </section>

      {/* ===== SECTION 9: Final CTA ===== */}
      <section className="grain" style={{ background: "#050e08", padding: "7rem 1.5rem", textAlign: "center" }}>
        <div style={{ maxWidth: "700px", margin: "0 auto" }}>
          <p style={{ fontWeight: 700, fontSize: "0.65rem", letterSpacing: "0.18em", textTransform: "uppercase", color: lime, margin: "0 0 1.25rem 0" }}>
            Your Move
          </p>
          <h2 style={{
            fontWeight: 900,
            fontSize: "clamp(2.25rem, 6vw, 4rem)",
            color: "#fff",
            margin: "0 0 1.25rem 0",
            letterSpacing: "-0.04em",
            lineHeight: 1.05,
          }}>
            Your Market Is Open{" "}
            <span style={{ color: lime }}>Right Now.</span>
          </h2>
          <p style={{
            fontSize: "1.1rem",
            color: dimText,
            lineHeight: 1.7,
            margin: "0 0 3rem 0",
            maxWidth: "500px",
            marginLeft: "auto",
            marginRight: "auto",
          }}>
            Every week you wait is a week someone else gets there first. The turf cleaning opportunity does not wait.
          </p>
          <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
            <CTAButton href="/apply" size="lg">Apply for The Full Launch</CTAButton>
            <CTAButtonLight href="/checkout" size="lg">Start with The Foundation</CTAButtonLight>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ background: "#030a05", padding: "2rem 1.5rem", textAlign: "center" }}>
        <p style={{ fontSize: "0.8rem", color: "rgba(255,255,255,0.2)", margin: 0 }}>
          &copy; {new Date().getFullYear()} Dirty Turf Academy. All rights reserved.
        </p>
      </footer>
    </>
  );
}
