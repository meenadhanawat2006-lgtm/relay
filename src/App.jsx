import { useState } from "react";

const SAMPLE_EVENTS = [
  {
    id: 1,
    title: "Founders' Fireside: Building in College",
    club: "E-Cell",
    date: "Thu, 5 Dec • 5:00 PM",
    location: "Seminar Hall A",
    category: "Entrepreneurship",
  },
  {
    id: 2,
    title: "Figma to Prototype Workshop",
    club: "Design Club",
    date: "Sat, 7 Dec • 2:00 PM",
    location: "Design Lab",
    category: "Design",
  },
  {
    id: 3,
    title: "Portfolio Review Evening",
    club: "Design Club",
    date: "Mon, 9 Dec • 4:30 PM",
    location: "Studio 2",
    category: "Career",
  },
];

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [registeredIds, setRegisteredIds] = useState([]);

  const categories = ["All", "Entrepreneurship", "Design", "Career"];

  const visibleEvents =
    selectedCategory === "All"
      ? SAMPLE_EVENTS
      : SAMPLE_EVENTS.filter((event) => event.category === selectedCategory);

  function toggleRegister(id) {
    setRegisteredIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }

  return (
    <div style={{ fontFamily: "system-ui, -apple-system, sans-serif", color: "#0f172a", background: "#f8fafc", minHeight: "100vh" }}>
      {/* Top Navigation */}
      <header
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "16px 40px",
          background: "#ffffff",
          borderBottom: "1px solid #e2e8f0",
          position: "sticky",
          top: 0,
          zIndex: 10,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "8px", fontWeight: 700, fontSize: "20px", color: "#0f172a" }}>
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              width: "28px",
              height: "28px",
              borderRadius: "8px",
              background: "#2563eb",
              color: "#ffffff",
              fontSize: "15px",
            }}
          >
            R
          </span>
          relay
        </div>

        <nav style={{ display: "flex", gap: "28px", fontSize: "14px", fontWeight: 500 }}>
          <a href="#home" style={{ textDecoration: "none", color: "#334155" }}>Home</a>
          <a href="#features" style={{ textDecoration: "none", color: "#334155" }}>Features</a>
          <a href="#discover" style={{ textDecoration: "none", color: "#334155" }}>Discover Events</a>
          <a href="#about" style={{ textDecoration: "none", color: "#334155" }}>About</a>
        </nav>

        <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
          <a
            href="#discover"
            style={{ textDecoration: "none", color: "#334155", fontSize: "14px", fontWeight: 500 }}
          >
            Login
          </a>
          <a
            href="#discover"
            style={{
              padding: "8px 16px",
              background: "#2563eb",
              color: "#ffffff",
              borderRadius: "8px",
              textDecoration: "none",
              fontWeight: 600,
              fontSize: "14px",
            }}
          >
            Get started
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <section
        id="home"
        style={{
          maxWidth: "1120px",
          margin: "0 auto",
          padding: "64px 24px",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
          gap: "40px",
          alignItems: "center",
        }}
      >
        {/* Left Column */}
        <div>
          <p style={{ fontSize: "13px", color: "#2563eb", fontWeight: 600, marginBottom: "12px" }}>
            • Club operations for colleges
          </p>
          <h1 style={{ fontSize: "44px", lineHeight: 1.15, fontWeight: 800, margin: "0 0 18px", letterSpacing: "-0.02em" }}>
            Everything your clubs need. All in one place.
          </h1>
          <p style={{ fontSize: "16px", lineHeight: 1.6, color: "#475569", marginBottom: "28px" }}>
            Relay brings events, teams, tasks and club operations together in one organised workspace.
          </p>

          <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", marginBottom: "40px" }}>
            <a
              href="#discover"
              style={{
                padding: "12px 22px",
                background: "#2563eb",
                color: "#ffffff",
                borderRadius: "8px",
                textDecoration: "none",
                fontWeight: 600,
                fontSize: "14px",
              }}
            >
              Explore Relay →
            </a>
            <a
              href="#features"
              style={{
                padding: "12px 22px",
                background: "#ffffff",
                color: "#0f172a",
                border: "1px solid #cbd5e1",
                borderRadius: "8px",
                textDecoration: "none",
                fontWeight: 600,
                fontSize: "14px",
              }}
            >
              Learn more
            </a>
          </div>

          {/* Mini Highlights */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "16px", borderTop: "1px solid #e2e8f0", paddingTop: "20px" }}>
            <div>
              <div style={{ fontWeight: 700, fontSize: "14px" }}>Workspaces</div>
              <div style={{ fontSize: "12px", color: "#64748b", marginTop: "2px" }}>One per club</div>
            </div>
            <div>
              <div style={{ fontWeight: 700, fontSize: "14px" }}>Roles</div>
              <div style={{ fontSize: "12px", color: "#64748b", marginTop: "2px" }}>Member, lead, admin</div>
            </div>
            <div>
              <div style={{ fontWeight: 700, fontSize: "14px" }}>Privacy</div>
              <div style={{ fontSize: "12px", color: "#64748b", marginTop: "2px" }}>Club-isolated data</div>
            </div>
          </div>
        </div>

        {/* Right Column: Workspace Preview Card */}
        <div
          style={{
            background: "#ffffff",
            border: "1px solid #e2e8f0",
            borderRadius: "16px",
            overflow: "hidden",
            boxShadow: "0 10px 25px -5px rgba(15, 23, 42, 0.08)",
            display: "grid",
            gridTemplateColumns: "150px 1fr",
          }}
        >
          {/* Mini Dark Sidebar */}
          <div style={{ background: "#0f172a", color: "#cbd5e1", padding: "16px 12px", fontSize: "12px" }}>
            <div style={{ color: "#ffffff", fontWeight: 700, fontSize: "14px", marginBottom: "16px" }}>relay</div>
            <div style={{ padding: "6px 8px", borderRadius: "6px", background: "#1e293b", color: "#ffffff", marginBottom: "6px" }}>
              Overview
            </div>
            <div style={{ padding: "6px 8px", marginBottom: "6px" }}>Discover Events</div>
            <div style={{ padding: "6px 8px", marginBottom: "6px" }}>My Clubs</div>
            <div style={{ padding: "6px 8px", marginBottom: "6px" }}>Tasks</div>
            <div style={{ padding: "6px 8px" }}>Resources</div>
          </div>

          {/* Mini Dashboard Preview */}
          <div style={{ padding: "18px" }}>
            <div style={{ fontWeight: 700, fontSize: "15px", marginBottom: "4px" }}>Good morning, Swara</div>
            <div style={{ fontSize: "11px", color: "#64748b", marginBottom: "14px" }}>
              Here's what's happening across your clubs.
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "8px", marginBottom: "16px" }}>
              <div style={{ background: "#f8fafc", padding: "10px", borderRadius: "8px", border: "1px solid #e2e8f0" }}>
                <div style={{ fontSize: "10px", color: "#64748b" }}>My Clubs</div>
                <div style={{ fontWeight: 700, fontSize: "16px" }}>2</div>
              </div>
              <div style={{ background: "#f8fafc", padding: "10px", borderRadius: "8px", border: "1px solid #e2e8f0" }}>
                <div style={{ fontSize: "10px", color: "#64748b" }}>Upcoming</div>
                <div style={{ fontWeight: 700, fontSize: "16px" }}>3</div>
              </div>
              <div style={{ background: "#f8fafc", padding: "10px", borderRadius: "8px", border: "1px solid #e2e8f0" }}>
                <div style={{ fontSize: "10px", color: "#64748b" }}>Pending Tasks</div>
                <div style={{ fontWeight: 700, fontSize: "16px" }}>4</div>
              </div>
            </div>

            <div style={{ fontSize: "11px", fontWeight: 700, color: "#334155", marginBottom: "8px" }}>Upcoming events</div>
            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              <div style={{ padding: "8px 10px", border: "1px solid #e2e8f0", borderRadius: "8px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <div style={{ fontSize: "12px", fontWeight: 600 }}>Founders' Fireside</div>
                  <div style={{ fontSize: "10px", color: "#64748b" }}>E-Cell • 5:00 PM</div>
                </div>
                <span style={{ fontSize: "10px", background: "#eff6ff", color: "#2563eb", padding: "3px 8px", borderRadius: "999px", fontWeight: 600 }}>
                  Registered
                </span>
              </div>
              <div style={{ padding: "8px 10px", border: "1px solid #e2e8f0", borderRadius: "8px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <div style={{ fontSize: "12px", fontWeight: 600 }}>Figma Workshop</div>
                  <div style={{ fontSize: "10px", color: "#64748b" }}>Design Club • 2:00 PM</div>
                </div>
                <span style={{ fontSize: "10px", background: "#eff6ff", color: "#2563eb", padding: "3px 8px", borderRadius: "999px", fontWeight: 600 }}>
                  Registered
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" style={{ background: "#ffffff", borderTop: "1px solid #e2e8f0", borderBottom: "1px solid #e2e8f0", padding: "56px 24px" }}>
        <div style={{ maxWidth: "1120px", margin: "0 auto" }}>
          <p style={{ fontSize: "13px", color: "#2563eb", fontWeight: 600, marginBottom: "6px" }}>Features</p>
          <h2 style={{ fontSize: "28px", margin: "0 0 28px" }}>One workspace for the organised side of club life.</h2>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "20px" }}>
            <div style={{ padding: "20px", border: "1px solid #e2e8f0", borderRadius: "12px" }}>
              <h3 style={{ margin: "0 0 8px", fontSize: "17px" }}>Club Workspaces</h3>
              <p style={{ margin: 0, fontSize: "14px", color: "#475569", lineHeight: 1.5 }}>
                A dedicated, private workspace for every club with isolated members, tasks, and resources.
              </p>
            </div>
            <div style={{ padding: "20px", border: "1px solid #e2e8f0", borderRadius: "12px" }}>
              <h3 style={{ margin: "0 0 8px", fontSize: "17px" }}>Event Management</h3>
              <p style={{ margin: 0, fontSize: "14px", color: "#475569", lineHeight: 1.5 }}>
                Publish events, manage registrations, and track attendance without scattered spreadsheets.
              </p>
            </div>
            <div style={{ padding: "20px", border: "1px solid #e2e8f0", borderRadius: "12px" }}>
              <h3 style={{ margin: "0 0 8px", fontSize: "17px" }}>Task Assignments</h3>
              <p style={{ margin: 0, fontSize: "14px", color: "#475569", lineHeight: 1.5 }}>
                Assign responsibilities, monitor deadlines, and track progress across every club team.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Discover Events Section */}
      <section id="discover" style={{ maxWidth: "1120px", margin: "0 auto", padding: "56px 24px 72px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "12px", marginBottom: "24px" }}>
          <div>
            <h2 style={{ margin: 0, fontSize: "26px" }}>Discover Events</h2>
            <p style={{ margin: "4px 0 0", color: "#64748b", fontSize: "14px" }}>
              Browse upcoming sessions across campus clubs
            </p>
          </div>

          <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                style={{
                  padding: "7px 14px",
                  borderRadius: "999px",
                  border: "1px solid #cbd5e1",
                  background: selectedCategory === cat ? "#2563eb" : "#ffffff",
                  color: selectedCategory === cat ? "#ffffff" : "#334155",
                  cursor: "pointer",
                  fontSize: "13px",
                  fontWeight: 500,
                }}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "18px" }}>
          {visibleEvents.map((event) => {
            const isRegistered = registeredIds.includes(event.id);
            return (
              <div
                key={event.id}
                style={{
                  background: "#ffffff",
                  border: "1px solid #e2e8f0",
                  borderRadius: "12px",
                  padding: "20px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  gap: "14px",
                }}
              >
                <div>
                  <div style={{ fontSize: "12px", fontWeight: 600, color: "#2563eb" }}>{event.club}</div>
                  <h3 style={{ margin: "6px 0", fontSize: "18px" }}>{event.title}</h3>
                  <div style={{ fontSize: "13px", color: "#475569" }}>{event.date}</div>
                  <div style={{ fontSize: "13px", color: "#64748b", marginTop: "2px" }}>{event.location}</div>
                </div>

                <button
                  onClick={() => toggleRegister(event.id)}
                  style={{
                    padding: "9px 14px",
                    borderRadius: "8px",
                    border: isRegistered ? "1px solid #2563eb" : "none",
                    background: isRegistered ? "#eff6ff" : "#2563eb",
                    color: isRegistered ? "#2563eb" : "#ffffff",
                    fontWeight: 600,
                    cursor: "pointer",
                  }}
                >
                  {isRegistered ? "Registered ✓" : "Register"}
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* Footer */}
      <footer id="about" style={{ textAlign: "center", padding: "24px", borderTop: "1px solid #e2e8f0", color: "#64748b", fontSize: "13px" }}>
        Relay — Centralized College Club Management
      </footer>
    </div>
  );
}