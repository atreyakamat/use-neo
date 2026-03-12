import Link from "next/link";
import {
  Users,
  CalendarCheck,
  UserCircle,
  ArrowRight,
  CheckCircle2,
  Zap,
  Shield,
  BarChart3,
} from "lucide-react";

const features = [
  {
    icon: <Users size={22} />,
    title: "People Onboarding",
    description:
      "Guided multi-step onboarding flows that collect all the information you need, step by step — no overwhelm.",
    badge: "Core",
    badgeClass: "badge-accent",
    href: "/onboarding",
    color: "var(--neo-accent)",
    glow: "var(--neo-accent-glow)",
  },
  {
    icon: <CalendarCheck size={22} />,
    title: "Booking System",
    description:
      "Let people schedule appointments, sessions, or meetings. Manage availability and confirmations with ease.",
    badge: "Scheduling",
    badgeClass: "badge-teal",
    href: "/bookings",
    color: "var(--neo-teal)",
    glow: "var(--neo-teal-glow)",
  },
  {
    icon: <UserCircle size={22} />,
    title: "Rich Profiles",
    description:
      "Every person gets a comprehensive profile — personal info, professional details, and social links.",
    badge: "Identity",
    badgeClass: "badge-green",
    href: "/profiles",
    color: "var(--neo-green)",
    glow: "rgba(52,211,153,0.2)",
  },
];

const perks = [
  { icon: <Zap size={16} />, label: "Lightning fast setup" },
  { icon: <Shield size={16} />, label: "Secure by design" },
  { icon: <BarChart3 size={16} />, label: "Analytics built-in" },
  { icon: <CheckCircle2 size={16} />, label: "Role-based access" },
];

const steps = [
  { n: "01", title: "Invite", desc: "Send onboarding invites to new people." },
  { n: "02", title: "Onboard", desc: "They complete a guided profile setup flow." },
  { n: "03", title: "Book", desc: "Schedule and manage sessions or meetings." },
  { n: "04", title: "Manage", desc: "Full visibility from one clean dashboard." },
];

export default function HomePage() {
  return (
    <div style={{ position: "relative", minHeight: "100vh" }}>
      {/* Noise overlay */}
      <div className="noise-overlay" />

      {/* Background radial glows */}
      <div
        style={{
          position: "fixed",
          inset: 0,
          pointerEvents: "none",
          zIndex: 0,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: "-20%",
            left: "50%",
            transform: "translateX(-50%)",
            width: "800px",
            height: "600px",
            background:
              "radial-gradient(ellipse, rgba(124,106,247,0.12) 0%, transparent 70%)",
            borderRadius: "50%",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: "10%",
            right: "-10%",
            width: "500px",
            height: "500px",
            background:
              "radial-gradient(ellipse, rgba(34,211,238,0.08) 0%, transparent 70%)",
            borderRadius: "50%",
          }}
        />
      </div>

      {/* ── NAV ───────────────────────────────────────────────────────── */}
      <nav
        className="glass"
        style={{
          position: "sticky",
          top: 0,
          zIndex: 100,
          padding: "0.875rem 0",
        }}
      >
        <div
          className="container-app"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
            <div
              style={{
                width: 32,
                height: 32,
                borderRadius: 8,
                background: "linear-gradient(135deg, var(--neo-accent), #5b4de0)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: "0 4px 12px var(--neo-accent-glow)",
              }}
            >
              <Users size={16} color="#fff" />
            </div>
            <span style={{ fontWeight: 700, fontSize: "1.1rem", letterSpacing: "-0.02em" }}>
              use<span style={{ color: "var(--neo-accent)" }}>-neo</span>
            </span>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
            <Link href="/profiles" className="btn btn-ghost" style={{ padding: "0.5rem 1rem", fontSize: "0.85rem" }}>
              Profiles
            </Link>
            <Link href="/bookings" className="btn btn-ghost" style={{ padding: "0.5rem 1rem", fontSize: "0.85rem" }}>
              Bookings
            </Link>
            <Link href="/onboarding" className="btn btn-primary" style={{ padding: "0.5rem 1.25rem", fontSize: "0.85rem" }}>
              Get Started
            </Link>
          </div>
        </div>
      </nav>

      {/* ── HERO ──────────────────────────────────────────────────────── */}
      <section className="section-pad" style={{ position: "relative", zIndex: 1, textAlign: "center" }}>
        <div className="container-app">
          {/* Pill */}
          <div
            className="animate-fade-up"
            style={{ display: "flex", justifyContent: "center", marginBottom: "2rem" }}
          >
            <span
              className="badge badge-accent"
              style={{ padding: "0.4rem 1rem", fontSize: "0.8rem" }}
            >
              <Zap size={12} />
              People Operations, Reimagined
            </span>
          </div>

          <h1
            className="gradient-text animate-fade-up delay-100"
            style={{
              fontSize: "clamp(2.5rem, 6vw, 4.5rem)",
              fontWeight: 800,
              lineHeight: 1.1,
              letterSpacing: "-0.04em",
              marginBottom: "1.5rem",
            }}
          >
            Onboard people.
            <br />
            Book sessions.
            <br />
            Know everyone.
          </h1>

          <p
            className="animate-fade-up delay-200"
            style={{
              color: "var(--neo-muted)",
              fontSize: "1.15rem",
              maxWidth: 560,
              margin: "0 auto 2.5rem",
              lineHeight: 1.7,
            }}
          >
            use-neo is the all-in-one platform to onboard your people, manage
            their bookings, and maintain rich profiles — beautifully.
          </p>

          <div
            className="animate-fade-up delay-300"
            style={{
              display: "flex",
              gap: "1rem",
              justifyContent: "center",
              flexWrap: "wrap",
            }}
          >
            <Link href="/onboarding" className="btn btn-primary" style={{ padding: "0.75rem 1.75rem", fontSize: "0.95rem" }}>
              Start Onboarding
              <ArrowRight size={16} />
            </Link>
            <Link href="/bookings" className="btn btn-secondary" style={{ padding: "0.75rem 1.75rem", fontSize: "0.95rem" }}>
              View Bookings
            </Link>
          </div>

          {/* Perks row */}
          <div
            className="animate-fade-up delay-400"
            style={{
              display: "flex",
              gap: "1.5rem",
              justifyContent: "center",
              flexWrap: "wrap",
              marginTop: "3rem",
            }}
          >
            {perks.map((p) => (
              <div
                key={p.label}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.4rem",
                  color: "var(--neo-muted)",
                  fontSize: "0.85rem",
                }}
              >
                <span style={{ color: "var(--neo-accent)" }}>{p.icon}</span>
                {p.label}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURES ──────────────────────────────────────────────────── */}
      <section className="section-pad" style={{ position: "relative", zIndex: 1 }}>
        <div className="container-app">
          <div
            style={{
              textAlign: "center",
              marginBottom: "3rem",
            }}
          >
            <h2
              style={{
                fontSize: "clamp(1.75rem, 4vw, 2.5rem)",
                fontWeight: 700,
                letterSpacing: "-0.03em",
                marginBottom: "0.75rem",
              }}
            >
              Everything you need
            </h2>
            <p style={{ color: "var(--neo-muted)", fontSize: "1rem" }}>
              Three powerful modules, one seamless experience.
            </p>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              gap: "1.5rem",
            }}
          >
            {features.map((f) => (
              <Link
                key={f.title}
                href={f.href}
                className="card card-hover"
                style={{
                  padding: "2rem",
                  textDecoration: "none",
                  display: "block",
                }}
              >
                {/* Icon */}
                <div
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: 12,
                    background: `linear-gradient(135deg, ${f.glow}, transparent)`,
                    border: `1px solid ${f.color}33`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: f.color,
                    marginBottom: "1.25rem",
                  }}
                >
                  {f.icon}
                </div>

                {/* Badge */}
                <span className={`badge ${f.badgeClass}`} style={{ marginBottom: "0.75rem" }}>
                  {f.title}
                </span>

                {/* Title */}
                <h3
                  style={{
                    fontSize: "1.2rem",
                    fontWeight: 700,
                    marginBottom: "0.75rem",
                    letterSpacing: "-0.02em",
                  }}
                >
                  {f.title}
                </h3>

                {/* Description */}
                <p style={{ color: "var(--neo-muted)", fontSize: "0.9rem", lineHeight: 1.7 }}>
                  {f.description}
                </p>

                {/* Arrow */}
                <div
                  style={{
                    marginTop: "1.5rem",
                    display: "flex",
                    alignItems: "center",
                    gap: "0.4rem",
                    color: f.color,
                    fontSize: "0.85rem",
                    fontWeight: 600,
                  }}
                >
                  Explore <ArrowRight size={14} />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ──────────────────────────────────────────────── */}
      <section className="section-pad" style={{ position: "relative", zIndex: 1 }}>
        <div className="container-app">
          <div style={{ textAlign: "center", marginBottom: "3rem" }}>
            <h2
              style={{
                fontSize: "clamp(1.75rem, 4vw, 2.5rem)",
                fontWeight: 700,
                letterSpacing: "-0.03em",
                marginBottom: "0.75rem",
              }}
            >
              How it works
            </h2>
            <p style={{ color: "var(--neo-muted)", fontSize: "1rem" }}>
              Four simple steps from invite to insight.
            </p>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
              gap: "1.5rem",
            }}
          >
            {steps.map((s, i) => (
              <div
                key={s.n}
                className="card"
                style={{
                  padding: "1.75rem",
                  position: "relative",
                  overflow: "hidden",
                }}
              >
                {/* Big step number background */}
                <span
                  style={{
                    position: "absolute",
                    top: "-0.5rem",
                    right: "1rem",
                    fontSize: "5rem",
                    fontWeight: 800,
                    color: "rgba(124,106,247,0.06)",
                    lineHeight: 1,
                    userSelect: "none",
                  }}
                >
                  {s.n}
                </span>

                <div
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: 8,
                    background: "var(--neo-accent-glow)",
                    border: "1px solid rgba(124,106,247,0.3)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "var(--neo-accent)",
                    fontSize: "0.85rem",
                    fontWeight: 700,
                    marginBottom: "1rem",
                  }}
                >
                  {i + 1}
                </div>

                <h3 style={{ fontWeight: 700, marginBottom: "0.5rem", fontSize: "1.1rem" }}>{s.title}</h3>
                <p style={{ color: "var(--neo-muted)", fontSize: "0.875rem", lineHeight: 1.6 }}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ───────────────────────────────────────────────────────── */}
      <section className="section-pad" style={{ position: "relative", zIndex: 1 }}>
        <div className="container-app">
          <div
            className="card"
            style={{
              padding: "4rem 2rem",
              textAlign: "center",
              background:
                "linear-gradient(135deg, rgba(124,106,247,0.12), rgba(34,211,238,0.06))",
              borderColor: "rgba(124,106,247,0.2)",
            }}
          >
            <h2
              style={{
                fontSize: "clamp(1.75rem, 4vw, 2.75rem)",
                fontWeight: 800,
                letterSpacing: "-0.03em",
                marginBottom: "1rem",
              }}
            >
              Ready to get started?
            </h2>
            <p
              style={{
                color: "var(--neo-muted)",
                fontSize: "1rem",
                marginBottom: "2rem",
                maxWidth: 420,
                margin: "0 auto 2rem",
              }}
            >
              Tell us about your system and we'll shape it exactly how you need it.
            </p>
            <Link href="/onboarding" className="btn btn-primary" style={{ padding: "0.875rem 2rem", fontSize: "1rem" }}>
              Begin Onboarding Flow
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* ── FOOTER ────────────────────────────────────────────────────── */}
      <footer
        className="glass"
        style={{
          position: "relative",
          zIndex: 1,
          padding: "2rem 0",
          marginTop: "2rem",
        }}
      >
        <div
          className="container-app"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "1rem",
          }}
        >
          <span style={{ fontWeight: 700, fontSize: "0.95rem" }}>
            use<span style={{ color: "var(--neo-accent)" }}>-neo</span>
          </span>
          <p style={{ color: "var(--neo-muted)", fontSize: "0.8rem" }}>
            © {new Date().getFullYear()} use-neo. Built for people.
          </p>
          <div style={{ display: "flex", gap: "1.5rem" }}>
            {["/onboarding", "/bookings", "/profiles"].map((href) => (
              <Link
                key={href}
                href={href}
                style={{
                  color: "var(--neo-muted)",
                  fontSize: "0.85rem",
                  textDecoration: "none",
                  textTransform: "capitalize",
                }}
              >
                {href.replace("/", "")}
              </Link>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
