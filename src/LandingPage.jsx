import React, { useState } from "react";

export default function LandingPage({
    onNavigate,
    onSelectNav,
    setActiveNav,
    onExplore,
    onOpenEvents,
    onOpenClubs,
    onLogin,
    eventsCount = 11,
    clubsCount = "15+",
}) {
    const [hoveredCard, setHoveredCard] = useState(null);
    const [exploreHovered, setExploreHovered] = useState(false);

    const goToSection = (sectionId) => {
        if (sectionId === "discover" && typeof onOpenEvents === "function") {
            onOpenEvents();
            return;
        }
        if (sectionId === "clubs" && typeof onOpenClubs === "function") {
            onOpenClubs();
            return;
        }
        if (typeof onNavigate === "function") {
            onNavigate(sectionId);
            return;
        }
        if (typeof onSelectNav === "function") {
            onSelectNav(sectionId);
            return;
        }
        if (typeof setActiveNav === "function") {
            setActiveNav(sectionId);
            return;
        }
        if (typeof onExplore === "function") {
            onExplore(sectionId);
        }
    };

    const handleExploreRelay = () => {
        if (typeof onExplore === "function") {
            onExplore();
            return;
        }
        goToSection("home");
    };

    return (
        <div
            style={{
                minHeight: "100vh",
                width: "100%",
                backgroundColor: "#F8F6F0",
                backgroundImage:
                    "radial-gradient(circle at 50% 18%, #FFFFFF 0%, #F8F6F0 65%, #F2EEE4 100%)",
                color: "#181C24",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                padding: "24px 28px 28px",
                boxSizing: "border-box",
                fontFamily:
                    'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
            }}
        >
            {/* Top Bar with Login Button */}
            <header
                style={{
                    width: "100%",
                    maxWidth: "1240px",
                    margin: "0 auto",
                    display: "flex",
                    justifyContent: "flex-end",
                    alignItems: "center",
                }}
            >
                <button
                    type="button"
                    onClick={() => {
                        if (typeof onLogin === "function") {
                            onLogin();
                        } else {
                            goToSection("discover");
                        }
                    }}
                    style={{
                        backgroundColor: "#FFFFFF",
                        color: "#1C1B18",
                        border: "1px solid #DFD9CC",
                        borderRadius: "10px",
                        padding: "8px 18px",
                        fontSize: "14px",
                        fontWeight: 600,
                        cursor: "pointer",
                        boxShadow: "0 2px 6px rgba(24, 28, 36, 0.05)",
                        transition: "all 180ms ease",
                    }}
                    onMouseEnter={(e) => {
                        e.currentTarget.style.backgroundColor = "#F3EFE6";
                        e.currentTarget.style.borderColor = "#CFC7B6";
                    }}
                    onMouseLeave={(e) => {
                        e.currentTarget.style.backgroundColor = "#FFFFFF";
                        e.currentTarget.style.borderColor = "#DFD9CC";
                    }}
                >
                    Login
                </button>
            </header>

            {/* Center Hero + Explore Relay CTA + BookMyShow-Style Category Cards */}
            <main
                style={{
                    width: "100%",
                    maxWidth: "920px",
                    margin: "0 auto",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    textAlign: "center",
                    padding: "12px 0",
                }}
            >
                {/* Relay Logo Mark */}
                <div
                    style={{
                        width: "68px",
                        height: "68px",
                        borderRadius: "18px",
                        background: "linear-gradient(145deg, #3B66F5 0%, #2448D8 100%)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        boxShadow: "0 12px 26px rgba(37, 74, 224, 0.25)",
                        marginBottom: "14px",
                    }}
                >
                    <svg
                        width="34"
                        height="34"
                        viewBox="0 0 36 36"
                        fill="none"
                        aria-hidden="true"
                    >
                        <path
                            d="M11 27V15.5C11 11.3579 14.3579 8 18.5 8H25V14.5H19.5C18.1193 14.5 17 15.6193 17 17V27H11Z"
                            fill="#FFFFFF"
                        />
                        <rect
                            x="11"
                            y="8"
                            width="6"
                            height="9"
                            rx="2"
                            fill="rgba(255,255,255,0.42)"
                        />
                    </svg>
                </div>

                {/* Brand Name & Tagline */}
                <h1
                    style={{
                        margin: 0,
                        fontSize: "clamp(36px, 5vw, 48px)",
                        fontWeight: 800,
                        letterSpacing: "-0.03em",
                        color: "#151922",
                        lineHeight: 1.1,
                    }}
                >
                    Relay
                </h1>

                <p
                    style={{
                        margin: "8px 0 12px",
                        fontSize: "17px",
                        color: "#525866",
                        fontWeight: 400,
                    }}
                >
                    Your campus events &amp; clubs hub
                </p>

                {/* Campus Location Pill */}
                <div
                    style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "6px",
                        padding: "5px 14px",
                        borderRadius: "999px",
                        backgroundColor: "#F4F0E6",
                        border: "1px solid #E2DDD2",
                        fontSize: "12.5px",
                        fontWeight: 600,
                        color: "#4B4840",
                        marginBottom: "18px",
                    }}
                >
                    <svg
                        width="13"
                        height="13"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    >
                        <path d="M12 21s-6-5.33-6-10a6 6 0 1 1 12 0c0 4.67-6 10-6 10z" />
                        <circle cx="12" cy="11" r="2.2" />
                    </svg>
                    <span>JSPM RSCOE</span>
                </div>

                {/* Primary Explore Relay CTA */}
                <button
                    type="button"
                    onClick={handleExploreRelay}
                    onMouseEnter={() => setExploreHovered(true)}
                    onMouseLeave={() => setExploreHovered(false)}
                    style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "10px",
                        background: exploreHovered
                            ? "linear-gradient(135deg, #244EE8 0%, #1C3FC4 100%)"
                            : "linear-gradient(135deg, #2D5BFF 0%, #2448D8 100%)",
                        color: "#FFFFFF",
                        border: "none",
                        borderRadius: "999px",
                        padding: "12px 26px",
                        fontSize: "15px",
                        fontWeight: 700,
                        letterSpacing: "-0.01em",
                        cursor: "pointer",
                        boxShadow: exploreHovered
                            ? "0 12px 24px rgba(45, 91, 255, 0.34)"
                            : "0 8px 18px rgba(45, 91, 255, 0.25)",
                        transform: exploreHovered ? "translateY(-2px)" : "translateY(0)",
                        transition: "all 180ms ease",
                        marginBottom: "28px",
                    }}
                >
                    <span>Explore Relay</span>
                    <span aria-hidden="true">→</span>
                </button>

                {/* Two Main Cards Grid */}
                <div
                    style={{
                        width: "100%",
                        display: "grid",
                        gridTemplateColumns: "repeat(auto-fit, minmax(310px, 1fr))",
                        gap: "24px",
                        textAlign: "left",
                    }}
                >
                    {/* Card 1: Events */}
                    <div
                        role="button"
                        tabIndex={0}
                        onClick={() => goToSection("discover")}
                        onKeyDown={(e) => {
                            if (e.key === "Enter" || e.key === " ") {
                                e.preventDefault();
                                goToSection("discover");
                            }
                        }}
                        onMouseEnter={() => setHoveredCard("events")}
                        onMouseLeave={() => setHoveredCard(null)}
                        style={{
                            backgroundColor: "#FFFFFF",
                            borderRadius: "20px",
                            padding: "14px 14px 22px",
                            border:
                                hoveredCard === "events"
                                    ? "1px solid #2D5BFF"
                                    : "1px solid #E6E1D6",
                            boxShadow:
                                hoveredCard === "events"
                                    ? "0 20px 38px rgba(24, 28, 36, 0.11)"
                                    : "0 10px 26px rgba(24, 28, 36, 0.06)",
                            transform:
                                hoveredCard === "events" ? "translateY(-5px)" : "translateY(0)",
                            transition: "all 220ms cubic-bezier(0.22, 1, 0.36, 1)",
                            cursor: "pointer",
                            display: "flex",
                            flexDirection: "column",
                        }}
                    >
                        {/* Events Illustrated Banner */}
                        <div
                            style={{
                                position: "relative",
                                height: "164px",
                                borderRadius: "14px",
                                overflow: "hidden",
                                background:
                                    "linear-gradient(135deg, #FF7B54 0%, #FF5E7E 48%, #4F5BD5 100%)",
                                marginBottom: "18px",
                            }}
                        >
                            <svg
                                viewBox="0 0 400 180"
                                width="100%"
                                height="100%"
                                preserveAspectRatio="xMidYMid slice"
                                aria-hidden="true"
                            >
                                <polygon
                                    points="310,0 245,180 345,180"
                                    fill="rgba(255,244,180,0.22)"
                                />
                                <polygon
                                    points="355,0 300,180 395,180"
                                    fill="rgba(255,244,180,0.16)"
                                />
                                <path
                                    d="M0,12 Q85,42 175,10"
                                    stroke="#232946"
                                    strokeWidth="2.5"
                                    fill="none"
                                />
                                <polygon points="22,19 38,24 27,37" fill="#FFD166" />
                                <polygon points="56,27 74,29 63,43" fill="#06D6A0" />
                                <polygon points="92,28 110,26 101,41" fill="#FFFFFF" />
                                <polygon points="128,22 145,17 139,33" fill="#FFD166" />

                                <g transform="translate(68, 42) rotate(-7)">
                                    <rect
                                        x="0"
                                        y="8"
                                        width="76"
                                        height="72"
                                        rx="10"
                                        fill="#FFFDF9"
                                        stroke="#1E2433"
                                        strokeWidth="2.5"
                                    />
                                    <path
                                        d="M0 18 C0 12 5 8 10 8 H66 C71 8 76 12 76 18 V26 H0 Z"
                                        fill="#FF6B6B"
                                    />
                                    <rect x="14" y="36" width="10" height="10" rx="2" fill="#CBD5E1" />
                                    <rect x="32" y="36" width="10" height="10" rx="2" fill="#FF6B6B" />
                                    <rect x="50" y="36" width="10" height="10" rx="2" fill="#CBD5E1" />
                                    <rect x="14" y="54" width="10" height="10" rx="2" fill="#CBD5E1" />
                                    <rect x="32" y="54" width="10" height="10" rx="2" fill="#CBD5E1" />
                                </g>

                                <g transform="translate(152, 46) rotate(12)">
                                    <rect
                                        x="0"
                                        y="0"
                                        width="96"
                                        height="54"
                                        rx="8"
                                        fill="#FFD166"
                                        stroke="#1E2433"
                                        strokeWidth="2.5"
                                    />
                                    <line
                                        x1="66"
                                        y1="4"
                                        x2="66"
                                        y2="50"
                                        stroke="#1E2433"
                                        strokeWidth="2"
                                        strokeDasharray="4 4"
                                    />
                                    <rect x="12" y="13" width="42" height="8" rx="3" fill="#F77F00" />
                                    <rect x="12" y="28" width="30" height="6" rx="3" fill="#E09F3E" />
                                </g>

                                <path
                                    d="M235,180 C240,148 262,148 268,180 Z M270,180 C276,142 302,142 308,180 Z M312,180 C318,146 344,146 350,180 Z M352,180 C358,150 382,150 388,180 Z"
                                    fill="#1E2238"
                                />
                            </svg>

                            {/* Live Events Pill */}
                            <span
                                style={{
                                    position: "absolute",
                                    right: "12px",
                                    bottom: "12px",
                                    backgroundColor: "rgba(255, 255, 255, 0.92)",
                                    color: "#1B1F2A",
                                    fontSize: "12px",
                                    fontWeight: 700,
                                    padding: "5px 12px",
                                    borderRadius: "999px",
                                    boxShadow: "0 4px 10px rgba(0,0,0,0.12)",
                                }}
                            >
                                {eventsCount} live events
                            </span>
                        </div>

                        {/* Card Content */}
                        <div style={{ padding: "0 8px" }}>
                            <h2
                                style={{
                                    margin: "0 0 6px",
                                    fontSize: "24px",
                                    fontWeight: 800,
                                    color: "#151922",
                                    letterSpacing: "-0.02em",
                                }}
                            >
                                Events
                            </h2>
                            <p
                                style={{
                                    margin: "0 0 18px",
                                    fontSize: "14px",
                                    color: "#5B6170",
                                    lineHeight: 1.45,
                                }}
                            >
                                Workshops, fests, fusions &amp; registrations
                            </p>
                            <span
                                style={{
                                    display: "inline-flex",
                                    alignItems: "center",
                                    gap: "8px",
                                    backgroundColor: "#2D5BFF",
                                    color: "#FFFFFF",
                                    fontSize: "14px",
                                    fontWeight: 600,
                                    padding: "10px 18px",
                                    borderRadius: "999px",
                                    boxShadow: "0 6px 14px rgba(45, 91, 255, 0.26)",
                                }}
                            >
                                <span>Browse Events</span>
                                <span aria-hidden="true">→</span>
                            </span>
                        </div>
                    </div>

                    {/* Card 2: Clubs */}
                    <div
                        role="button"
                        tabIndex={0}
                        onClick={() => goToSection("clubs")}
                        onKeyDown={(e) => {
                            if (e.key === "Enter" || e.key === " ") {
                                e.preventDefault();
                                goToSection("clubs");
                            }
                        }}
                        onMouseEnter={() => setHoveredCard("clubs")}
                        onMouseLeave={() => setHoveredCard(null)}
                        style={{
                            backgroundColor: "#FFFFFF",
                            borderRadius: "20px",
                            padding: "14px 14px 22px",
                            border:
                                hoveredCard === "clubs"
                                    ? "1px solid #2D5BFF"
                                    : "1px solid #E6E1D6",
                            boxShadow:
                                hoveredCard === "clubs"
                                    ? "0 20px 38px rgba(24, 28, 36, 0.11)"
                                    : "0 10px 26px rgba(24, 28, 36, 0.06)",
                            transform:
                                hoveredCard === "clubs" ? "translateY(-5px)" : "translateY(0)",
                            transition: "all 220ms cubic-bezier(0.22, 1, 0.36, 1)",
                            cursor: "pointer",
                            display: "flex",
                            flexDirection: "column",
                        }}
                    >
                        {/* Clubs Illustrated Banner */}
                        <div
                            style={{
                                position: "relative",
                                height: "164px",
                                borderRadius: "14px",
                                overflow: "hidden",
                                background:
                                    "linear-gradient(135deg, #FFD166 0%, #F9C74F 55%, #F4A261 100%)",
                                marginBottom: "18px",
                            }}
                        >
                            <svg
                                viewBox="0 0 400 180"
                                width="100%"
                                height="100%"
                                preserveAspectRatio="xMidYMid slice"
                                aria-hidden="true"
                            >
                                <path
                                    d="M0,10 Q90,38 165,8"
                                    stroke="#1E2433"
                                    strokeWidth="2.2"
                                    fill="none"
                                />
                                <polygon points="24,16 40,21 29,34" fill="#EF476F" />
                                <polygon points="62,24 80,26 69,40" fill="#118AB2" />
                                <polygon points="104,23 122,20 113,35" fill="#06D6A0" />

                                <path
                                    d="M235,8 Q310,38 400,10"
                                    stroke="#1E2433"
                                    strokeWidth="2.2"
                                    fill="none"
                                />
                                <polygon points="275,20 293,23 283,35" fill="#EF476F" />
                                <polygon points="318,26 336,24 327,40" fill="#118AB2" />
                                <polygon points="358,21 374,16 369,34" fill="#06D6A0" />

                                <circle cx="52" cy="96" r="14" fill="#8D5524" />
                                <path d="M28,180 C30,132 74,132 76,180 Z" fill="#2A9D8F" />
                                <circle cx="104" cy="104" r="13" fill="#C68642" />
                                <path d="M82,180 C84,138 124,138 126,180 Z" fill="#E76F51" />

                                <g transform="translate(154, 34)">
                                    <path
                                        d="M46,6 L84,20 V56 C84,82 66,100 46,110 C26,100 8,82 8,56 V20 Z"
                                        fill="#1D3557"
                                        stroke="#FFFDF9"
                                        strokeWidth="4"
                                    />
                                    <circle cx="46" cy="48" r="22" fill="#457B9D" />
                                    <circle cx="46" cy="43" r="6" fill="#FFD166" />
                                    <circle cx="35" cy="47" r="5" fill="#FFFDF9" />
                                    <circle cx="57" cy="47" r="5" fill="#FFFDF9" />
                                    <path d="M31,63 C34,53 58,53 61,63 Z" fill="#FFFDF9" />
                                </g>

                                <circle cx="296" cy="104" r="13" fill="#E0AC69" />
                                <path d="M274,180 C276,138 316,138 318,180 Z" fill="#3A86FF" />
                                <circle cx="348" cy="96" r="14" fill="#6F4E37" />
                                <path d="M324,180 C326,132 370,132 372,180 Z" fill="#EF476F" />
                            </svg>

                            {/* Clubs Active Pill */}
                            <span
                                style={{
                                    position: "absolute",
                                    right: "12px",
                                    bottom: "12px",
                                    backgroundColor: "rgba(255, 255, 255, 0.92)",
                                    color: "#1B1F2A",
                                    fontSize: "12px",
                                    fontWeight: 700,
                                    padding: "5px 12px",
                                    borderRadius: "999px",
                                    boxShadow: "0 4px 10px rgba(0,0,0,0.12)",
                                }}
                            >
                                {clubsCount} clubs active
                            </span>
                        </div>

                        {/* Card Content */}
                        <div style={{ padding: "0 8px" }}>
                            <h2
                                style={{
                                    margin: "0 0 6px",
                                    fontSize: "24px",
                                    fontWeight: 800,
                                    color: "#151922",
                                    letterSpacing: "-0.02em",
                                }}
                            >
                                Clubs
                            </h2>
                            <p
                                style={{
                                    margin: "0 0 18px",
                                    fontSize: "14px",
                                    color: "#5B6170",
                                    lineHeight: 1.45,
                                }}
                            >
                                Student communities, chapters &amp; member spaces
                            </p>
                            <span
                                style={{
                                    display: "inline-flex",
                                    alignItems: "center",
                                    gap: "8px",
                                    backgroundColor: "#2D5BFF",
                                    color: "#FFFFFF",
                                    fontSize: "14px",
                                    fontWeight: 600,
                                    padding: "10px 18px",
                                    borderRadius: "999px",
                                    boxShadow: "0 6px 14px rgba(45, 91, 255, 0.26)",
                                }}
                            >
                                <span>Explore Clubs</span>
                                <span aria-hidden="true">→</span>
                            </span>
                        </div>
                    </div>
                </div>
            </main>

            {/* Bottom Caption & Progress Dots */}
            <footer
                style={{
                    width: "100%",
                    textAlign: "center",
                    paddingTop: "16px",
                }}
            >
                <p
                    style={{
                        margin: "0 0 10px",
                        fontSize: "12.5px",
                        color: "#6A6860",
                        fontWeight: 500,
                    }}
                >
                    JSPM RSCOE • Campus Club Workspace
                </p>
                <div
                    style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "6px",
                    }}
                    aria-hidden="true"
                >
                    <span
                        style={{
                            width: "18px",
                            height: "5px",
                            borderRadius: "999px",
                            backgroundColor: "#4E4B42",
                        }}
                    />
                    <span
                        style={{
                            width: "5px",
                            height: "5px",
                            borderRadius: "50%",
                            backgroundColor: "#C8C2B4",
                        }}
                    />
                    <span
                        style={{
                            width: "5px",
                            height: "5px",
                            borderRadius: "50%",
                            backgroundColor: "#C8C2B4",
                        }}
                    />
                </div>
            </footer>
        </div>
    );
}