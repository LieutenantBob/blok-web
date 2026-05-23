import { useEffect } from "react";
const C = { black: "#080808", orange: "#FF4D00", white: "#FFFFFF", dim: "rgba(255,255,255,0.55)" };
const FONTS = `@import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Mono:wght@400;500&display=swap'); *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; } body { background: ${C.black}; color: ${C.white}; font-family: 'DM Mono', monospace; } .bebas { font-family: 'Bebas Neue', sans-serif; }`;

export default function Privacy() {
  useEffect(() => {
    document.title = "Privacy Policy — BLOK";
  }, []);
  return (
    <>
      <style>{FONTS}</style>
      <div style={{ maxWidth: 680, margin: "0 auto", padding: "80px 40px" }}>
        <a href="/" className="bebas" style={{ color: C.orange, fontSize: 20, letterSpacing: 2, textDecoration: "none", display: "block", marginBottom: 48 }}>← BLOK</a>
        <h1 className="bebas" style={{ fontSize: 64, lineHeight: 0.9, marginBottom: 40 }}>PRIVACY<br />POLICY</h1>
        <div style={{ fontSize: 12, color: C.dim, lineHeight: 1.8, letterSpacing: "0.05em" }}>
          <p style={{ marginBottom: 24 }}>Last updated: April 2026</p>
          <p style={{ marginBottom: 24 }}><strong style={{ color: C.white }}>BLOK does not collect personal data.</strong> The app stores your workout configurations locally on your device using on-device storage. No account is required to use the app.</p>
          <p style={{ marginBottom: 24 }}><strong style={{ color: C.white }}>Data stored on your device:</strong> Workout configurations, timer settings, and purchase status are stored locally using encrypted on-device storage (MMKV). This data never leaves your device unless you enable cloud sync, which stores data in your personal iCloud or Google account.</p>
          <p style={{ marginBottom: 24 }}><strong style={{ color: C.white }}>Analytics:</strong> BLOK does not use any third-party analytics, advertising SDKs, or tracking tools. There are no ads in the app, ever.</p>
          <p style={{ marginBottom: 24 }}><strong style={{ color: C.white }}>Purchases:</strong> In-app purchases are processed entirely through Apple App Store or Google Play. We do not receive or store your payment information.</p>
          <p style={{ marginBottom: 24 }}><strong style={{ color: C.white }}>Contact:</strong> For privacy questions, email <a href="mailto:support@getblok.io" style={{ color: C.orange, textDecoration: "none" }}>support@getblok.io</a></p>
        </div>
      </div>
    </>
  );
}
