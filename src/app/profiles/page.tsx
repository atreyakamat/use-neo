import Link from "next/link";
import { ArrowLeft, UserCircle, Mail, Phone, MapPin, Briefcase, Globe } from "lucide-react";

export const metadata = {
  title: "Profiles | use-neo",
  description: "Browse and manage people profiles.",
};

const mockPeople = [
  {
    id: "1",
    name: "Alex Rivera",
    email: "alex@example.com",
    jobTitle: "Product Designer",
    department: "Design",
    city: "San Francisco",
    country: "USA",
    onboardingStatus: "COMPLETED",
    initials: "AR",
  },
  {
    id: "2",
    name: "Jamie Chen",
    email: "jamie@example.com",
    jobTitle: "Software Engineer",
    department: "Engineering",
    city: "London",
    country: "UK",
    onboardingStatus: "IN_PROGRESS",
    initials: "JC",
  },
  {
    id: "3",
    name: "Morgan Lee",
    email: "morgan@example.com",
    jobTitle: "Marketing Manager",
    department: "Marketing",
    city: "Toronto",
    country: "Canada",
    onboardingStatus: "PENDING",
    initials: "ML",
  },
  {
    id: "4",
    name: "Sam Patel",
    email: "sam@example.com",
    jobTitle: "Data Analyst",
    department: "Analytics",
    city: "Mumbai",
    country: "India",
    onboardingStatus: "COMPLETED",
    initials: "SP",
  },
];

const onboardingStyle: Record<string, string> = {
  COMPLETED: "badge-green",
  IN_PROGRESS: "badge-accent",
  PENDING: "badge-orange",
  CANCELLED: "badge-red",
};

const avatarColors = [
  "linear-gradient(135deg, #7c6af7, #5b4de0)",
  "linear-gradient(135deg, #22d3ee, #0e9ab7)",
  "linear-gradient(135deg, #34d399, #059669)",
  "linear-gradient(135deg, #fb923c, #ea580c)",
];

export default function ProfilesPage() {
  return (
    <div style={{ minHeight: "100vh", background: "var(--neo-bg)", padding: "2rem 0" }}>
      <div className="container-app" style={{ maxWidth: 960 }}>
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
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            marginBottom: "2rem",
            flexWrap: "wrap",
            gap: "1rem",
          }}
        >
          <div>
            <div
              style={{
                width: 52,
                height: 52,
                borderRadius: 14,
                background: "rgba(52,211,153,0.15)",
                border: "1px solid rgba(52,211,153,0.3)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "var(--neo-green)",
                marginBottom: "1rem",
              }}
            >
              <UserCircle size={24} />
            </div>
            <h1
              style={{
                fontSize: "2rem",
                fontWeight: 800,
                letterSpacing: "-0.03em",
                marginBottom: "0.4rem",
              }}
            >
              People Profiles
            </h1>
            <p style={{ color: "var(--neo-muted)", fontSize: "0.95rem" }}>
              {mockPeople.length} people in your directory.
            </p>
          </div>

          {/* Search placeholder */}
          <input
            type="search"
            placeholder="Search people..."
            className="input"
            style={{ maxWidth: 240, alignSelf: "flex-end" }}
          />
        </div>

        {/* Profile grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
            gap: "1.25rem",
          }}
        >
          {mockPeople.map((p, i) => (
            <div
              key={p.id}
              className="card card-hover"
              style={{ padding: "1.5rem", cursor: "pointer" }}
            >
              {/* Avatar + name */}
              <div
                style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "1.25rem" }}
              >
                <div
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: "50%",
                    background: avatarColors[i % avatarColors.length],
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#fff",
                    fontWeight: 700,
                    fontSize: "0.9rem",
                    flexShrink: 0,
                  }}
                >
                  {p.initials}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontWeight: 700, fontSize: "0.95rem", marginBottom: "0.15rem" }}>
                    {p.name}
                  </div>
                  <div style={{ color: "var(--neo-muted)", fontSize: "0.8rem" }}>
                    {p.jobTitle}
                  </div>
                </div>
              </div>

              {/* Details */}
              <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem", marginBottom: "1.25rem" }}>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.5rem",
                    color: "var(--neo-muted)",
                    fontSize: "0.82rem",
                  }}
                >
                  <Mail size={12} />
                  <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                    {p.email}
                  </span>
                </div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.5rem",
                    color: "var(--neo-muted)",
                    fontSize: "0.82rem",
                  }}
                >
                  <Briefcase size={12} />
                  {p.department}
                </div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.5rem",
                    color: "var(--neo-muted)",
                    fontSize: "0.82rem",
                  }}
                >
                  <MapPin size={12} />
                  {p.city}, {p.country}
                </div>
              </div>

              {/* Footer */}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span className={`badge ${onboardingStyle[p.onboardingStatus] ?? "badge-accent"}`} style={{ fontSize: "0.7rem" }}>
                  {p.onboardingStatus.replace("_", " ")}
                </span>
                <button
                  className="btn btn-ghost"
                  style={{ padding: "0.3rem 0.75rem", fontSize: "0.78rem" }}
                >
                  View Profile
                </button>
              </div>
            </div>
          ))}
        </div>

        <p
          style={{
            textAlign: "center",
            color: "var(--neo-muted)",
            fontSize: "0.8rem",
            marginTop: "2rem",
          }}
        >
          Showing sample profiles. Connect a database to load real people.
        </p>
      </div>
    </div>
  );
}
