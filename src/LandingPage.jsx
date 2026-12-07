export default function LandingPage({
    onOpenDiscover,
    onOpenLogin,
    registeredCount = 0,
}) {
    const palette = {
        pageBg: "#FAF8F3",
        surface: "#FFFFFF",
        ink: "#202522",
        muted: "#5C635E",
        primary: "#185844",
        onPrimary: "#FFFFFF",
        sageBg: "#E3EFE6",
        sageText: "#185844",
        sidebarBg: "#141A17",
        sidebarActive: "#185844",
        sidebarText: "#C9D1CC",
        border: "#E5E0D5",
    };

    return (
        <div
            style={{
                width: "100%",
                minHeight: "100vh",
                backgroundColor: palette.pageBg,
                color: palette.ink,
                fontFamily: "'DM Sans', system-ui, sans-serif",
            }}
        >
            <style>{`
        .relay-lp-heading { font-family: 'Bricolage Grotesque', system-ui, sans-serif; }
        .relay-lp-hero-grid {
          display: grid;
          grid-template-columns: minmax(0, 1.05fr) minmax(0, 1fr);
          gap: 36px;
          align-items: center;
        }
        .relay-lp-features-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 20px;
        }
        @media (max-width: 900px) {
          .relay-lp-hero-grid { grid-template-columns: 1fr; }
          .relay-lp-features-grid { grid-template-columns: 1fr; }
        }
      `}</style>

            {/* Top Navigation Bar */}
            <header
                style={{
                    width: "100%",
                    backgroundColor: palette.surface,
                    borderBottom: `1px solid ${palette.border}`,
                    position: "sticky",
                    top: 0,
                    zIndex: 20,
                }}
            >
                <div
                    style={{
                        maxWidth: "1240px",
                        margin: "0 auto",
                        padding: "14px 28px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: "16px",
                        flexWrap: "wrap",
                    }}
                >
                    <a
                        href="#top"
                        style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "10px",
                            textDecoration: "none",
                            color: palette.ink,
                        }}
                    >
                        <span
                            style={{
                                width: "30px",
                                height: "30px",
                                borderRadius: "9px",
                                backgroundColor: palette.primary,
                                color: palette.onPrimary,
                                display: "inline-flex",
                                alignItems: "center",
                                justifyContent: "center",
                                fontWeight: 800,
                                fontSize: "16px",
                            }}
                        >
                            R
                        </span>
                        <span
                            className="relay-lp-heading"
                            style={{ fontSize: "21px", fontWeight: 800, letterSpacing: "-0.02em" }}
                        >
                            relay
                        </span>
                    </a>

                    <nav
                        aria-label="Landing navigation"
                        style={{ display: "flex", alignItems: "center", gap: "24px", fontSize: "14px", fontWeight: 500 }}
                    >
                        <a href="#top" style={{ color: palette.ink, textDecoration: "none", fontWeight: 700 }}>Home</a>
                        <a href="#features" style={{ color: palette.muted, textDecoration: "none" }}>Features</a>
                        <button
                            type="button"
                            onClick={onOpenDiscover}
                            style={{
                                background: "none",
                                border: "none",
                                padding: 0,
                                color: palette.primary,
                                fontSize: "14px",
                                fontWeight: 700,
                                fontFamily: "inherit",
                                cursor: "pointer",
                            }}
                        >
                            Discover Events{registeredCount > 0 ? ` (${registeredCount})` : ""}
                        </button>
                        <a href="#about" style={{ color: palette.muted, textDecoration: "none" }}>About</a>
                    </nav>

                    <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                        <button
                            type="button"
                            onClick={onOpenLogin}
                            style={{
                                background: "none",
                                border: "none",
                                padding: "8px 12px",
                                color: palette.ink,
                                fontSize: "14px",
                                fontWeight: 600,
                                fontFamily: "inherit",
                                cursor: "pointer",
                            }}
                        >
                            Login
                        </button>
                        <button
                            type="button"
                            onClick={onOpenDiscover}
                            style={{
                                backgroundColor: palette.primary,
                                color: palette.onPrimary,
                                border: "none",
                                borderRadius: "10px",
                                padding: "9px 16px",
                                fontSize: "14px",
                                fontWeight: 700,
                                fontFamily: "inherit",
                                cursor: "pointer",
                            }}
                        >
                            Get started
                        </button>
                    </div>
                </div>
            </header>

            {/* Hero Section */}
            <section id="top" style={{ maxWidth: "1240px", margin: "0 auto", padding: "52px 28px 44px" }}>
                <div className="relay-lp-hero-grid">
                    <div>
                        <div
                            style={{
                                display: "inline-flex",
                                alignItems: "center",
                                gap: "6px",
                                backgroundColor: palette.sageBg,
                                color: palette.sageText,
                                padding: "5px 12px",
                                borderRadius: "999px",
                                fontSize: "12.5px",
                                fontWeight: 700,
                                marginBottom: "16px",
                            }}
                        >
                            <span>•</span>
                            <span>Club operations for colleges</span>
                        </div>

                        <h1
                            className="relay-lp-heading"
                            style={{
                                fontSize: "clamp(34px, 4.6vw, 52px)",
                                lineHeight: 1.08,
                                fontWeight: 800,
                                letterSpacing: "-0.025em",
                                margin: "0 0 16px",
                                color: palette.ink,
                            }}
                        >
                            Everything your clubs need. All in one place.
                        </h1>

                        <p
                            style={{
                                margin: "0 0 24px",
                                fontSize: "16px",
                                lineHeight: 1.6,
                                color: palette.muted,
                                maxWidth: "500px",
                            }}
                        >
                            Relay brings events, teams, tasks and club operations together in one organised workspace.
                        </p>

                        <div style={{ display: "flex", alignItems: "center", gap: "12px", flexWrap: "wrap", marginBottom: "32px" }}>
                            <button
                                type="button"
                                onClick={onOpenDiscover}
                                style={{
                                    backgroundColor: palette.primary,
                                    color: palette.onPrimary,
                                    border: "none",
                                    borderRadius: "10px",
                                    padding: "11px 18px",
                                    fontSize: "14px",
                                    fontWeight: 700,
                                    fontFamily: "inherit",
                                    cursor: "pointer",
                                }}
                            >
                                Explore Relay →
                            </button>
                            <a
                                href="#features"
                                style={{
                                    backgroundColor: palette.surface,
                                    color: palette.ink,
                                    border: `1px solid ${palette.border}`,
                                    borderRadius: "10px",
                                    padding: "11px 18px",
                                    fontSize: "14px",
                                    fontWeight: 600,
                                    textDecoration: "none",
                                }}
                            >
                                Learn more
                            </a>
                        </div>

                        <div
                            style={{
                                display: "grid",
                                gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
                                gap: "16px",
                                borderTop: `1px solid ${palette.border}`,
                                paddingTop: "20px",
                            }}
                        >
                            <div>
                                <div style={{ fontWeight: 700, fontSize: "14px", color: palette.ink }}>Workspaces</div>
                                <div style={{ fontSize: "12.5px", color: palette.muted, marginTop: "2px" }}>One per club</div>
                            </div>
                            <div>
                                <div style={{ fontWeight: 700, fontSize: "14px", color: palette.ink }}>Roles</div>
                                <div style={{ fontSize: "12.5px", color: palette.muted, marginTop: "2px" }}>Member, lead, admin</div>
                            </div>
                            <div>
                                <div style={{ fontWeight: 700, fontSize: "14px", color: palette.ink }}>Privacy</div>
                                <div style={{ fontSize: "12.5px", color: palette.muted, marginTop: "2px" }}>Club-isolated data</div>
                            </div>
                        </div>
                    </div>

                    {/* Right Workspace Preview Card */}
                    <div
                        style={{
                            backgroundColor: palette.surface,
                            border: `1px solid ${palette.border}`,
                            borderRadius: "18px",
                            overflow: "hidden",
                            display: "grid",
                            gridTemplateColumns: "152px minmax(0, 1fr)",
                        }}
                    >
                        <div
                            style={{
                                backgroundColor: palette.sidebarBg,
                                color: palette.sidebarText,
                                padding: "18px 12px",
                                display: "flex",
                                flexDirection: "column",
                                gap: "6px",
                            }}
                        >
                            <div
                                className="relay-lp-heading"
                                style={{ color: palette.onPrimary, fontWeight: 800, fontSize: "16px", padding: "0 8px 10px" }}
                            >
                                relay
                            </div>
                            {["Home", "Discover Events", "Clubs", "Tasks", "Resources"].map((item, idx) => (
                                <div
                                    key={item}
                                    onClick={idx === 1 ? onOpenDiscover : undefined}
                                    style={{
                                        padding: "8px 10px",
                                        borderRadius: "8px",
                                        fontSize: "12.5px",
                                        fontWeight: idx === 0 ? 700 : 500,
                                        backgroundColor: idx === 0 ? palette.sidebarActive : "transparent",
                                        color: idx === 0 ? palette.onPrimary : palette.sidebarText,
                                        cursor: idx === 1 ? "pointer" : "default",
                                    }}
                                >
                                    {item}
                                </div>
                            ))}
                        </div>

                        <div style={{ padding: "20px", display: "flex", flexDirection: "column", gap: "14px" }}>
                            <div>
                                <div className="relay-lp-heading" style={{ fontSize: "18px", fontWeight: 700, color: palette.ink }}>
                                    Good morning, Swara
                                </div>
                                <div style={{ fontSize: "12.5px", color: palette.muted }}>
                                    Here&apos;s what&apos;s happening across your clubs.
                                </div>
                            </div>

                            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "8px" }}>
                                {[
                                    { label: "Clubs", value: "2" },
                                    { label: "Upcoming", value: "3" },
                                    { label: "Pending Tasks", value: "4" },
                                ].map((stat) => (
                                    <div
                                        key={stat.label}
                                        style={{
                                            border: `1px solid ${palette.border}`,
                                            backgroundColor: palette.pageBg,
                                            borderRadius: "10px",
                                            padding: "10px 8px",
                                            textAlign: "center",
                                        }}
                                    >
                                        <div style={{ fontSize: "11px", color: palette.muted }}>{stat.label}</div>
                                        <div className="relay-lp-heading" style={{ fontSize: "18px", fontWeight: 800, color: palette.ink, marginTop: "2px" }}>
                                            {stat.value}
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div style={{ fontSize: "12px", fontWeight: 700, color: palette.ink }}>Upcoming events</div>

                            {[
                                { title: "Founders' Fireside", meta: "E-Cell • 5:00 PM" },
                                { title: "Figma Workshop", meta: "Design Club • 2:00 PM" },
                            ].map((ev) => (
                                <div
                                    key={ev.title}
                                    onClick={onOpenDiscover}
                                    style={{
                                        border: `1px solid ${palette.border}`,
                                        borderRadius: "10px",
                                        padding: "10px 12px",
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "space-between",
                                        gap: "8px",
                                        cursor: "pointer",
                                    }}
                                >
                                    <div>
                                        <div style={{ fontSize: "13px", fontWeight: 700, color: palette.ink }}>{ev.title}</div>
                                        <div style={{ fontSize: "11.5px", color: palette.muted }}>{ev.meta}</div>
                                    </div>
                                    <span
                                        style={{
                                            backgroundColor: palette.sageBg,
                                            color: palette.sageText,
                                            fontSize: "11px",
                                            fontWeight: 700,
                                            padding: "4px 9px",
                                            borderRadius: "999px",
                                        }}
                                    >
                                        Registered
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section
                id="features"
                style={{
                    maxWidth: "1240px",
                    margin: "0 auto",
                    padding: "36px 28px 64px",
                    borderTop: `1px solid ${palette.border}`,
                }}
            >
                <div style={{ textAlign: "center", marginBottom: "28px" }}>
                    <div
                        style={{
                            fontSize: "12px",
                            fontWeight: 700,
                            textTransform: "uppercase",
                            letterSpacing: "0.08em",
                            color: palette.primary,
                            marginBottom: "6px",
                        }}
                    >
                        Features
                    </div>
                    <h2
                        className="relay-lp-heading"
                        style={{ fontSize: "clamp(24px, 3vw, 32px)", fontWeight: 800, margin: 0, color: palette.ink }}
                    >
                        One workspace for the organised side of club life.
                    </h2>
                </div>

                <div className="relay-lp-features-grid">
                    {[
                        {
                            title: "Club Workspaces",
                            desc: "A dedicated, private workspace for every club with isolated members, tasks, and resources.",
                        },
                        {
                            title: "Event Management",
                            desc: "Publish events, manage registrations, and track attendance without scattered spreadsheets.",
                        },
                        {
                            title: "Task Assignments",
                            desc: "Assign responsibilities, monitor deadlines, and track progress across every club team.",
                        },
                    ].map((feat) => (
                        <div
                            key={feat.title}
                            style={{
                                backgroundColor: palette.surface,
                                border: `1px solid ${palette.border}`,
                                borderRadius: "16px",
                                padding: "22px",
                            }}
                        >
                            <h3 className="relay-lp-heading" style={{ fontSize: "18px", fontWeight: 700, margin: "0 0 8px", color: palette.ink }}>
                                {feat.title}
                            </h3>
                            <p style={{ margin: 0, fontSize: "14px", lineHeight: 1.55, color: palette.muted }}>
                                {feat.desc}
                            </p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Footer */}
            <footer
                id="about"
                style={{
                    textAlign: "center",
                    padding: "24px",
                    borderTop: `1px solid ${palette.border}`,
                    color: palette.muted,
                    fontSize: "13px",
                    backgroundColor: palette.surface,
                }}
            >
                Relay — Centralized College Club Management
            </footer>
        </div>
    );
}