import Link from "next/link";
import { ArrowLeft, Users, CheckCircle2 } from "lucide-react";

export const metadata = {
  title: "Onboarding | use-neo",
  description: "Start your onboarding journey with use-neo.",
};

const steps = [
  { label: "Welcome", desc: "Get introduced to the platform" },
  { label: "Personal Info", desc: "Tell us about yourself" },
  { label: "Professional Details", desc: "Your role and background" },
  { label: "Preferences", desc: "Customize your experience" },
  { label: "Complete", desc: "You're all set!" },
];

export default function OnboardingPage() {
  return (
    <div style={{ minHeight: "100vh", background: "var(--neo-bg)", padding: "2rem 0" }}>
      <div className="container-app" style={{ maxWidth: 700 }}>
        {/* Back */}
        <Link
          href="/"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "0.4rem",
            color: "var(--neo-muted)",
            fontSize: "0.85rem",
            textDecoration: "none",
            marginBottom: "2rem",
          }}
        >
          <ArrowLeft size={14} /> Back to Home
        </Link>

        {/* Header */}
        <div style={{ marginBottom: "2.5rem" }}>
          <div
            style={{
              width: 52,
              height: 52,
              borderRadius: 14,
              background: "var(--neo-accent-glow)",
              border: "1px solid rgba(124,106,247,0.3)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "var(--neo-accent)",
              marginBottom: "1.25rem",
            }}
          >
            <Users size={24} />
          </div>
          <h1
            style={{
              fontSize: "2rem",
              fontWeight: 800,
              letterSpacing: "-0.03em",
              marginBottom: "0.5rem",
            }}
          >
            People Onboarding
          </h1>
          <p style={{ color: "var(--neo-muted)", fontSize: "0.95rem" }}>
            Walk through the steps below to get fully set up.
          </p>
        </div>

        {/* Progress */}
        <div className="card" style={{ padding: "2rem", marginBottom: "1.5rem" }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "0.75rem",
            }}
          >
            <span style={{ fontSize: "0.85rem", color: "var(--neo-muted)" }}>Progress</span>
            <span style={{ fontSize: "0.85rem", fontWeight: 600, color: "var(--neo-accent)" }}>
              0 / {steps.length} steps
            </span>
          </div>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: "0%" }} />
          </div>
        </div>

        {/* Step list */}
        <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
          {steps.map((s, i) => (
            <div
              key={s.label}
              className="card card-hover"
              style={{
                padding: "1.25rem 1.5rem",
                display: "flex",
                alignItems: "center",
                gap: "1rem",
                cursor: "pointer",
                opacity: i === 0 ? 1 : 0.5,
              }}
            >
              <div
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: "50%",
                  background: i === 0 ? "var(--neo-accent-glow)" : "var(--neo-surface-2)",
                  border: `2px solid ${i === 0 ? "var(--neo-accent)" : "var(--neo-border)"}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: i === 0 ? "var(--neo-accent)" : "var(--neo-muted)",
                  fontSize: "0.85rem",
                  fontWeight: 700,
                  flexShrink: 0,
                }}
              >
                {i + 1}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 600, fontSize: "0.95rem", marginBottom: "0.2rem" }}>
                  {s.label}
                </div>
                <div style={{ color: "var(--neo-muted)", fontSize: "0.8rem" }}>{s.desc}</div>
              </div>
              {i === 0 && (
                <span className="badge badge-accent" style={{ fontSize: "0.7rem" }}>
                  Current
                </span>
              )}
            </div>
          ))}
        </div>

        {/* CTA */}
        <div style={{ marginTop: "2rem", textAlign: "center" }}>
          <button className="btn btn-primary" style={{ padding: "0.75rem 2rem", fontSize: "0.95rem", width: "100%" }}>
            <CheckCircle2 size={16} />
            Begin Step 1: Welcome
          </button>
        </div>
      </div>
    </div>
  );
}
