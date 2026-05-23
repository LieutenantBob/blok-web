import { useEffect } from "react";
const C = { black: "#080808", orange: "#FF4D00", white: "#FFFFFF", dim: "rgba(255,255,255,0.55)" };
const FONTS = `@import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Mono:wght@400;500&display=swap'); *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; } body { background: ${C.black}; color: ${C.white}; font-family: 'DM Mono', monospace; } .bebas { font-family: 'Bebas Neue', sans-serif; }`;

export default function Support() {
  useEffect(() => {
    document.title = "Support — BLOK";
  }, []);
  return (
    <>
      <style>{FONTS}</style>
      <div style={{ maxWidth: 680, margin: "0 auto", padding: "80px 40px" }}>
        <a href="/" className="bebas" style={{ color: C.orange, fontSize: 20, letterSpacing: 2, textDecoration: "none", display: "block", marginBottom: 48 }}>← BLOK</a>
        <h1 className="bebas" style={{ fontSize: 64, lineHeight: 0.9, marginBottom: 40 }}>SUPPORT</h1>
        <div style={{ fontSize: 13, color: C.dim, lineHeight: 1.8 }}>
          <p style={{ marginBottom: 32 }}>Having an issue? We respond to every email within 24 hours.</p>
          <a href="mailto:support@getblok.io" className="bebas" style={{
            display: "inline-block", fontSize: 24, color: C.black,
            background: C.orange, padding: "12px 32px", borderRadius: 6,
            textDecoration: "none", letterSpacing: 2,
          }}>
            EMAIL SUPPORT
          </a>
          <div style={{ marginTop: 48 }}>
            <p style={{ marginBottom: 16, color: C.white }}>Common questions:</p>
            {[
              ["How do I restore my purchase?", "Open Settings in the app, tap 'Restore Purchase'. Your Pro unlock will be restored immediately."],
              ["The timer paused when I locked my screen", "On iOS, make sure Background App Refresh is enabled for BLOK in Settings. On Android, disable battery optimisation for BLOK."],
              ["My music stopped during the workout", "This should not happen. Please email us with your device model and OS version and we will fix it."],
            ].map(([q, a], i) => (
              <div key={i} style={{ marginBottom: 28, paddingBottom: 28, borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
                <div style={{ color: C.white, marginBottom: 8, fontWeight: 500 }}>{q}</div>
                <div style={{ color: C.dim, fontSize: 12 }}>{a}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
