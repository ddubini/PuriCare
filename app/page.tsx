"use client";
import { useState } from "react";
import Link from "next/link";

export default function Home() {
  const [started, setStarted] = useState(false);

  return (
    <main
      style={{
        minHeight: "100vh",
        display: "grid",
        placeItems: "center",
        background: "#f7f7fb",
        padding: "24px",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: 520,
          background: "white",
          borderRadius: 16,
          boxShadow: "0 10px 30px rgba(0,0,0,0.06)",
          padding: 24,
          textAlign: "center",
        }}
      >
        <h1 style={{ margin: 0, fontSize: 28, fontWeight: 700 }}>PuriCare</h1>
        <p style={{ color: "#666", marginTop: 8, marginBottom: 24 }}>
          Home
        </p>

        {!started ? (
          <button
            onClick={() => setStarted(true)}
            style={{
              appearance: "none",
              border: "none",
              outline: "none",
              cursor: "pointer",
              background: "#4F46E5",
              color: "white",
              fontWeight: 700,
              padding: "14px 18px",
              borderRadius: 12,
              fontSize: 16,
            }}
          >
            PuriCare Start
          </button>
        ) : (
          <div style={{ display: "grid", gap: 12 }}>
            <Link
              href="/sound"
              style={{
                display: "inline-block",
                textDecoration: "none",
                textAlign: "center",
                background: "#EEF2FF",
                color: "#1F2937",
                fontWeight: 600,
                padding: "12px 16px",
                borderRadius: 12,
                fontSize: 16,
                border: "1px solid #E5E7EB",
              }}
            >
              1) 소리 탐색
            </Link>
            <Link
              href="/graph"
              style={{
                display: "inline-block",
                textDecoration: "none",
                textAlign: "center",
                background: "#EEF2FF",
                color: "#1F2937",
                fontWeight: 600,
                padding: "12px 16px",
                borderRadius: 12,
                fontSize: 16,
                border: "1px solid #E5E7EB",
              }}
            >
              2) 소리 탐색 그래프
            </Link>
          </div>
        )}
      </div>
    </main>
  );
}

