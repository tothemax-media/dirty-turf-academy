"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import MinimalHeader from "@/components/MinimalHeader";

// TODO: Connect form to GoHighLevel or your CRM/webhook

export default function ApplyPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    cityState: "",
    tier: "",
    priorExperience: "",
    ownsBusinesss: "",
    goal: "",
    hearAbout: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Application submitted:", form);
    // TODO: POST to GoHighLevel webhook for Steve's sales follow-up
    router.push("/apply/thank-you");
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
      <MinimalHeader />

      {/* ===== SECTION 1: Hero ===== */}
      <section className="grain" style={{
        background: "linear-gradient(160deg, #0b1610 0%, #0d2015 55%, #0b1610 100%)",
        padding: "5rem 1.5rem",
        textAlign: "center",
      }}>
        <div style={{ maxWidth: "700px", margin: "0 auto" }}>
          <div className="animate-fade-up" style={{
            display: "inline-block",
            background: "rgba(213,237,158,0.12)",
            border: "1px solid rgba(213,237,158,0.25)",
            color: "#D5ED9E",
            fontWeight: 700,
            fontSize: "0.62rem",
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            padding: "0.35rem 1rem",
            marginBottom: "1.5rem",
          }}>
            The Full Launch + The Operator
          </div>
          <h1 className="animate-fade-up delay-1" style={{
            fontWeight: 900,
            fontSize: "clamp(2rem, 5.5vw, 3.25rem)",
            color: "#fff",
            margin: "0 0 1.125rem 0",
            letterSpacing: "-0.03em",
            lineHeight: 1.1,
          }}>
            Apply for the{" "}
            <span style={{ color: "#D5ED9E" }}>Dirty Turf Academy</span>
          </h1>
          <p className="animate-fade-up delay-2" style={{
            fontSize: "1rem",
            color: "rgba(255,255,255,0.62)",
            lineHeight: 1.75,
            margin: 0,
            maxWidth: "560px",
            marginLeft: "auto",
            marginRight: "auto",
          }}>
            Tier 2 and Tier 3 are not open-enrollment. We review every application and personally connect with every student before they join. Fill out the form below and Steve will reach out within 24 hours.
          </p>
        </div>
      </section>

      {/* ===== SECTION 2: What happens next ===== */}
      <section style={{ background: "#fff", padding: "4.5rem 1.5rem" }}>
        <div style={{ maxWidth: "900px", margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "2.5rem" }}>
            {[
              { num: "01", title: "Fill Out the Form", body: "Takes 2 minutes. Tell us where you are and what you want to build." },
              { num: "02", title: "Steve Calls You", body: "The owner of Dirty Turf personally reaches out to answer your questions and make sure you are the right fit." },
              { num: "03", title: "You Get Enrolled", body: "If it is a match, you are onboarded immediately and get access the same day." },
            ].map((step) => (
              <div key={step.num} style={{ display: "flex", gap: "1.25rem", alignItems: "flex-start" }}>
                <span style={{
                  fontWeight: 900,
                  fontSize: "2rem",
                  color: "#D5ED9E",
                  lineHeight: 1,
                  flexShrink: 0,
                  marginTop: "2px",
                  letterSpacing: "-0.04em",
                }}>
                  {step.num}
                </span>
                <div>
                  <h3 style={{ fontWeight: 700, fontSize: "1rem", color: "#111", margin: "0 0 0.4rem 0" }}>
                    {step.title}
                  </h3>
                  <p style={{ fontSize: "0.875rem", color: "#666666", lineHeight: 1.7, margin: 0 }}>
                    {step.body}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== SECTION 3: Form ===== */}
      <section style={{ background: "#F4FAEE", padding: "5rem 1.5rem" }}>
        <div style={{ maxWidth: "660px", margin: "0 auto" }}>
          <div style={{ marginBottom: "2.5rem" }}>
            <p style={{ fontWeight: 700, fontSize: "0.65rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#015E25", margin: "0 0 0.5rem 0" }}>
              Application
            </p>
            <h2 style={{
              fontWeight: 900,
              fontSize: "clamp(1.5rem, 3vw, 2.25rem)",
              color: "#111",
              margin: 0,
              letterSpacing: "-0.03em",
            }}>
              Tell Us About You
            </h2>
          </div>

          <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1.375rem" }}>
            {/* Row: Full Name + Email */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }} className="form-row">
              <div>
                <label style={labelStyle} htmlFor="fullName">Full Name *</label>
                <input id="fullName" name="fullName" type="text" required placeholder="Your full name" value={form.fullName} onChange={handleChange} className="dt-input" />
              </div>
              <div>
                <label style={labelStyle} htmlFor="email">Email *</label>
                <input id="email" name="email" type="email" required placeholder="your@email.com" value={form.email} onChange={handleChange} className="dt-input" />
              </div>
            </div>

            {/* Row: Phone + City/State */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }} className="form-row">
              <div>
                <label style={labelStyle} htmlFor="phone">Phone Number *</label>
                <input id="phone" name="phone" type="tel" required placeholder="(555) 000-0000" value={form.phone} onChange={handleChange} className="dt-input" />
              </div>
              <div>
                <label style={labelStyle} htmlFor="cityState">City and State *</label>
                <input id="cityState" name="cityState" type="text" required placeholder="Phoenix, AZ" value={form.cityState} onChange={handleChange} className="dt-input" />
              </div>
            </div>

            {/* Tier radio */}
            <div>
              <label style={labelStyle}>Which tier are you applying for? *</label>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem", marginTop: "0.25rem" }}>
                {[
                  { value: "tier2", label: "The Full Launch - Tier 2" },
                  { value: "tier3", label: "The Operator - Tier 3" },
                ].map((opt) => (
                  <label key={opt.value} style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.75rem",
                    cursor: "pointer",
                    padding: "0.875rem 1rem",
                    background: form.tier === opt.value ? "rgba(1,113,45,0.06)" : "#fff",
                    border: `1.5px solid ${form.tier === opt.value ? "#01712D" : "#D5E8D5"}`,
                    transition: "all 0.2s",
                  }}>
                    <input
                      type="radio"
                      name="tier"
                      value={opt.value}
                      checked={form.tier === opt.value}
                      onChange={handleChange}
                      required
                      style={{ accentColor: "#01712D", width: "16px", height: "16px", flexShrink: 0 }}
                    />
                    <span style={{ fontSize: "0.9rem", color: form.tier === opt.value ? "#01712D" : "#444", fontWeight: form.tier === opt.value ? 600 : 400 }}>
                      {opt.label}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            {/* Prior experience */}
            <div>
              <label style={labelStyle} htmlFor="priorExperience">Prior cleaning experience?</label>
              <select id="priorExperience" name="priorExperience" value={form.priorExperience} onChange={handleChange} className="dt-input" style={{ cursor: "pointer" }}>
                <option value="">Select one</option>
                <option value="none">No experience</option>
                <option value="some">Some experience</option>
                <option value="professional">Professional cleaner</option>
                <option value="installer">Turf installer</option>
              </select>
            </div>

            {/* Owns business */}
            <div>
              <label style={labelStyle}>Currently own a business?</label>
              <div style={{ display: "flex", gap: "1rem", marginTop: "0.25rem" }}>
                {["Yes", "No"].map((opt) => (
                  <label key={opt} style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.5rem",
                    cursor: "pointer",
                    padding: "0.75rem 1.25rem",
                    background: form.ownsBusinesss === opt.toLowerCase() ? "rgba(1,113,45,0.06)" : "#fff",
                    border: `1.5px solid ${form.ownsBusinesss === opt.toLowerCase() ? "#01712D" : "#D5E8D5"}`,
                    flex: 1,
                    justifyContent: "center",
                    transition: "all 0.2s",
                  }}>
                    <input
                      type="radio"
                      name="ownsBusinesss"
                      value={opt.toLowerCase()}
                      checked={form.ownsBusinesss === opt.toLowerCase()}
                      onChange={handleChange}
                      style={{ accentColor: "#01712D", width: "16px", height: "16px" }}
                    />
                    <span style={{ fontSize: "0.9rem", color: form.ownsBusinesss === opt.toLowerCase() ? "#01712D" : "#444", fontWeight: form.ownsBusinesss === opt.toLowerCase() ? 600 : 400 }}>
                      {opt}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            {/* Goal textarea */}
            <div>
              <label style={labelStyle} htmlFor="goal">What is your goal with the Academy? *</label>
              <textarea
                id="goal"
                name="goal"
                required
                rows={4}
                placeholder="Tell us what you want to build..."
                value={form.goal}
                onChange={handleChange}
                className="dt-input"
                style={{ resize: "vertical" }}
              />
            </div>

            {/* How did you hear */}
            <div>
              <label style={labelStyle} htmlFor="hearAbout">How did you hear about us?</label>
              <select id="hearAbout" name="hearAbout" value={form.hearAbout} onChange={handleChange} className="dt-input" style={{ cursor: "pointer" }}>
                <option value="">Select one</option>
                <option value="instagram">Instagram</option>
                <option value="facebook">Facebook Ad</option>
                <option value="google">Google</option>
                <option value="referral">Friend/Referral</option>
                <option value="installer">Turf Installer</option>
                <option value="other">Other</option>
              </select>
            </div>

            <button
              type="submit"
              className="dt-btn-orange"
              style={{
                padding: "1.125rem",
                fontSize: "1rem",
                letterSpacing: "0.02em",
                width: "100%",
                marginTop: "0.5rem",
              }}
            >
              Submit My Application
            </button>

            <p style={{ fontSize: "0.78rem", color: "#aaa", textAlign: "center", margin: 0 }}>
              Your information is private. We do not share or sell your contact details.
            </p>
          </form>
        </div>
      </section>

      {/* ===== Authority strip ===== */}
      <section className="grain" style={{ background: "#01712D", padding: "3rem 1.5rem" }}>
        <div style={{
          maxWidth: "900px",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
          gap: "2rem",
          textAlign: "center",
        }}>
          {[
            { value: "Arizona's #1", label: "Turf Cleaning Company" },
            { value: "50+", label: "Years Combined Experience" },
            { value: "1,000+", label: "Turf Jobs Completed" },
          ].map((stat) => (
            <div key={stat.label}>
              <p style={{ fontWeight: 900, fontSize: "1.75rem", color: "#D5ED9E", margin: "0 0 0.2rem 0", letterSpacing: "-0.03em" }}>
                {stat.value}
              </p>
              <p style={{ fontSize: "0.8rem", color: "rgba(255,255,255,0.5)", margin: 0 }}>
                {stat.label}
              </p>
            </div>
          ))}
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
