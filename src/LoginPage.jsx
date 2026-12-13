import { useState } from "react";

export default function LoginPage({ onLoginSuccess, onBackHome }) {
    const [mode, setMode] = useState("login"); // "login" | "signup"
    const [fullName, setFullName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    function handleSubmit(e) {
        e.preventDefault();
        setError("");

        const trimmedEmail = email.trim().toLowerCase();
        if (!trimmedEmail || !trimmedEmail.includes("@")) {
            setError("Please enter a valid college email address.");
            return;
        }

        if (password.trim().length < 6) {
            setError("Password must be at least 6 characters.");
            return;
        }

        if (mode === "signup" && !fullName.trim()) {
            setError("Please enter your full name.");
            return;
        }

        const derivedName =
            fullName.trim() ||
            trimmedEmail
                .split("@")[0]
                .replace(/[._-]/g, " ")
                .replace(/\b\w/g, (ch) => ch.toUpperCase());

        onLoginSuccess({
            name: derivedName,
            email: trimmedEmail,
        });
    }

    return (
        <div
            style={{
                width: "100%",
                minHeight: "100vh",
                backgroundColor: "#FAF8F3",
                color: "#202522",
                fontFamily: "'DM Sans', system-ui, sans-serif",
                display: "flex",
                flexDirection: "column",
            }}
        >
            {/* Top Bar */}
            <header
                style={{
                    width: "100%",
                    padding: "16px 28px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                }}
            >
                <button
                    type="button"
                    onClick={onBackHome}
                    style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "10px",
                        background: "none",
                        border: "none",
                        padding: 0,
                        cursor: "pointer",
                        color: "#202522",
                    }}
                >
                    <span
                        style={{
                            width: "30px",
                            height: "30px",
                            borderRadius: "9px",
                            backgroundColor: "#185844",
                            color: "#FFFFFF",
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
                        style={{
                            fontFamily: "'Bricolage Grotesque', system-ui, sans-serif",
                            fontSize: "21px",
                            fontWeight: 800,
                            letterSpacing: "-0.02em",
                        }}
                    >
                        relay
                    </span>
                </button>

                <button
                    type="button"
                    onClick={onBackHome}
                    style={{
                        backgroundColor: "#FFFFFF",
                        border: "1px solid #DFD9CC",
                        borderRadius: "999px",
                        padding: "8px 16px",
                        fontSize: "13.5px",
                        fontWeight: 600,
                        color: "#202522",
                        cursor: "pointer",
                    }}
                >
                    ← Back to Home
                </button>
            </header>

            {/* Centered Login Card */}
            <main
                style={{
                    flex: 1,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    padding: "24px",
                }}
            >
                <div
                    style={{
                        width: "100%",
                        maxWidth: "430px",
                        backgroundColor: "#FFFFFF",
                        border: "1px solid #E5E0D5",
                        borderRadius: "20px",
                        padding: "32px 28px",
                    }}
                >
                    <span
                        style={{
                            display: "inline-block",
                            fontSize: "12px",
                            fontWeight: 700,
                            color: "#185844",
                            backgroundColor: "#E3EFE6",
                            padding: "4px 11px",
                            borderRadius: "999px",
                            marginBottom: "12px",
                        }}
                    >
                        Campus Workspace Access
                    </span>

                    <h1
                        style={{
                            fontFamily: "'Bricolage Grotesque', system-ui, sans-serif",
                            fontSize: "28px",
                            fontWeight: 800,
                            margin: "0 0 6px",
                            letterSpacing: "-0.02em",
                        }}
                    >
                        {mode === "login" ? "Sign in to Relay" : "Create your Relay account"}
                    </h1>

                    <p style={{ margin: "0 0 22px", fontSize: "14px", color: "#5C635E" }}>
                        {mode === "login"
                            ? "Use your college email address to manage clubs and events."
                            : "Join your campus clubs with your student email."}
                    </p>

                    <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                        {mode === "signup" && (
                            <div>
                                <label
                                    htmlFor="relay-fullname"
                                    style={{ display: "block", fontSize: "13px", fontWeight: 600, marginBottom: "6px" }}
                                >
                                    Full Name
                                </label>
                                <input
                                    id="relay-fullname"
                                    type="text"
                                    value={fullName}
                                    onChange={(e) => setFullName(e.target.value)}
                                    placeholder="Meena Dhanawat"
                                    style={{
                                        width: "100%",
                                        padding: "11px 14px",
                                        borderRadius: "11px",
                                        border: "1px solid #D8D1C3",
                                        fontSize: "14.5px",
                                        fontFamily: "inherit",
                                    }}
                                />
                            </div>
                        )}

                        <div>
                            <label
                                htmlFor="relay-email"
                                style={{ display: "block", fontSize: "13px", fontWeight: 600, marginBottom: "6px" }}
                            >
                                College Email Address
                            </label>
                            <input
                                id="relay-email"
                                type="email"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="you@college.edu.in"
                                style={{
                                    width: "100%",
                                    padding: "11px 14px",
                                    borderRadius: "11px",
                                    border: "1px solid #D8D1C3",
                                    fontSize: "14.5px",
                                    fontFamily: "inherit",
                                }}
                            />
                        </div>

                        <div>
                            <label
                                htmlFor="relay-password"
                                style={{ display: "block", fontSize: "13px", fontWeight: 600, marginBottom: "6px" }}
                            >
                                Password
                            </label>
                            <input
                                id="relay-password"
                                type="password"
                                required
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="Minimum 6 characters"
                                style={{
                                    width: "100%",
                                    padding: "11px 14px",
                                    borderRadius: "11px",
                                    border: "1px solid #D8D1C3",
                                    fontSize: "14.5px",
                                    fontFamily: "inherit",
                                }}
                            />
                        </div>

                        {error && (
                            <div
                                role="alert"
                                style={{
                                    backgroundColor: "#FDECEC",
                                    color: "#991B1B",
                                    border: "1px solid #F5C2C2",
                                    borderRadius: "10px",
                                    padding: "9px 12px",
                                    fontSize: "13px",
                                    fontWeight: 600,
                                }}
                            >
                                {error}
                            </div>
                        )}

                        <button
                            type="submit"
                            style={{
                                marginTop: "4px",
                                width: "100%",
                                padding: "12px 18px",
                                borderRadius: "11px",
                                border: "none",
                                backgroundColor: "#185844",
                                color: "#FFFFFF",
                                fontWeight: 700,
                                fontSize: "15px",
                                fontFamily: "inherit",
                                cursor: "pointer",
                            }}
                        >
                            {mode === "login" ? "Continue with Email →" : "Create Account →"}
                        </button>
                    </form>

                    <div
                        style={{
                            marginTop: "18px",
                            paddingTop: "16px",
                            borderTop: "1px solid #EFECE4",
                            textAlign: "center",
                            fontSize: "13.5px",
                            color: "#5C635E",
                        }}
                    >
                        {mode === "login" ? "New to Relay? " : "Already have an account? "}
                        <button
                            type="button"
                            onClick={() => {
                                setMode(mode === "login" ? "signup" : "login");
                                setError("");
                            }}
                            style={{
                                background: "none",
                                border: "none",
                                padding: 0,
                                color: "#185844",
                                fontWeight: 700,
                                fontSize: "13.5px",
                                fontFamily: "inherit",
                                cursor: "pointer",
                                textDecoration: "underline",
                            }}
                        >
                            {mode === "login" ? "Sign up with college email" : "Sign in"}
                        </button>
                    </div>
                </div>
            </main>
        </div>
    );
}
