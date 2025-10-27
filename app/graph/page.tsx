import Link from "next/link";

export default function GraphPage() {
  return (
    <main
      style={{
        minHeight: "100vh",
        display: "grid",
        placeItems: "center",
        background: "#f7f7fb",
        padding: 24,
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
        <h2 style={{ margin: 0, fontSize: 24, fontWeight: 700 }}>
          소리 탐색 그래프 
        </h2>
        <p style={{ color: "#666", marginTop: 8 }}>여기도 나중에 그래프 자리</p>
        <Link href="/" style={{ display: "inline-block", marginTop: 16 }}>
          ← 홈으로
        </Link>
      </div>
    </main>
  );
}
