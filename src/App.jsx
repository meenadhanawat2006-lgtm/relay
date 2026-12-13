
import "./relayTheme.css";
import { useEffect, useMemo, useRef, useState } from "react";
import { CAMPUS_CLUBS, CATEGORIES, EVENTS_DATA } from "./eventsData";
import LandingPage from "./LandingPage";

const STORAGE_KEY = "relay_registered_event_ids_v1";
const SIDEBAR_STORAGE_KEY = "relay_sidebar_collapsed_v1";

function isThisWeek(dateISO) {
  return dateISO >= "2026-12-07" && dateISO <= "2026-12-13";
}

/* ---------- Minimal Line Icons ---------- */
function IconHome({ size = 17 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 10.5 12 3l9 7.5" />
      <path d="M5 9.5V20h14V9.5" />
    </svg>
  );
}

function IconSearch({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="11" cy="11" r="7.5" />
      <path d="m20.5 20.5-4.2-4.2" />
    </svg>
  );
}

function IconCalendar({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="4.5" width="18" height="16.5" rx="2.5" />
      <path d="M16 2.5v4M8 2.5v4M3 9.5h18" />
    </svg>
  );
}

function IconPin({ size = 15 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 21s-6.5-5.4-6.5-11a6.5 6.5 0 1 1 13 0c0 5.6-6.5 11-6.5 11Z" />
      <circle cx="12" cy="10" r="2.2" />
    </svg>
  );
}

function IconUsers({ size = 17 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  );
}

function IconCheckSquare({ size = 17 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="9 11 12 14 22 4" />
      <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
    </svg>
  );
}

function IconFolder({ size = 17 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
    </svg>
  );
}

function IconBell({ size = 17 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
      <path d="M13.73 21a2 2 0 0 1-3.46 0" />
    </svg>
  );
}

function IconSettings({ size = 17 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
    </svg>
  );
}

function IconSidebarToggle({ collapsed }) {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="3" />
      <path d="M9 3v18" />
      {collapsed ? <path d="m14 9 3 3-3 3" /> : <path d="m16 9-3 3 3 3" />}
    </svg>
  );
}

function IconMenu({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <line x1="3" y1="6" x2="21" y2="6" />
      <line x1="3" y1="12" x2="21" y2="12" />
      <line x1="3" y1="18" x2="21" y2="18" />
    </svg>
  );
}

function IconClose({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  );
}

function IconChevronLeft({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m15 18-6-6 6-6" />
    </svg>
  );
}

function IconChevronRight({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m9 18 6-6-6-6" />
    </svg>
  );
}

function IconCheck({ size = 15 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

/* ---------- Bespoke Magazine Poster Artwork ---------- */
function EventPosterArtwork({ type, alt, isBanner = false }) {
  switch (type) {
    case "gandharva":
      return (
        <svg viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice" role="img" aria-label={alt} style={{ width: "100%", height: "100%", display: "block" }}>
          <defs>
            <radialGradient id="stageGlow" cx="72%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#F8C268" />
              <stop offset="48%" stopColor="#B85A28" />
              <stop offset="100%" stopColor="#261510" />
            </radialGradient>
          </defs>
          <rect width="640" height="360" fill="url(#stageGlow)" />
          <polygon points="480,0 240,360 410,360" fill="#FDE68A" opacity="0.18" />
          <polygon points="560,0 410,360 610,360" fill="#F2A28C" opacity="0.16" />
          <circle cx="490" cy="175" r="78" fill="none" stroke="#FDE68A" strokeWidth="1.5" opacity="0.45" />
          <circle cx="490" cy="175" r="115" fill="none" stroke="#F2A28C" strokeWidth="1" opacity="0.3" />
          <text
            x={isBanner ? "490" : "320"}
            y={isBanner ? "195" : "200"}
            textAnchor="middle"
            fill="#FFF7ED"
            opacity="0.94"
            style={{ fontFamily: "'Kalam', cursive", fontSize: isBanner ? "66px" : "62px", fontWeight: 700 }}
          >
            गंधर्व
          </text>
          <text
            x={isBanner ? "490" : "320"}
            y={isBanner ? "232" : "238"}
            textAnchor="middle"
            fill="#FDE68A"
            letterSpacing="5"
            style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "13px", fontWeight: 600 }}
          >
            STAGE • MUSIC • THEATRE
          </text>
        </svg>
      );

    case "cypher":
      return (
        <svg viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice" role="img" aria-label={alt} style={{ width: "100%", height: "100%", display: "block" }}>
          <rect width="640" height="360" fill="#0B192C" />
          <g stroke="#1E3A5F" strokeWidth="1">
            <path d="M0 60h640M0 120h640M0 180h640M0 240h640M0 300h640" />
            <path d="M80 0v360M160 0v360M240 0v360M320 0v360M400 0v360M480 0v360M560 0v360" />
          </g>
          <g fill="none" stroke="#38BDF8" strokeWidth="2" opacity="0.7">
            <path d="M360 70 H450 L480 100 H580" />
            <path d="M390 250 H470 L505 215 H600" />
            <path d="M420 155 H550" />
            <circle cx="450" cy="70" r="4" fill="#38BDF8" />
            <circle cx="550" cy="155" r="4" fill="#BEF264" />
            <circle cx="470" cy="250" r="4" fill="#38BDF8" />
          </g>
          <rect x={isBanner ? "395" : "215"} y="118" width="210" height="38" rx="6" fill="#BEF264" />
          <text
            x={isBanner ? "500" : "320"}
            y="143"
            textAnchor="middle"
            fill="#0B192C"
            style={{ fontFamily: "'Bricolage Grotesque', sans-serif", fontSize: "19px", fontWeight: 800, letterSpacing: "1px" }}
          >
            12HR BUILD_01
          </text>
          <text
            x={isBanner ? "500" : "320"}
            y="192"
            textAnchor="middle"
            fill="#93C5FD"
            style={{ fontFamily: "monospace", fontSize: "14px" }}
          >
            CYPHER // CAMPUS HACK
          </text>
        </svg>
      );

    case "fesa":
      return (
        <svg viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice" role="img" aria-label={alt} style={{ width: "100%", height: "100%", display: "block" }}>
          <rect width="640" height="360" fill="#F3EFE6" />
          <polygon points="340,0 640,0 640,360 280,360" fill="#1D4ED8" />
          <circle cx="515" cy="145" r="95" fill="#F2A28C" />
          <rect x="375" y="195" width="170" height="92" rx="12" transform="rotate(-6 375 195)" fill="#FAF8F3" />
          <text
            x="458"
            y="242"
            textAnchor="middle"
            transform="rotate(-6 458 242)"
            fill="#1E293B"
            style={{ fontFamily: "'Bricolage Grotesque', sans-serif", fontSize: "26px", fontWeight: 800 }}
          >
            FESA ’26
          </text>
          <text
            x="458"
            y="264"
            textAnchor="middle"
            transform="rotate(-6 458 264)"
            fill="#1D4ED8"
            style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "11px", fontWeight: 700, letterSpacing: "1.5px" }}
          >
            PRODUCT & FOUNDERS
          </text>
        </svg>
      );

    case "kavya":
      return (
        <svg viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice" role="img" aria-label={alt} style={{ width: "100%", height: "100%", display: "block" }}>
          <rect width="640" height="360" fill="#F6F1E7" />
          <rect x="28" y="24" width="584" height="312" rx="8" fill="none" stroke="#202522" strokeWidth="1.5" />
          <rect x="36" y="32" width="568" height="296" rx="4" fill="none" stroke="#202522" strokeWidth="0.6" />
          <polygon points="320,64 344,126 320,144 296,126" fill="#185844" />
          <circle cx="320" cy="112" r="5" fill="#F6F1E7" />
          <text x="320" y="205" textAnchor="middle" fill="#202522" style={{ fontFamily: "'Kalam', cursive", fontSize: "44px", fontWeight: 700 }}>
            काव्य मंच
          </text>
          <text x="320" y="246" textAnchor="middle" fill="#57534E" letterSpacing="4" style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "13px", fontWeight: 600 }}>
            OPEN MIC • POETRY • PROSE
          </text>
        </svg>
      );

    case "space":
      return (
        <svg viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice" role="img" aria-label={alt} style={{ width: "100%", height: "100%", display: "block" }}>
          <rect width="640" height="360" fill="#141B2D" />
          <circle cx="140" cy="175" r="24" fill="none" stroke="#CBD5E1" strokeWidth="1.5" />
          <path d="M230 143 A32 32 0 1 1 230 207 A22 32 0 1 0 230 143 Z" fill="#FDE68A" />
          <circle cx="345" cy="175" r="46" fill="#FEF3C7" />
          <circle cx="332" cy="162" r="9" fill="#E7D7A7" />
          <circle cx="360" cy="188" r="12" fill="#E7D7A7" />
          <path d="M460 143 A32 32 0 1 0 460 207 A22 32 0 1 1 460 143 Z" fill="#FDE68A" />
          <polyline points="90,70 185,52 290,82 415,48 545,78" fill="none" stroke="#64748B" strokeWidth="1" strokeDasharray="4 4" />
          <text x="320" y="286" textAnchor="middle" fill="#E2E8F0" letterSpacing="4" style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "13px", fontWeight: 600 }}>
            GEMINIDS & LUNAR ATLAS • 8&quot; REFLECTOR
          </text>
        </svg>
      );

    case "ev":
      return (
        <svg viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice" role="img" aria-label={alt} style={{ width: "100%", height: "100%", display: "block" }}>
          <rect width="640" height="360" fill="#EDF3F0" />
          <rect x="165" y="135" width="310" height="90" rx="18" fill="none" stroke="#185844" strokeWidth="3" />
          <rect x="245" y="152" width="145" height="56" rx="6" fill="#185844" opacity="0.16" stroke="#185844" strokeWidth="2" />
          <circle cx="205" cy="232" r="32" fill="#202522" />
          <circle cx="205" cy="232" r="14" fill="#F2A28C" />
          <circle cx="435" cy="232" r="32" fill="#202522" />
          <circle cx="435" cy="232" r="14" fill="#F2A28C" />
          <line x1="318" y1="152" x2="318" y2="85" stroke="#185844" strokeWidth="1.5" />
          <text x="318" y="74" textAnchor="middle" fill="#185844" style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "13px", fontWeight: 700 }}>
            72V LiFePO4 PACK + BMS
          </text>
          <text x="435" y="295" textAnchor="middle" fill="#202522" style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "12px", fontWeight: 600 }}>
            BLDC HUB DRIVE
          </text>
        </svg>
      );

    case "sports":
      return (
        <svg viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice" role="img" aria-label={alt} style={{ width: "100%", height: "100%", display: "block" }}>
          <rect width="640" height="360" fill="#C86D51" />
          <rect x="44" y="34" width="552" height="292" fill="none" stroke="#FAF8F3" strokeWidth="3" />
          <path d="M165 34 A155 146 0 0 1 165 326" fill="none" stroke="#FAF8F3" strokeWidth="3" />
          <rect x="44" y="118" width="150" height="124" fill="#185844" stroke="#FAF8F3" strokeWidth="3" />
          <circle cx="194" cy="180" r="44" fill="none" stroke="#FAF8F3" strokeWidth="3" />
          <circle cx="445" cy="180" r="38" fill="#F2A28C" stroke="#202522" strokeWidth="2.5" />
          <text x="445" y="255" textAnchor="middle" fill="#FAF8F3" letterSpacing="3" style={{ fontFamily: "'Bricolage Grotesque', sans-serif", fontSize: "16px", fontWeight: 700 }}>
            3V3 FLOODLIGHT
          </text>
        </svg>
      );

    case "math":
      return (
        <svg viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice" role="img" aria-label={alt} style={{ width: "100%", height: "100%", display: "block" }}>
          <rect width="640" height="360" fill="#202522" />
          <rect x="34" y="34" width="340" height="210" fill="none" stroke="#64748B" strokeWidth="1.2" />
          <rect x="374" y="34" width="210" height="210" fill="none" stroke="#64748B" strokeWidth="1.2" />
          <path d="M374 244 A210 210 0 0 1 584 34" fill="none" stroke="#F2A28C" strokeWidth="2.5" />
          <text x="205" y="162" textAnchor="middle" fill="#FAF8F3" style={{ fontFamily: "Georgia, serif", fontSize: "58px", fontStyle: "italic" }}>
            ∫ e⁻ˣ² dx
          </text>
          <text x="320" y="302" textAnchor="middle" fill="#CBD5E1" letterSpacing="3" style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "13px", fontWeight: 600 }}>
            CAMPUS INTEGRATION BEE
          </text>
        </svg>
      );

    case "rotract":
      return (
        <svg viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice" role="img" aria-label={alt} style={{ width: "100%", height: "100%", display: "block" }}>
          <rect width="640" height="360" fill="#E3EFE6" />
          <circle cx="320" cy="165" r="76" fill="#FFFFFF" stroke="#185844" strokeWidth="2" />
          <rect x="306" y="122" width="28" height="86" rx="6" fill="#E05A47" />
          <rect x="277" y="151" width="86" height="28" rx="6" fill="#E05A47" />
          <text x="320" y="290" textAnchor="middle" fill="#185844" letterSpacing="3" style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "13px", fontWeight: 700 }}>
            ROTARACT × NSS HEALTH DRIVE
          </text>
        </svg>
      );

    case "nss":
      return (
        <svg viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice" role="img" aria-label={alt} style={{ width: "100%", height: "100%", display: "block" }}>
          <rect width="640" height="360" fill="#EAE6DC" />
          <path d="M0 255 Q180 140 350 220 T640 175 L640 360 L0 360 Z" fill="#185844" />
          <path d="M0 295 Q220 210 430 275 T640 245 L640 360 L0 360 Z" fill="#2A725B" />
          <circle cx="485" cy="95" r="34" fill="#F2A28C" />
          <text x="195" y="125" textAnchor="middle" fill="#202522" style={{ fontFamily: "'Bricolage Grotesque', sans-serif", fontSize: "24px", fontWeight: 800 }}>
            VETAL TEKDI
          </text>
          <text x="195" y="150" textAnchor="middle" fill="#185844" style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "12px", fontWeight: 700, letterSpacing: "2px" }}>
            TRAIL RESTORATION
          </text>
        </svg>
      );

    default:
      return (
        <svg viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice" role="img" aria-label={alt} style={{ width: "100%", height: "100%", display: "block" }}>
          <rect width="640" height="360" fill="#F5EDE1" />
          <circle cx="235" cy="175" r="64" fill="#185844" />
          <rect x="330" y="115" width="120" height="120" rx="18" fill="#F2A28C" />
          <polygon points="320,85 365,165 275,165" fill="#FAF8F3" stroke="#202522" strokeWidth="2.5" />
          <text x="320" y="294" textAnchor="middle" fill="#202522" letterSpacing="3" style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "13px", fontWeight: 700 }}>
            RURAL STEM KIT ASSEMBLY
          </text>
        </svg>
      );
  }
}

const NAV_ITEMS = [
  { id: "home", label: "Home", icon: IconHome },
  { id: "discover", label: "Discover Events", icon: IconCalendar },
  { id: "calendar", label: "Calendar", icon: IconCalendar },
  { id: "clubs", label: "Clubs", icon: IconUsers },
  { id: "tasks", label: "Tasks", icon: IconCheckSquare },
  { id: "resources", label: "Resources", icon: IconFolder },
  { id: "notifications", label: "Notifications", icon: IconBell, badge: 3 },
];

export default function App() {
  /* ---------- Start on Landing Page ("home") first ---------- */
  const [activeNav, setActiveNav] = useState("home");
  const [selectedWorkspace, setSelectedWorkspace] = useState("All my clubs");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(() => {
    try {
      return localStorage.getItem(SIDEBAR_STORAGE_KEY) === "true";
    } catch {
      return false;
    }
  });
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(SIDEBAR_STORAGE_KEY, String(sidebarCollapsed));
    } catch {
      // Ignore storage errors
    }
  }, [sidebarCollapsed]);

  /* ---------- Persisted Registrations ---------- */
  const [registeredIds, setRegisteredIds] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(registeredIds));
    } catch {
      // Ignore storage errors
    }
  }, [registeredIds]);

  /* ---------- Search, Filter & Sort State ---------- */
  const [searchQuery, setSearchQuery] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [activeSuggestionIdx, setActiveSuggestionIdx] = useState(-1);

  const [quickTab, setQuickTab] = useState("All");
  const [selectedCategory, setSelectedCategory] = useState("All Categories");
  const [sortBy, setSortBy] = useState("soonest");

  /* ---------- View Navigation & Scroll Restoration ---------- */
  const [selectedEventId, setSelectedEventId] = useState(null);
  const [justRegisteredId, setJustRegisteredId] = useState(null);
  const savedScrollY = useRef(0);
  const searchInputRef = useRef(null);

  /* ---------- Featured Banner Carousel State ---------- */
  const featuredEvents = useMemo(
    () => EVENTS_DATA.filter((ev) => ev.featured),
    []
  );
  const [slideIdx, setSlideIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const touchStartX = useRef(null);

  const prefersReducedMotion =
    typeof window !== "undefined" &&
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  useEffect(() => {
    if (activeNav !== "discover" || selectedEventId || isPaused || userPaused || prefersReducedMotion) return;
    const timer = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % featuredEvents.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [activeNav, selectedEventId, isPaused, userPaused, prefersReducedMotion, featuredEvents.length]);

  /* ---------- Autocomplete Suggestions ---------- */
  const suggestions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return EVENTS_DATA.filter(
      (ev) =>
        ev.title.toLowerCase().includes(q) ||
        ev.club.toLowerCase().includes(q) ||
        ev.category.toLowerCase().includes(q) ||
        ev.venue.toLowerCase().includes(q)
    ).slice(0, 5);
  }, [searchQuery]);

  /* ---------- Combined Filtering & Sorting ---------- */
  const hasActiveFilters =
    searchQuery.trim() !== "" ||
    quickTab !== "All" ||
    selectedCategory !== "All Categories";

  const filteredEvents = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const matches = EVENTS_DATA.filter((ev) => {
      if (q) {
        const hit =
          ev.title.toLowerCase().includes(q) ||
          ev.club.toLowerCase().includes(q) ||
          ev.category.toLowerCase().includes(q) ||
          ev.venue.toLowerCase().includes(q);
        if (!hit) return false;
      }

      if (quickTab === "This week" && !isThisWeek(ev.dateISO)) return false;
      if (quickTab === "Registered" && !registeredIds.includes(ev.id)) return false;
      if (quickTab === "Popular" && ev.popularity < 85) return false;

      if (selectedCategory !== "All Categories" && ev.category !== selectedCategory) {
        return false;
      }

      return true;
    });

    return [...matches].sort((a, b) => {
      if (sortBy === "popular") return b.popularity - a.popularity;
      return a.dateISO.localeCompare(b.dateISO);
    });
  }, [searchQuery, quickTab, selectedCategory, sortBy, registeredIds]);

  function clearAllFilters() {
    setSearchQuery("");
    setQuickTab("All");
    setSelectedCategory("All Categories");
    setShowSuggestions(false);
    setActiveSuggestionIdx(-1);
  }

  function handleNavSelect(navId) {
    setActiveNav(navId);
    setSelectedEventId(null);
    setMobileDrawerOpen(false);
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function openEventDetails(eventId) {
    savedScrollY.current = window.scrollY;
    setActiveNav("discover");
    setSelectedEventId(eventId);
    setJustRegisteredId(null);
    setShowSuggestions(false);
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function returnToDiscover() {
    setActiveNav("discover");
    setSelectedEventId(null);
    setJustRegisteredId(null);
    requestAnimationFrame(() => {
      window.scrollTo({ top: savedScrollY.current, behavior: "instant" });
    });
  }

  function handleRegister(eventId) {
    setRegisteredIds((prev) => {
      if (prev.includes(eventId)) return prev;
      return [...prev, eventId];
    });
    setJustRegisteredId(eventId);
  }

  function handleSearchKeyDown(e) {
    if (!showSuggestions || suggestions.length === 0) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveSuggestionIdx((prev) => (prev + 1) % suggestions.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveSuggestionIdx((prev) => (prev <= 0 ? suggestions.length - 1 : prev - 1));
    } else if (e.key === "Enter" && activeSuggestionIdx >= 0) {
      e.preventDefault();
      openEventDetails(suggestions[activeSuggestionIdx].id);
    } else if (e.key === "Escape") {
      setShowSuggestions(false);
    }
  }

  /* ---------- Show Landing Page First when activeNav === "home" ---------- */
  if (activeNav === "home") {
    return (
      <LandingPage
        onNavigate={(section) => handleNavSelect(section)}
        onExplore={() => handleNavSelect("discover")}
        onOpenEvents={() => handleNavSelect("discover")}
        onOpenClubs={() => handleNavSelect("clubs")}
        onLogin={() => handleNavSelect("discover")}
        eventsCount={EVENTS_DATA.length}
      />
    );
  }

  const activeEvent = EVENTS_DATA.find((ev) => ev.id === selectedEventId);
  const sidebarWidth = sidebarCollapsed ? "74px" : "244px";

  /* ---------- Reusable Sidebar Content ---------- */
  function renderSidebarInner(isMobile = false) {
    const compact = !isMobile && sidebarCollapsed;
    return (
      <div style={{ display: "flex", flexDirection: "column", height: "100%", justifyContent: "space-between", padding: compact ? "16px 10px" : "18px 14px" }}>
        <div>
          <div style={{ display: "flex", alignItems: "center", justifyContent: compact ? "center" : "space-between", marginBottom: "16px", padding: "0 4px" }}>
            <button
              type="button"
              onClick={() => handleNavSelect("home")}
              className="relay-focus"
              style={{ display: "flex", alignItems: "center", gap: "10px", background: "none", border: "none", padding: 0, cursor: "pointer", color: "#FAF8F3" }}
            >
              <span style={{ width: "30px", height: "30px", borderRadius: "9px", backgroundColor: "#185844", color: "#FAF8F3", display: "inline-flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: "16px", flexShrink: 0 }}>
                R
              </span>
              {!compact && (
                <span className="relay-heading" style={{ fontSize: "20px", fontWeight: 800, letterSpacing: "-0.02em" }}>
                  relay
                </span>
              )}
            </button>

            {!isMobile && (
              <button
                type="button"
                aria-label={compact ? "Expand navigation sidebar" : "Collapse navigation sidebar"}
                title={compact ? "Expand sidebar" : "Collapse sidebar"}
                onClick={() => setSidebarCollapsed((c) => !c)}
                className="relay-focus"
                style={{
                  background: "transparent",
                  border: "1px solid #2B3430",
                  color: "#CBD5E1",
                  borderRadius: "8px",
                  width: "28px",
                  height: "28px",
                  display: compact ? "none" : "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer",
                }}
              >
                <IconSidebarToggle collapsed={compact} />
              </button>
            )}
          </div>

          {compact && !isMobile && (
            <div style={{ display: "flex", justifyContent: "center", marginBottom: "14px" }}>
              <button
                type="button"
                aria-label="Expand navigation sidebar"
                title="Expand sidebar"
                onClick={() => setSidebarCollapsed(false)}
                className="relay-focus"
                style={{
                  background: "#202824",
                  border: "1px solid #2F3A35",
                  color: "#E2E8F0",
                  borderRadius: "8px",
                  width: "36px",
                  height: "32px",
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer",
                }}
              >
                <IconSidebarToggle collapsed />
              </button>
            </div>
          )}

          {!compact && (
            <div style={{ marginBottom: "18px" }}>
              <label htmlFor={isMobile ? "mobile-ws-select" : "desktop-ws-select"} style={{ display: "block", fontSize: "10.5px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", color: "#8E9B94", marginBottom: "6px", paddingLeft: "4px" }}>
                Workspace
              </label>
              <select
                id={isMobile ? "mobile-ws-select" : "desktop-ws-select"}
                value={selectedWorkspace}
                onChange={(e) => setSelectedWorkspace(e.target.value)}
                className="relay-focus"
                style={{
                  width: "100%",
                  padding: "8px 10px",
                  borderRadius: "10px",
                  border: "1px solid #2E3833",
                  backgroundColor: "#1E2622",
                  color: "#FAF8F3",
                  fontSize: "13px",
                  fontWeight: 600,
                  fontFamily: "inherit",
                  cursor: "pointer",
                }}
              >
                <option value="All my clubs">All my clubs</option>
                {CAMPUS_CLUBS.map((club) => (
                  <option key={club} value={club}>{club}</option>
                ))}
              </select>
            </div>
          )}

          <nav aria-label="Global workspace navigation" style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = activeNav === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  title={compact ? item.label : undefined}
                  aria-current={isActive ? "page" : undefined}
                  onClick={() => handleNavSelect(item.id)}
                  className={isActive ? "relay-focus relay-theme-nav-btn is-active" : "relay-focus relay-theme-nav-btn"}

                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: compact ? "center" : "space-between",
                    gap: "10px",
                    width: "100%",
                    padding: compact ? "10px" : "10px 12px",
                    borderRadius: "10px",
                    border: "none",
                    backgroundColor: isActive ? "#185844" : "transparent",
                    color: isActive ? "#FFFFFF" : "#C9D1CC",
                    fontWeight: isActive ? 700 : 500,
                    fontSize: "13.5px",
                    fontFamily: "inherit",
                    cursor: "pointer",
                    textAlign: "left",
                  }}
                >
                  <span style={{ display: "flex", alignItems: "center", gap: "11px" }}>
                    <Icon size={17} />
                    {!compact && <span>{item.label}</span>}
                  </span>

                  {!compact && item.id === "discover" && registeredIds.length > 0 && (
                    <span style={{ fontSize: "11px", fontWeight: 700, padding: "2px 7px", borderRadius: "999px", backgroundColor: isActive ? "#E3EFE6" : "#242E29", color: isActive ? "#185844" : "#A7F3D0" }}>
                      {registeredIds.length}
                    </span>
                  )}

                  {!compact && item.badge && (
                    <span style={{ fontSize: "11px", fontWeight: 700, padding: "2px 7px", borderRadius: "999px", backgroundColor: "#F2A28C", color: "#202522" }}>
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        <div style={{ borderTop: "1px solid #28312D", paddingTop: "12px", display: "flex", flexDirection: "column", gap: "8px" }}>
          {!compact && (
            <div style={{ padding: "8px 10px", borderRadius: "10px", backgroundColor: "#1B221F", border: "1px solid #2A3430" }}>
              <div style={{ fontSize: "10px", textTransform: "uppercase", letterSpacing: "0.08em", color: "#8E9B94", marginBottom: "4px" }}>
                Viewing Role
              </div>
              <div style={{ display: "flex", gap: "6px" }}>
                <span style={{ fontSize: "11.5px", fontWeight: 700, padding: "3px 8px", borderRadius: "6px", backgroundColor: "#E3EFE6", color: "#185844" }}>
                  Member
                </span>
                <span style={{ fontSize: "11.5px", fontWeight: 500, padding: "3px 8px", borderRadius: "6px", color: "#8E9B94" }}>
                  Lead
                </span>
              </div>
            </div>
          )}

          <button
            type="button"
            title={compact ? "Settings" : undefined}
            onClick={() => handleNavSelect("settings")}
            className="relay-focus"
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: compact ? "center" : "flex-start",
              gap: "11px",
              width: "100%",
              padding: compact ? "10px" : "9px 12px",
              borderRadius: "10px",
              border: "none",
              backgroundColor: activeNav === "settings" ? "#185844" : "transparent",
              color: activeNav === "settings" ? "#FFFFFF" : "#C9D1CC",
              fontSize: "13.5px",
              fontWeight: 500,
              fontFamily: "inherit",
              cursor: "pointer",
            }}
          >
            <IconSettings size={17} />
            {!compact && <span>Settings</span>}
          </button>

          {!compact && (
            <div style={{ display: "flex", alignItems: "center", gap: "10px", padding: "6px 8px" }}>
              <div style={{ width: "30px", height: "30px", borderRadius: "999px", backgroundColor: "#F2A28C", color: "#202522", fontWeight: 800, fontSize: "12px", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                MD
              </div>
              <div style={{ overflow: "hidden" }}>
                <div style={{ fontSize: "13px", fontWeight: 700, color: "#FAF8F3", whiteSpace: "nowrap", textOverflow: "ellipsis", overflow: "hidden" }}>
                  Meena Dhanawat
                </div>
                <div style={{ fontSize: "11px", color: "#8E9B94" }}>B.Tech • Campus ID</div>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div style={{ width: "100%", minHeight: "100vh", backgroundColor: "#FAF8F3", color: "#202522", fontFamily: "'DM Sans', system-ui, sans-serif", display: "flex" }}>
      <style>{`
        *, *::before, *::after { box-sizing: border-box; }
        .relay-heading { font-family: 'Bricolage Grotesque', system-ui, sans-serif; }
        .relay-card {
          background: #FFFFFF;
          border: 1px solid #E5E0D5;
          border-radius: 16px;
          overflow: hidden;
          text-align: left;
          cursor: pointer;
          transition: transform 180ms ease, border-color 180ms ease;
          display: flex;
          flex-direction: column;
        }
        .relay-card:hover {
          transform: translateY(-2px);
          border-color: #185844;
        }
        .relay-card:focus-visible, .relay-focus:focus-visible {
          outline: 2px solid #185844;
          outline-offset: 2px;
        }
        .desktop-sidebar {
          position: fixed;
          top: 0;
          left: 0;
          bottom: 0;
          background-color: #141A17;
          border-right: 1px solid #242D28;
          z-index: 40;
          transition: width 180ms ease;
        }
        .mobile-topbar {
          display: none;
        }
        .app-shell-main {
          flex: 1;
          width: 100%;
          min-width: 0;
          transition: margin-left 180ms ease;
        }
        .discover-header-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
        }
        .events-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 22px;
        }
        .banner-track {
          display: flex;
          gap: 16px;
          overflow: hidden;
        }
        .banner-main {
          flex: 0 0 84%;
          aspect-ratio: 3.2 / 1;
          min-height: 250px;
          border-radius: 18px;
          position: relative;
          overflow: hidden;
          border: 1px solid #DFD9CC;
        }
        .banner-peek {
          flex: 0 0 16%;
          aspect-ratio: 3.2 / 1;
          min-height: 250px;
          border-radius: 18px;
          position: relative;
          overflow: hidden;
          border: 1px solid #DFD9CC;
          opacity: 0.72;
          cursor: pointer;
        }
        .details-columns {
          display: grid;
          grid-template-columns: minmax(0, 1.65fr) minmax(290px, 1fr);
          gap: 28px;
          align-items: start;
        }
        @media (max-width: 1040px) {
          .events-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
        }
        @media (max-width: 780px) {
          .desktop-sidebar { display: none; }
          .mobile-topbar {
            display: flex;
            align-items: center;
            justify-content: space-between;
            padding: 12px 16px;
            background-color: #141A17;
            color: #FAF8F3;
            position: sticky;
            top: 0;
            z-index: 35;
          }
          .app-shell-main { margin-left: 0 !important; }
        }
        @media (max-width: 680px) {
          .discover-header-row { flex-direction: column; align-items: stretch; }
          .events-grid { grid-template-columns: 1fr; }
          .banner-main { flex: 0 0 100%; aspect-ratio: auto; min-height: 320px; }
          .banner-peek { display: none; }
          .details-columns { grid-template-columns: 1fr; }
        }
      `}</style>

      {/* Desktop Collapsible Global Sidebar */}
      <aside className="desktop-sidebar" style={{ width: sidebarWidth }}>
        {renderSidebarInner(false)}
      </aside>

      {/* Mobile Drawer Overlay */}
      {mobileDrawerOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
          style={{ position: "fixed", inset: 0, zIndex: 50, display: "flex" }}
        >
          <div style={{ width: "260px", backgroundColor: "#141A17", height: "100%", position: "relative" }}>
            <button
              type="button"
              aria-label="Close navigation menu"
              onClick={() => setMobileDrawerOpen(false)}
              style={{ position: "absolute", top: "14px", right: "12px", background: "none", border: "none", color: "#FAF8F3", cursor: "pointer" }}
            >
              <IconClose size={20} />
            </button>
            {renderSidebarInner(true)}
          </div>
          <div
            onClick={() => setMobileDrawerOpen(false)}
            style={{ flex: 1, backgroundColor: "rgba(20, 26, 23, 0.52)" }}
          />
        </div>
      )}

      {/* Full-Width Main Content Area */}
      <div className="app-shell-main" style={{ marginLeft: sidebarWidth }}>
        <header className="mobile-topbar">
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <button
              type="button"
              aria-label="Open navigation menu"
              onClick={() => setMobileDrawerOpen(true)}
              style={{ background: "none", border: "none", color: "#FAF8F3", padding: "4px", display: "flex", cursor: "pointer" }}
            >
              <IconMenu size={21} />
            </button>
            <span style={{ width: "26px", height: "26px", borderRadius: "7px", backgroundColor: "#185844", color: "#FAF8F3", display: "inline-flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: "14px" }}>
              R
            </span>
            <span className="relay-heading" style={{ fontSize: "18px", fontWeight: 800 }}>relay</span>
          </div>

          <button
            type="button"
            onClick={() => handleNavSelect("home")}
            style={{ backgroundColor: "#185844", color: "#FFFFFF", border: "none", borderRadius: "999px", padding: "6px 12px", fontSize: "12.5px", fontWeight: 700, cursor: "pointer" }}
          >
            Home
          </button>
        </header>
        {activeNav === "calendar" ? (
          <main style={{ width: "100%", padding: "32px 32px 72px" }}>
            <div style={{ maxWidth: "1080px", margin: "0 auto" }}>
              <div style={{ marginBottom: "24px" }}>
                <h1 className="relay-heading" style={{ fontSize: "30px", margin: "0 0 6px" }}>
                  Event Calendar
                </h1>
                <p style={{ margin: 0, fontSize: "14.5px", color: "#5C635E" }}>
                  Upcoming workshops, fests &amp; club schedules at JSPM RSCOE
                </p>
              </div>

              <div style={{ display: "grid", gap: "14px" }}>
                {EVENTS_DATA.map((ev) => (
                  <div
                    key={ev.id}
                    onClick={() => openEventDetails(ev.id)}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: "16px",
                      backgroundColor: "#FFFFFF",
                      border: "1px solid #E5E0D5",
                      borderRadius: "16px",
                      padding: "16px 20px",
                      cursor: "pointer",
                      boxShadow: "0 4px 14px rgba(24, 28, 36, 0.04)",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
                      <div
                        style={{
                          minWidth: "68px",
                          textAlign: "center",
                          backgroundColor: "#EEF2FF",
                          border: "1px solid #D6E0FF",
                          borderRadius: "12px",
                          padding: "8px 10px",
                          color: "#2D5BFF",
                          fontWeight: 800,
                          fontSize: "13px",
                        }}
                      >
                        {ev.dateLabel || ev.date || "DEC"}
                      </div>
                      <div>
                        <div style={{ fontSize: "16px", fontWeight: 700, color: "#151922" }}>
                          {ev.title}
                        </div>
                        <div style={{ fontSize: "13px", color: "#5C635E", marginTop: "3px" }}>
                          {ev.club} • {ev.venue} {ev.time ? `• ${ev.time}` : ""}
                        </div>
                      </div>
                    </div>

                    <span
                      style={{
                        backgroundColor: "#2D5BFF",
                        color: "#FFFFFF",
                        fontSize: "13px",
                        fontWeight: 600,
                        padding: "8px 16px",
                        borderRadius: "999px",
                        whiteSpace: "nowrap",
                      }}
                    >
                      View event →
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </main>
        ) : activeNav === "clubs" ? (


          <main style={{ width: "100%", padding: "32px 32px 72px" }}>
            <div style={{ marginBottom: "24px" }}>
              <h1 className="relay-heading" style={{ fontSize: "30px", margin: "0 0 6px" }}>
                Campus Clubs
              </h1>
              <p style={{ margin: 0, fontSize: "14.5px", color: "#5C635E" }}>
                Explore active student clubs and click any club to filter its upcoming events
              </p>
            </div>
            <div className="events-grid">
              {CAMPUS_CLUBS.map((club) => {
                const clubEventsCount = EVENTS_DATA.filter((e) => e.club === club).length;
                return (
                  <div
                    key={club}
                    style={{
                      backgroundColor: "#FFFFFF",
                      border: "1px solid #E5E0D5",
                      borderRadius: "16px",
                      padding: "20px",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                      gap: "14px",
                    }}
                  >
                    <div>
                      <span style={{ fontSize: "11.5px", fontWeight: 700, color: "#185844", backgroundColor: "#E3EFE6", padding: "3px 9px", borderRadius: "999px" }}>
                        {clubEventsCount} {clubEventsCount === 1 ? "event" : "events"}
                      </span>
                      <h2 className="relay-heading" style={{ fontSize: "19px", margin: "10px 0 4px" }}>{club}</h2>
                      <p style={{ margin: 0, fontSize: "13.5px", color: "#5C635E" }}>
                        Official campus club workspace on Relay
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setSearchQuery(club);
                        handleNavSelect("discover");
                      }}
                      className="relay-focus"
                      style={{
                        padding: "9px 14px",
                        borderRadius: "10px",
                        border: "1px solid #185844",
                        backgroundColor: "#E3EFE6",
                        color: "#185844",
                        fontWeight: 700,
                        fontSize: "13.5px",
                        cursor: "pointer",
                      }}
                    >
                      View club events
                    </button>
                  </div>
                );
              })}
            </div>
          </main>
        ) : activeNav !== "discover" ? (
          <main style={{ width: "100%", padding: "36px 32px 72px" }}>
            <div style={{ backgroundColor: "#FFFFFF", border: "1px solid #E5E0D5", borderRadius: "18px", padding: "36px 28px" }}>
              <span style={{ fontSize: "12px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.06em", color: "#185844", backgroundColor: "#E3EFE6", padding: "4px 10px", borderRadius: "999px" }}>
                Global Navigation • {selectedWorkspace}
              </span>
              <h1 className="relay-heading" style={{ fontSize: "28px", margin: "12px 0 8px" }}>
                {NAV_ITEMS.find((n) => n.id === activeNav)?.label || "Settings"}
              </h1>
              <p style={{ margin: "0 0 20px", fontSize: "15px", color: "#5C635E", maxWidth: "560px", lineHeight: 1.6 }}>
                This workspace module is maintained separately by your Relay teammates. Your registered events ({registeredIds.length}) remain synced across the navigation bar.
              </p>
              <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
                <button
                  type="button"
                  onClick={returnToDiscover}
                  className="relay-focus"
                  style={{ padding: "11px 18px", borderRadius: "10px", border: "none", backgroundColor: "#185844", color: "#FFFFFF", fontWeight: 700, fontSize: "14px", cursor: "pointer" }}
                >
                  Go to Discover Events
                </button>
                <button
                  type="button"
                  onClick={() => handleNavSelect("home")}
                  className="relay-focus"
                  style={{ padding: "11px 18px", borderRadius: "10px", border: "1px solid #DFD9CC", backgroundColor: "#FFFFFF", color: "#202522", fontWeight: 600, fontSize: "14px", cursor: "pointer" }}
                >
                  Back to Home (Landing Page)
                </button>
              </div>
            </div>
          </main>
        ) : activeEvent ? (
          <main style={{ width: "100%", padding: "24px 32px 72px" }}>
            <button
              type="button"
              onClick={returnToDiscover}
              className="relay-focus"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "6px",
                background: "#FFFFFF",
                border: "1px solid #DFD9CC",
                borderRadius: "999px",
                padding: "8px 16px",
                fontSize: "14px",
                fontWeight: 600,
                color: "#202522",
                cursor: "pointer",
                marginBottom: "20px",
              }}
            >
              <IconChevronLeft size={16} /> Back to Discover Events
            </button>

            <div style={{ borderRadius: "18px", overflow: "hidden", border: "1px solid #DFD9CC", aspectRatio: "16 / 7", minHeight: "210px", maxHeight: "360px", marginBottom: "24px" }}>
              <EventPosterArtwork type={activeEvent.artworkType} alt={activeEvent.artworkAlt} />
            </div>

            <div style={{ marginBottom: "24px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap", marginBottom: "8px" }}>
                <span style={{ fontSize: "12px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.06em", color: "#185844", backgroundColor: "#E3EFE6", padding: "4px 10px", borderRadius: "999px" }}>
                  {activeEvent.category}
                </span>
                <span style={{ fontSize: "14px", color: "#525954", fontWeight: 500 }}>
                  Hosted by <strong style={{ color: "#202522" }}>{activeEvent.club}</strong>
                </span>
              </div>
              <h1 className="relay-heading" style={{ fontSize: "clamp(26px, 4vw, 38px)", lineHeight: 1.15, margin: 0, letterSpacing: "-0.02em" }}>
                {activeEvent.title}
              </h1>
            </div>

            <div className="details-columns">
              <div style={{ backgroundColor: "#FFFFFF", border: "1px solid #E5E0D5", borderRadius: "16px", padding: "24px", display: "flex", flexDirection: "column", gap: "22px" }}>
                <section>
                  <h2 className="relay-heading" style={{ fontSize: "19px", margin: "0 0 8px" }}>About this event</h2>
                  <p style={{ margin: 0, fontSize: "15px", lineHeight: 1.65, color: "#3A403C" }}>{activeEvent.summary}</p>
                </section>

                {activeEvent.audience && (
                  <section style={{ borderTop: "1px solid #EFECE4", paddingTop: "18px" }}>
                    <h2 className="relay-heading" style={{ fontSize: "18px", margin: "0 0 6px" }}>Who can attend</h2>
                    <p style={{ margin: 0, fontSize: "15px", lineHeight: 1.55, color: "#3A403C" }}>{activeEvent.audience}</p>
                  </section>
                )}

                {activeEvent.schedule && activeEvent.schedule.length > 0 && (
                  <section style={{ borderTop: "1px solid #EFECE4", paddingTop: "18px" }}>
                    <h2 className="relay-heading" style={{ fontSize: "18px", margin: "0 0 12px" }}>Schedule</h2>
                    <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                      {activeEvent.schedule.map((slot, i) => (
                        <div key={i} style={{ display: "flex", gap: "14px", fontSize: "14px", alignItems: "baseline" }}>
                          <span style={{ fontWeight: 700, color: "#185844", minWidth: "82px" }}>{slot.time}</span>
                          <span style={{ color: "#202522" }}>{slot.item}</span>
                        </div>
                      ))}
                    </div>
                  </section>
                )}

                {activeEvent.bring && activeEvent.bring.length > 0 && (
                  <section style={{ borderTop: "1px solid #EFECE4", paddingTop: "18px" }}>
                    <h2 className="relay-heading" style={{ fontSize: "18px", margin: "0 0 8px" }}>What to bring</h2>
                    <ul style={{ margin: 0, paddingLeft: "20px", fontSize: "15px", lineHeight: 1.65, color: "#3A403C" }}>
                      {activeEvent.bring.map((item, i) => (
                        <li key={i}>{item}</li>
                      ))}
                    </ul>
                  </section>
                )}
              </div>

              <aside style={{ backgroundColor: "#FFFFFF", border: "1px solid #E5E0D5", borderRadius: "16px", padding: "22px", position: "sticky", top: "24px" }}>
                <div style={{ display: "flex", flexDirection: "column", gap: "14px", marginBottom: "20px" }}>
                  <div style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}>
                    <span style={{ color: "#185844", marginTop: "2px" }}><IconCalendar size={17} /></span>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: "15px" }}>{activeEvent.dateLabel}</div>
                      <div style={{ fontSize: "13px", color: "#5C635E" }}>{activeEvent.timeLabel}</div>
                    </div>
                  </div>

                  <div style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}>
                    <span style={{ color: "#185844", marginTop: "2px" }}><IconPin size={17} /></span>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: "15px" }}>{activeEvent.venue}</div>
                      <div style={{ fontSize: "13px", color: "#5C635E" }}>Hosted by {activeEvent.club}</div>
                    </div>
                  </div>

                  <div style={{ borderTop: "1px solid #EFECE4", paddingTop: "12px", display: "flex", justifyContent: "space-between", fontSize: "14px" }}>
                    <span style={{ color: "#5C635E" }}>Entry fee</span>
                    <strong style={{ color: "#202522" }}>{activeEvent.fee || "Free"}</strong>
                  </div>

                  {activeEvent.deadline && (
                    <div style={{ display: "flex", justifyContent: "space-between", fontSize: "14px", gap: "8px" }}>
                      <span style={{ color: "#5C635E" }}>Register by</span>
                      <strong style={{ color: "#202522", textAlign: "right" }}>{activeEvent.deadline}</strong>
                    </div>
                  )}
                </div>

                {registeredIds.includes(activeEvent.id) ? (
                  <div>
                    <button
                      type="button"
                      disabled
                      style={{
                        width: "100%",
                        padding: "13px 18px",
                        borderRadius: "12px",
                        border: "1px solid #185844",
                        backgroundColor: "#E3EFE6",
                        color: "#185844",
                        fontWeight: 700,
                        fontSize: "15px",
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: "8px",
                        cursor: "default",
                      }}
                    >
                      <IconCheck size={17} /> Registered
                    </button>
                    <p role="status" style={{ margin: "10px 0 0", fontSize: "13px", color: "#185844", lineHeight: 1.45 }}>
                      {justRegisteredId === activeEvent.id
                        ? `You're confirmed for ${activeEvent.title}. Saved under your Registered tab.`
                        : `You are already registered for this event.`}
                    </p>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => handleRegister(activeEvent.id)}
                    className="relay-focus"
                    style={{
                      width: "100%",
                      padding: "13px 18px",
                      borderRadius: "12px",
                      border: "none",
                      backgroundColor: "#185844",
                      color: "#FFFFFF",
                      fontWeight: 700,
                      fontSize: "15px",
                      cursor: "pointer",
                    }}
                  >
                    Register
                  </button>
                )}
              </aside>
            </div>
          </main>
        ) : (
          /* =====================================================================
              DISCOVER EVENTS PAGE (FULL WIDTH)
             ===================================================================== */
          <main style={{ width: "100%", padding: "28px 32px 72px" }}>
            <section aria-label="Search events" style={{ marginBottom: "18px" }}>
              <div className="discover-header-row">
                <div>
                  <h1 className="relay-heading" style={{ fontSize: "clamp(26px, 3.2vw, 34px)", fontWeight: 800, margin: 0, letterSpacing: "-0.02em" }}>
                    Discover Events
                  </h1>
                  <p style={{ margin: "4px 0 0", fontSize: "14px", color: "#5C635E" }}>
                    Campus talks, workshops, cultural nights, and hackathons across Pune clubs
                  </p>
                </div>

                <div style={{ position: "relative", flex: "1 1 440px", maxWidth: "540px" }}>
                  <label htmlFor="relay-event-search" style={{ position: "absolute", width: "1px", height: "1px", overflow: "hidden", clip: "rect(0 0 0 0)" }}>
                    Search events, clubs, or venues
                  </label>
                  <div style={{ position: "relative", display: "flex", alignItems: "center" }}>
                    <span style={{ position: "absolute", left: "14px", color: "#5C635E", display: "flex" }}>
                      <IconSearch size={18} />
                    </span>
                    <input
                      id="relay-event-search"
                      ref={searchInputRef}
                      type="search"
                      value={searchQuery}
                      placeholder="Search events, clubs, or venues"
                      autoComplete="off"
                      role="combobox"
                      aria-expanded={showSuggestions && suggestions.length > 0}
                      aria-controls="relay-search-suggestions"
                      aria-activedescendant={activeSuggestionIdx >= 0 ? `suggestion-${suggestions[activeSuggestionIdx]?.id}` : undefined}
                      onFocus={() => setShowSuggestions(true)}
                      onBlur={() => setTimeout(() => setShowSuggestions(false), 160)}
                      onKeyDown={handleSearchKeyDown}
                      onChange={(e) => {
                        setSearchQuery(e.target.value);
                        setShowSuggestions(true);
                        setActiveSuggestionIdx(-1);
                      }}
                      className="relay-focus"
                      style={{
                        width: "100%",
                        padding: "12px 16px 12px 42px",
                        fontSize: "15px",
                        fontFamily: "inherit",
                        color: "#202522",
                        backgroundColor: "#FFFFFF",
                        border: "1px solid #D8D1C3",
                        borderRadius: "14px",
                      }}
                    />
                  </div>

                  {showSuggestions && suggestions.length > 0 && (
                    <ul
                      id="relay-search-suggestions"
                      role="listbox"
                      style={{
                        position: "absolute",
                        top: "calc(100% + 6px)",
                        left: 0,
                        right: 0,
                        margin: 0,
                        padding: "6px",
                        listStyle: "none",
                        backgroundColor: "#FFFFFF",
                        border: "1px solid #D8D1C3",
                        borderRadius: "14px",
                        zIndex: 25,
                      }}
                    >
                      {suggestions.map((ev, idx) => (
                        <li
                          key={ev.id}
                          id={`suggestion-${ev.id}`}
                          role="option"
                          aria-selected={idx === activeSuggestionIdx}
                          onMouseDown={() => openEventDetails(ev.id)}
                          style={{
                            padding: "10px 12px",
                            borderRadius: "10px",
                            cursor: "pointer",
                            backgroundColor: idx === activeSuggestionIdx ? "#E3EFE6" : "transparent",
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                            gap: "12px",
                          }}
                        >
                          <span style={{ fontWeight: 600, fontSize: "14px", color: "#202522" }}>{ev.title}</span>
                          <span style={{ fontSize: "12px", color: "#185844", fontWeight: 600, whiteSpace: "nowrap" }}>
                            {ev.club} • {ev.category}
                          </span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </section>

            {/* Discovery Controls Strip */}
            <section aria-label="Filter and sort events" style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "12px", paddingBottom: "20px", borderBottom: "1px solid #E6E1D6", marginBottom: "24px" }}>
              <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "8px" }}>
                {["All", "This week", "Registered", "Popular"].map((tab) => {
                  const selected = quickTab === tab;
                  return (
                    <button
                      key={tab}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => setQuickTab(tab)}
                      className="relay-focus"
                      style={{
                        padding: "8px 15px",
                        borderRadius: "999px",
                        border: selected ? "1px solid #185844" : "1px solid #DDD6C8",
                        backgroundColor: selected ? "#E3EFE6" : "#FFFFFF",
                        color: selected ? "#185844" : "#202522",
                        fontWeight: selected ? 700 : 500,
                        fontSize: "13.5px",
                        cursor: "pointer",
                      }}
                    >
                      {tab}
                    </button>
                  );
                })}

                <label htmlFor="category-filter" style={{ position: "absolute", width: "1px", height: "1px", overflow: "hidden" }}>
                  Category
                </label>
                <select
                  id="category-filter"
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="relay-focus"
                  style={{
                    padding: "8px 14px",
                    borderRadius: "999px",
                    border: selectedCategory !== "All Categories" ? "1px solid #185844" : "1px solid #DDD6C8",
                    backgroundColor: selectedCategory !== "All Categories" ? "#E3EFE6" : "#FFFFFF",
                    color: selectedCategory !== "All Categories" ? "#185844" : "#202522",
                    fontWeight: 600,
                    fontSize: "13.5px",
                    fontFamily: "inherit",
                    cursor: "pointer",
                  }}
                >
                  {CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: "12px", flexWrap: "wrap" }}>
                <span aria-live="polite" style={{ fontSize: "13.5px", color: "#5C635E", fontWeight: 500 }}>
                  {filteredEvents.length} {filteredEvents.length === 1 ? "event" : "events"}
                </span>

                {hasActiveFilters && (
                  <button
                    type="button"
                    onClick={clearAllFilters}
                    className="relay-focus"
                    style={{
                      background: "none",
                      border: "none",
                      padding: "4px 6px",
                      fontSize: "13.5px",
                      fontWeight: 700,
                      color: "#185844",
                      textDecoration: "underline",
                      cursor: "pointer",
                    }}
                  >
                    Clear filters
                  </button>
                )}

                <label htmlFor="sort-control" style={{ position: "absolute", width: "1px", height: "1px", overflow: "hidden" }}>
                  Sort events
                </label>
                <select
                  id="sort-control"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="relay-focus"
                  style={{
                    padding: "8px 14px",
                    borderRadius: "999px",
                    border: "1px solid #DDD6C8",
                    backgroundColor: "#FFFFFF",
                    color: "#202522",
                    fontWeight: 500,
                    fontSize: "13.5px",
                    fontFamily: "inherit",
                    cursor: "pointer",
                  }}
                >
                  <option value="soonest">Soonest first</option>
                  <option value="popular">Most popular</option>
                </select>
              </div>
            </section>

            {/* Featured Banner Carousel */}
            {!hasActiveFilters && featuredEvents.length > 0 && (() => {
              const currentBanner = featuredEvents[slideIdx];
              const nextIdx = (slideIdx + 1) % featuredEvents.length;
              const nextBanner = featuredEvents[nextIdx];
              const isLightBanner = currentBanner.bannerTheme === "fesa";

              return (
                <section
                  aria-roledescription="carousel"
                  aria-label="Featured campus events"
                  onMouseEnter={() => setIsPaused(true)}
                  onMouseLeave={() => setIsPaused(false)}
                  onFocus={() => setIsPaused(true)}
                  onBlur={() => setIsPaused(false)}
                  onTouchStart={(e) => {
                    touchStartX.current = e.touches[0].clientX;
                  }}
                  onTouchEnd={(e) => {
                    if (touchStartX.current === null) return;
                    const delta = e.changedTouches[0].clientX - touchStartX.current;
                    if (delta > 45) {
                      setSlideIdx((prev) => (prev - 1 + featuredEvents.length) % featuredEvents.length);
                    } else if (delta < -45) {
                      setSlideIdx((prev) => (prev + 1) % featuredEvents.length);
                    }
                    touchStartX.current = null;
                  }}
                  style={{ marginBottom: "32px" }}
                >
                  <div className="banner-track">
                    <div className="banner-main">
                      <div style={{ position: "absolute", inset: 0 }}>
                        <EventPosterArtwork type={currentBanner.artworkType} alt={currentBanner.artworkAlt} isBanner />
                      </div>
                      <div
                        style={{
                          position: "absolute",
                          inset: 0,
                          background: isLightBanner
                            ? "linear-gradient(90deg, rgba(250,248,243,0.96) 0%, rgba(250,248,243,0.86) 52%, rgba(250,248,243,0.15) 100%)"
                            : "linear-gradient(90deg, rgba(16,22,20,0.92) 0%, rgba(16,22,20,0.74) 54%, rgba(16,22,20,0.18) 100%)",
                        }}
                      />

                      <div
                        style={{
                          position: "relative",
                          zIndex: 2,
                          height: "100%",
                          padding: "24px 28px",
                          display: "flex",
                          flexDirection: "column",
                          justifyContent: "space-between",
                          maxWidth: "560px",
                          color: isLightBanner ? "#202522" : "#FAF8F3",
                        }}
                      >
                        <div>
                          <div style={{ fontSize: "12px", fontWeight: 700, letterSpacing: "0.06em", textTransform: "uppercase", color: isLightBanner ? "#185844" : "#FDE68A", marginBottom: "6px" }}>
                            Featured • {currentBanner.club}
                          </div>
                          <h2 className="relay-heading" style={{ fontSize: "clamp(21px, 2.6vw, 29px)", lineHeight: 1.15, margin: "0 0 8px" }}>
                            {currentBanner.title}
                          </h2>
                          <p style={{ margin: 0, fontSize: "14px", lineHeight: 1.45, opacity: 0.9 }}>
                            {currentBanner.bannerSubtitle}
                          </p>
                        </div>

                        <div style={{ display: "flex", alignItems: "center", gap: "14px", flexWrap: "wrap", marginTop: "16px" }}>
                          <button
                            type="button"
                            onClick={() => openEventDetails(currentBanner.id)}
                            className="relay-focus"
                            style={{
                              padding: "10px 18px",
                              borderRadius: "10px",
                              border: "none",
                              backgroundColor: "#185844",
                              color: "#FFFFFF",
                              fontWeight: 700,
                              fontSize: "14px",
                              cursor: "pointer",
                            }}
                          >
                            View event
                          </button>
                          <span style={{ fontSize: "13px", fontWeight: 600 }}>
                            {currentBanner.dateLabel} • {currentBanner.venue}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div
                      role="button"
                      tabIndex={0}
                      aria-label={`Next featured event: ${nextBanner.title}`}
                      onClick={() => setSlideIdx(nextIdx)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setSlideIdx(nextIdx);
                        }
                      }}
                      className="banner-peek relay-focus"
                    >
                      <EventPosterArtwork type={nextBanner.artworkType} alt={nextBanner.artworkAlt} isBanner />
                    </div>
                  </div>

                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: "12px" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                      {featuredEvents.map((ev, idx) => (
                        <button
                          key={ev.id}
                          type="button"
                          aria-label={`Show slide ${idx + 1}: ${ev.title}`}
                          aria-current={idx === slideIdx}
                          onClick={() => setSlideIdx(idx)}
                          className="relay-focus"
                          style={{
                            width: idx === slideIdx ? "26px" : "9px",
                            height: "9px",
                            borderRadius: "999px",
                            border: "none",
                            backgroundColor: idx === slideIdx ? "#185844" : "#D2CBBF",
                            cursor: "pointer",
                            transition: "width 180ms ease",
                          }}
                        />
                      ))}
                    </div>

                    <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                      <button
                        type="button"
                        onClick={() => setUserPaused((p) => !p)}
                        className="relay-focus"
                        style={{
                          padding: "6px 12px",
                          borderRadius: "999px",
                          border: "1px solid #DDD6C8",
                          backgroundColor: "#FFFFFF",
                          color: "#202522",
                          fontSize: "12.5px",
                          fontWeight: 600,
                          cursor: "pointer",
                        }}
                      >
                        {userPaused ? "Play" : "Pause"}
                      </button>
                      <button
                        type="button"
                        aria-label="Previous banner"
                        onClick={() => setSlideIdx((prev) => (prev - 1 + featuredEvents.length) % featuredEvents.length)}
                        className="relay-focus"
                        style={{ width: "32px", height: "32px", borderRadius: "999px", border: "1px solid #DDD6C8", backgroundColor: "#FFFFFF", display: "inline-flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}
                      >
                        <IconChevronLeft size={16} />
                      </button>
                      <button
                        type="button"
                        aria-label="Next banner"
                        onClick={() => setSlideIdx((prev) => (prev + 1) % featuredEvents.length)}
                        className="relay-focus"
                        style={{ width: "32px", height: "32px", borderRadius: "999px", border: "1px solid #DDD6C8", backgroundColor: "#FFFFFF", display: "inline-flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}
                      >
                        <IconChevronRight size={16} />
                      </button>
                    </div>
                  </div>
                </section>
              );
            })()}

            {/* Upcoming Events Grid */}
            <section aria-label="Upcoming campus events">
              {filteredEvents.length === 0 ? (
                <div style={{ backgroundColor: "#FFFFFF", border: "1px solid #E5E0D5", borderRadius: "16px", padding: "44px 24px", textAlign: "center" }}>
                  {quickTab === "Registered" && registeredIds.length === 0 ? (
                    <>
                      <h2 className="relay-heading" style={{ fontSize: "21px", margin: "0 0 8px" }}>
                        No registered events yet
                      </h2>
                      <p style={{ margin: "0 0 18px", fontSize: "14.5px", color: "#5C635E" }}>
                        Explore upcoming campus sessions and reserve your spot in one click.
                      </p>
                      <button
                        type="button"
                        onClick={clearAllFilters}
                        className="relay-focus"
                        style={{ padding: "10px 20px", borderRadius: "10px", border: "none", backgroundColor: "#185844", color: "#FFFFFF", fontWeight: 700, fontSize: "14px", cursor: "pointer" }}
                      >
                        Browse events
                      </button>
                    </>
                  ) : (
                    <>
                      <h2 className="relay-heading" style={{ fontSize: "21px", margin: "0 0 8px" }}>
                        No matching events found
                      </h2>
                      <p style={{ margin: "0 0 18px", fontSize: "14.5px", color: "#5C635E" }}>
                        Try a different club, venue, or reset your active filters.
                      </p>
                      <button
                        type="button"
                        onClick={clearAllFilters}
                        className="relay-focus"
                        style={{ padding: "10px 20px", borderRadius: "10px", border: "none", backgroundColor: "#185844", color: "#FFFFFF", fontWeight: 700, fontSize: "14px", cursor: "pointer" }}
                      >
                        Clear filters
                      </button>
                    </>
                  )}
                </div>
              ) : (
                <div className="events-grid">
                  {filteredEvents.map((ev) => {
                    const isRegistered = registeredIds.includes(ev.id);
                    return (
                      <button
                        key={ev.id}
                        type="button"
                        onClick={() => openEventDetails(ev.id)}
                        className="relay-card"
                      >
                        <div style={{ width: "100%", aspectRatio: "16 / 9", backgroundColor: "#EFECE4", borderBottom: "1px solid #EFECE4" }}>
                          <EventPosterArtwork type={ev.artworkType} alt={ev.artworkAlt} />
                        </div>

                        <div style={{ padding: "16px 18px 18px", display: "flex", flexDirection: "column", justifyContent: "space-between", flex: 1, gap: "12px", width: "100%" }}>
                          <div>
                            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "8px", marginBottom: "6px" }}>
                              <span style={{ fontSize: "11.5px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.06em", color: "#185844" }}>
                                {ev.category}
                              </span>
                              {isRegistered && (
                                <span style={{ display: "inline-flex", alignItems: "center", gap: "4px", fontSize: "11.5px", fontWeight: 700, color: "#185844", backgroundColor: "#E3EFE6", padding: "3px 9px", borderRadius: "999px" }}>
                                  <IconCheck size={12} /> Registered
                                </span>
                              )}
                            </div>

                            <h3 className="relay-heading" style={{ fontSize: "18px", lineHeight: 1.25, margin: "0 0 10px", color: "#202522" }}>
                              {ev.title}
                            </h3>

                            <div style={{ display: "flex", flexDirection: "column", gap: "5px", fontSize: "13.5px", color: "#4D544F" }}>
                              <div style={{ display: "flex", alignItems: "center", gap: "7px" }}>
                                <IconCalendar size={14} />
                                <span>{ev.dateLabel} • {ev.timeLabel.split("–")[0].trim()}</span>
                              </div>
                              <div style={{ display: "flex", alignItems: "center", gap: "7px" }}>
                                <IconPin size={14} />
                                <span>{ev.venue}</span>
                              </div>
                            </div>
                          </div>

                          <div style={{ borderTop: "1px solid #F1EDE4", paddingTop: "10px", display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: "13px" }}>
                            <span style={{ color: "#5C635E" }}>
                              Hosted by <strong style={{ color: "#202522" }}>{ev.club}</strong>
                            </span>
                            <span style={{ color: "#185844", fontWeight: 700 }}>{ev.fee || "Free"}</span>
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </section>
          </main>
        )}
      </div>
    </div>
  );
}
