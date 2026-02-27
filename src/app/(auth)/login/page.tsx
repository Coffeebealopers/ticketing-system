"use client";

import { useState } from "react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [focused, setFocused] = useState<"email" | "password" | null>(null);

  const [err, setErr] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErr(null);
    setLoading(true);

    // TEMP: for now, just validate form
    if (!email || !password) {
      setLoading(false);
      setErr("Please enter email and password.");
      return;
    }

    // Later: connect to /api/auth/login
    setTimeout(() => {
      setLoading(false);
      alert("Login form OK ✅ Next step: connect to database API.");
    }, 700);
  }

  const baseInput: React.CSSProperties = {
    width: "100%",
    padding: "14px 16px",
    borderRadius: 999, // pill shape
    border: "none",
    outline: "none",
    background: "rgba(255,255,255,0.72)",
    boxShadow: "inset 0 0 0 1px rgba(0,0,0,0.06)",
    marginTop: 6,
    marginBottom: 16,
  };

  const emailInput: React.CSSProperties = {
    ...baseInput,
    boxShadow:
      focused === "email"
        ? "inset 0 0 0 1px rgba(0,0,0,0.06), 0 0 0 4px rgba(11,42,91,0.12)"
        : baseInput.boxShadow,
  };

  const passwordInput: React.CSSProperties = {
    ...baseInput,
    boxShadow:
      focused === "password"
        ? "inset 0 0 0 1px rgba(0,0,0,0.06), 0 0 0 4px rgba(11,42,91,0.12)"
        : baseInput.boxShadow,
  };

  return (
    <div style={{ maxWidth: 460, margin: "0 auto" }}>

      <form onSubmit={onSubmit}>
        <label style={label}>Email</label>
        <input
          style={emailInput}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          onFocus={() => setFocused("email")}
          onBlur={() => setFocused(null)}
          placeholder="name@dict.gov.ph"
        />

        <label style={label}>Password</label>
        <input
          style={passwordInput}
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          onFocus={() => setFocused("password")}
          onBlur={() => setFocused(null)}
          placeholder="••••••••"
        />

        {err && <div style={errorBox}>{err}</div>}

        <button style={button} disabled={loading}>
          {loading ? "Signing in..." : "Login"}
        </button>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginTop: 12,
            fontSize: 14,
          }}
        >
          <a href="/forgot-password">Forgot password?</a>
          <a href="/register">Create account</a>
        </div>
      </form>
    </div>
  );
}

const label: React.CSSProperties = {
  fontSize: 14,
  fontWeight: 700,
};

const button: React.CSSProperties = {
  width: "100%",
  padding: "12px 16px",
  borderRadius: 999, // pill button
  border: "none",
  fontWeight: 800,
  cursor: "pointer",
  background: "#0b2a5b",
  color: "white",
};

const errorBox: React.CSSProperties = {
  background: "#ffe6e6",
  border: "1px solid #ffb3b3",
  color: "#7a0000",
  padding: 10,
  borderRadius: 12,
  marginBottom: 12,
};