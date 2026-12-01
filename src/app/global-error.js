"use client";

// Last-resort boundary: replaces the root layout, so it brings its own <html>.
export default function GlobalError({ reset }) {
  return (
    <html lang="bn">
      <body style={{ fontFamily: "system-ui, sans-serif", display: "grid", placeItems: "center", minHeight: "100vh", margin: 0, background: "#f5f4fb", color: "#1c1b2e" }}>
        <div style={{ textAlign: "center", padding: 24 }}>
          <h1 style={{ fontSize: 22 }}>কিছু একটা সমস্যা হয়েছে</h1>
          <p style={{ color: "#62607a" }}>পেজটি আবার লোড করুন।</p>
          <button onClick={() => reset()} style={{ marginTop: 16, padding: "10px 20px", borderRadius: 12, border: 0, background: "#3b2fc9", color: "#fff", fontWeight: 600 }}>
            আবার চেষ্টা করুন
          </button>
        </div>
      </body>
    </html>
  );
}
