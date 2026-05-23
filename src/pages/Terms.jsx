import { useEffect } from "react";
const C = { black: "#080808", orange: "#FF4D00", white: "#FFFFFF", dim: "rgba(255,255,255,0.55)" };
const FONTS = `@import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Mono:wght@400;500&display=swap'); *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; } body { background: ${C.black}; color: ${C.white}; font-family: 'DM Mono', monospace; } .bebas { font-family: 'Bebas Neue', sans-serif; }`;

export default function Terms() {
  useEffect(() => {
    document.title = "Terms of Service — BLOK";
  }, []);
  return (
    <>
      <style>{FONTS}</style>
      <div style={{ maxWidth: 680, margin: "0 auto", padding: "80px 40px" }}>
        <a href="/" className="bebas" style={{ color: C.orange, fontSize: 20, letterSpacing: 2, textDecoration: "none", display: "block", marginBottom: 48 }}>← BLOK</a>
        <h1 className="bebas" style={{ fontSize: 64, lineHeight: 0.9, marginBottom: 40 }}>TERMS OF<br />SERVICE</h1>
        <div style={{ fontSize: 12, color: C.dim, lineHeight: 1.8 }}>
          <p style={{ marginBottom: 24 }}>Last updated: April 2026</p>
          <p style={{ marginBottom: 24 }}>By downloading or using BLOK, you agree to these terms. BLOK is provided as-is. We make no warranty that the app will be error-free or uninterrupted, though we try very hard.</p>
          <p style={{ marginBottom: 24 }}><strong style={{ color: C.white }}>One-time purchase:</strong> The Pro unlock is a non-consumable one-time purchase. It entitles you to the Pro features for the lifetime of the app on the platform you purchased it from.</p>
          <p style={{ marginBottom: 24 }}><strong style={{ color: C.white }}>Refunds:</strong> Handled by Apple App Store or Google Play per their standard policies.</p>
          <p style={{ marginBottom: 24 }}><strong style={{ color: C.white }}>Contact:</strong> <a href="mailto:support@getblok.io" style={{ color: C.orange, textDecoration: "none" }}>support@getblok.io</a></p>
        </div>
      </div>
    </>
  );
}
