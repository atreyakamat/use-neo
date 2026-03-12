import Link from "next/link";
import { ArrowLeft, CalendarCheck, Plus, Clock, MapPin } from "lucide-react";

export const metadata = {
  title: "Bookings | use-neo",
  description: "Manage and schedule bookings.",
};

const mockBookings = [
  {
    id: "1",
    title: "Onboarding Session",
    startTime: "2026-03-15T10:00:00",
    endTime: "2026-03-15T11:00:00",
    status: "CONFIRMED",
    location: "Zoom",
  },
  {
    id: "2",
    title: "Profile Review",
    startTime: "2026-03-18T14:00:00",
    endTime: "2026-03-18T14:30:00",
    status: "REQUESTED",
    location: "Google Meet",
  },
  {
    id: "3",
    title: "Check-in Call",
    startTime: "2026-03-22T09:00:00",
    endTime: "2026-03-22T09:30:00",
    status: "PENDING",
    location: "Teams",
  },
];

const statusStyles: Record<string, string> = {
  CONFIRMED: "badge-green",
  REQUESTED: "badge-accent",
  PENDING: "badge-orange",
  CANCELLED: "badge-red",
};

export default function BookingsPage() {
  return (
    <div style={{ minHeight: "100vh", background: "var(--neo-bg)", padding: "2rem 0" }}>
      <div className="container-app" style={{ maxWidth: 800 }}>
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
                background: "var(--neo-teal-glow)",
                border: "1px solid rgba(34,211,238,0.3)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "var(--neo-teal)",
                marginBottom: "1rem",
              }}
            >
              <CalendarCheck size={24} />
            </div>
            <h1
              style={{
                fontSize: "2rem",
                fontWeight: 800,
                letterSpacing: "-0.03em",
                marginBottom: "0.4rem",
              }}
            >
              Bookings
            </h1>
            <p style={{ color: "var(--neo-muted)", fontSize: "0.95rem" }}>
              Schedule and manage appointments and sessions.
            </p>
          </div>

          <button
            className="btn btn-primary"
            style={{ padding: "0.625rem 1.25rem", alignSelf: "flex-end" }}
          >
            <Plus size={16} />
            New Booking
          </button>
        </div>

        {/* Bookings list */}
        <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          {mockBookings.map((b) => {
            const start = new Date(b.startTime);
            const end = new Date(b.endTime);

            return (
              <div key={b.id} className="card card-hover" style={{ padding: "1.5rem" }}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                    gap: "1rem",
                    flexWrap: "wrap",
                  }}
                >
                  <div style={{ flex: 1 }}>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "0.75rem",
                        marginBottom: "0.75rem",
                        flexWrap: "wrap",
                      }}
                    >
                      <h3 style={{ fontWeight: 700, fontSize: "1rem" }}>{b.title}</h3>
                      <span className={`badge ${statusStyles[b.status] ?? "badge-accent"}`}>
                        {b.status}
                      </span>
                    </div>

                    <div style={{ display: "flex", gap: "1.5rem", flexWrap: "wrap" }}>
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "0.4rem",
                          color: "var(--neo-muted)",
                          fontSize: "0.85rem",
                        }}
                      >
                        <Clock size={13} />
                        {start.toLocaleDateString("en-US", { month: "short", day: "numeric" })}{" "}
                        · {start.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", hour12: true })} –{" "}
                        {end.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", hour12: true })}
                      </div>

                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "0.4rem",
                          color: "var(--neo-muted)",
                          fontSize: "0.85rem",
                        }}
                      >
                        <MapPin size={13} />
                        {b.location}
                      </div>
                    </div>
                  </div>

                  <div style={{ display: "flex", gap: "0.5rem" }}>
                    <button className="btn btn-ghost" style={{ padding: "0.4rem 0.875rem", fontSize: "0.8rem" }}>
                      Edit
                    </button>
                    <button
                      className="btn btn-ghost"
                      style={{ padding: "0.4rem 0.875rem", fontSize: "0.8rem", color: "var(--neo-red)", borderColor: "rgba(248,113,113,0.2)" }}
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Empty state hint */}
        <p
          style={{
            textAlign: "center",
            color: "var(--neo-muted)",
            fontSize: "0.8rem",
            marginTop: "2rem",
          }}
        >
          Showing sample bookings. Connect a database to load real data.
        </p>
      </div>
    </div>
  );
}
