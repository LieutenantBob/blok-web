import { useState, useEffect } from "react";

// ─── BRAND TOKENS ────────────────────────────────────────────
const C = {
  black:    "#080808",
  orange:   "#FF4D00",
  work:     "#7F1D1D",
  workAcc:  "#EF4444",
  rest:     "#0C2A3A",
  restAcc:  "#38BDF8",
  white:    "#FFFFFF",
  dim:      "rgba(255,255,255,0.45)",
  dimmer:   "rgba(255,255,255,0.18)",
};

// ─── FONTS ────────────────────────────────────────────────────
const FONTS = `
  @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Mono:wght@400;500&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  html { scroll-behavior: smooth; }
  body { background: ${C.black}; color: ${C.white}; font-family: 'DM Mono', monospace; -webkit-font-smoothing: antialiased; overflow-x: hidden; }

  ::-webkit-scrollbar { width: 3px; }
  ::-webkit-scrollbar-track { background: #111; }
  ::-webkit-scrollbar-thumb { background: ${C.orange}; border-radius: 2px; }

  .bebas { font-family: 'Bebas Neue', sans-serif; }
  .mono  { font-family: 'DM Mono', monospace; }

  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(24px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes fadeIn {
    from { opacity: 0; }
    to   { opacity: 1; }
  }
  @keyframes pulse {
    0%, 100% { opacity: 1; }
    50%       { opacity: 0.4; }
  }
  @keyframes scanline {
    0%   { transform: translateY(-100%); }
    100% { transform: translateY(100vh); }
  }
  @keyframes ticker {
    0%   { transform: translateX(0); }
    100% { transform: translateX(-50%); }
  }
`;

// ─── TIMER SIMULATION ─────────────────────────────────────────
// Single reducer-style tick keeps phase/seconds/round atomically consistent.
// Previous version recreated the interval on every phase flip and used a
// stale `phase` closure for the reset value, causing the first tick after a
// flip to lag and the reset value to be inverted.
function useTimerSim() {
  const [state, setState] = useState({ phase: "work", seconds: 20, round: 1 });

  useEffect(() => {
    const interval = setInterval(() => {
      setState(prev => {
        if (prev.seconds > 1) {
          return { ...prev, seconds: prev.seconds - 1 };
        }
        const nextPhase = prev.phase === "work" ? "rest" : "work";
        const nextSeconds = nextPhase === "work" ? 20 : 10;
        const nextRound =
          nextPhase === "work" ? (prev.round >= 8 ? 1 : prev.round + 1) : prev.round;
        return { phase: nextPhase, seconds: nextSeconds, round: nextRound };
      });
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return state;
}

// ─── COMPONENTS ───────────────────────────────────────────────

function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
      padding: "20px 40px",
      display: "flex", alignItems: "center", justifyContent: "space-between",
      background: scrolled ? "rgba(8,8,8,0.92)" : "transparent",
      backdropFilter: scrolled ? "blur(12px)" : "none",
      borderBottom: scrolled ? "1px solid rgba(255,255,255,0.06)" : "none",
      transition: "all 0.3s ease",
    }}>
      <a href="/" className="bebas" style={{ fontSize: 28, color: C.orange, letterSpacing: 2, textDecoration: "none" }}>BLOK</a>
      <div className="mono" style={{ fontSize: 11, color: C.dim, letterSpacing: "0.2em", display: "flex", gap: 32, alignItems: "center" }}>
        <a href="/#why" style={{ color: C.dim, textDecoration: "none" }}>WHY BLOK</a>
        <a href="/#pricing" style={{ color: C.dim, textDecoration: "none" }}>PRICING</a>
        <a href="/#download" style={{
          color: C.black, background: C.orange, padding: "6px 16px",
          borderRadius: 4, textDecoration: "none", fontWeight: 500,
        }}>DOWNLOAD</a>
      </div>
    </nav>
  );
}

function Hero() {
  const { phase, seconds, round } = useTimerSim();
  const isWork = phase === "work";
  const bg = isWork ? C.work : C.rest;
  const acc = isWork ? C.workAcc : C.restAcc;
  const label = isWork ? "WORK" : "REST";

  return (
    <section style={{
      minHeight: "100vh",
      background: bg,
      display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center",
      position: "relative", overflow: "hidden",
      transition: "background 0.25s cubic-bezier(0.4,0,0.2,1)",
    }}>
      <div style={{
        position: "absolute", inset: 0, pointerEvents: "none",
        backgroundImage: "repeating-linear-gradient(0deg, rgba(0,0,0,0.03) 0px, rgba(0,0,0,0.03) 1px, transparent 1px, transparent 4px)",
        zIndex: 1,
      }} />
      <div style={{
        position: "absolute", inset: 0, pointerEvents: "none", zIndex: 2,
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E")`,
        opacity: 0.6,
      }} />
      <div className="bebas" style={{
        position: "absolute", top: 80, left: 40, fontSize: 14,
        color: "rgba(255,255,255,0.2)", letterSpacing: "0.3em", zIndex: 10,
        animation: "fadeIn 1s ease 0.5s both",
      }}>
        BLOK — INTERVAL TIMER
      </div>
      <div className="mono" style={{
        position: "absolute", top: 80, right: 40, fontSize: 11,
        color: "rgba(255,255,255,0.35)", letterSpacing: "0.2em", zIndex: 10,
        animation: "fadeIn 1s ease 0.5s both",
      }}>
        ROUND {round}/8
      </div>
      <div className="mono" style={{
        fontSize: 13, letterSpacing: "0.4em", fontWeight: 500,
        color: "rgba(255,255,255,0.6)",
        marginBottom: 8, zIndex: 10,
        transition: "color 0.25s",
        animation: "fadeUp 0.8s ease 0.2s both",
      }}>
        {label}
      </div>
      <div className="bebas" style={{
        fontSize: "clamp(140px, 30vw, 320px)",
        lineHeight: 0.85,
        color: C.white,
        zIndex: 10,
        textShadow: `0 0 120px ${acc}66`,
        transition: "text-shadow 0.25s",
        animation: "fadeUp 0.6s ease 0.1s both",
        userSelect: "none",
      }}>
        {String(seconds).padStart(2, "0")}
      </div>
      <div style={{
        position: "absolute", bottom: 0, left: 0, right: 0, height: 3,
        background: "rgba(255,255,255,0.12)", zIndex: 10,
      }}>
        <div style={{
          height: "100%", background: acc,
          width: isWork ? `${(seconds / 20) * 100}%` : `${(seconds / 10) * 100}%`,
          transition: "width 1s linear, background 0.25s",
        }} />
      </div>
      <div className="mono" style={{
        position: "absolute", bottom: 32, left: "50%", transform: "translateX(-50%)",
        fontSize: 10, letterSpacing: "0.3em", color: "rgba(255,255,255,0.25)",
        zIndex: 10, animation: "pulse 2s ease infinite",
      }}>
        SCROLL ↓
      </div>
    </section>
  );
}

function Ticker() {
  const items = ["NO ADS", "NO CRASHES", "NO SUBSCRIPTIONS", "MUSIC KEEPS PLAYING", "$4.99 ONCE", "YOURS FOREVER"];
  const repeated = [...items, ...items, ...items, ...items];
  return (
    <div style={{
      background: C.orange, overflow: "hidden",
      padding: "10px 0", borderTop: `1px solid rgba(255,255,255,0.1)`,
    }}>
      <div style={{
        display: "flex", gap: 48, whiteSpace: "nowrap",
        animation: "ticker 18s linear infinite",
        width: "max-content",
      }}>
        {repeated.map((item, i) => (
          <span key={i} className="bebas" style={{
            fontSize: 15, letterSpacing: "0.2em", color: C.black,
          }}>
            {item} <span style={{ opacity: 0.4 }}>·</span>
          </span>
        ))}
      </div>
    </div>
  );
}

function WhySection() {
  const problems = [
    { bad: "Ads play mid-workout",               good: "Zero interruptions — ever" },
    { bad: "Music cuts out randomly",             good: "Your music keeps playing" },
    { bad: "Timer crashes mid-round",             good: "Built to never fail" },
    { bad: "Lose workouts when switching phones", good: "Cloud backup included" },
    { bad: "Pay monthly for a timer",             good: "$4.99 once. Yours forever." },
  ];

  return (
    <section id="why" style={{ background: C.black, padding: "120px 40px" }}>
      <div style={{ maxWidth: 900, margin: "0 auto" }}>
        <div className="mono" style={{
          fontSize: 11, letterSpacing: "0.3em", color: C.orange, marginBottom: 24,
        }}>
          01 — WHY BLOK
        </div>
        <h2 className="bebas" style={{
          fontSize: "clamp(48px, 8vw, 96px)", lineHeight: 0.95,
          marginBottom: 64, color: C.white,
        }}>
          EVERY OTHER<br />
          TIMER FAILS<br />
          <span style={{ color: C.orange }}>SOMEWHERE.</span>
        </h2>
        <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
          {problems.map((p, i) => (
            <div key={i} style={{
              display: "grid", gridTemplateColumns: "1fr auto 1fr",
              alignItems: "center", gap: 24,
              padding: "24px 0",
              borderBottom: "1px solid rgba(255,255,255,0.06)",
            }}>
              <div className="mono" style={{
                fontSize: 13, color: "rgba(255,255,255,0.3)",
                textDecoration: "line-through", textDecorationColor: "#EF444466",
              }}>
                {p.bad}
              </div>
              <div style={{ color: "rgba(255,255,255,0.12)", fontSize: 18 }}>→</div>
              <div className="mono" style={{
                fontSize: 13, color: C.white, fontWeight: 500,
                display: "flex", alignItems: "center", gap: 10,
              }}>
                <span style={{ color: "#4ADE80", fontSize: 11 }}>✓</span>
                {p.good}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Per-round exercise labels for the mockup — showcases per-round naming.
const ROUND_LABELS = [
  "JUMP SQUATS",
  "PUSH-UPS",
  "BURPEES",
  "MOUNTAIN CLIMBERS",
  "LUNGES",
  "PLANK TWISTS",
  "HIGH KNEES",
  "SIT-UPS",
];

function PhoneMockup() {
  const { phase, seconds, round } = useTimerSim();
  const isWork = phase === "work";
  const bg = isWork ? C.work : C.rest;
  const acc = isWork ? C.workAcc : C.restAcc;
  const exerciseLabel = isWork
    ? ROUND_LABELS[(round - 1) % ROUND_LABELS.length]
    : "BREATHE";

  return (
    <section style={{
      background: "#0A0A0A",
      padding: "80px 40px 120px",
      display: "flex", flexDirection: "column", alignItems: "center",
    }}>
      <div className="mono" style={{
        fontSize: 11, letterSpacing: "0.3em", color: C.orange, marginBottom: 48,
      }}>
        02 — THE EXPERIENCE
      </div>
      <div style={{
        width: 260, height: 520,
        background: "#111",
        borderRadius: 44,
        border: "2px solid rgba(255,255,255,0.1)",
        overflow: "hidden",
        boxShadow: `0 60px 120px rgba(0,0,0,0.8), 0 0 80px ${acc}22`,
        position: "relative",
        transition: "box-shadow 0.4s",
      }}>
        <div style={{
          position: "absolute", top: 0, left: "50%",
          transform: "translateX(-50%)",
          width: 100, height: 28,
          background: "#111",
          borderRadius: "0 0 20px 20px",
          zIndex: 20,
        }} />
        <div style={{
          position: "absolute", inset: 0,
          background: bg,
          transition: "background 0.25s cubic-bezier(0.4,0,0.2,1)",
          display: "flex", flexDirection: "column",
          alignItems: "center", justifyContent: "center",
        }}>
          <div style={{
            position: "absolute", inset: 0,
            backgroundImage: "repeating-linear-gradient(0deg, rgba(0,0,0,0.04) 0px, rgba(0,0,0,0.04) 1px, transparent 1px, transparent 3px)",
          }} />
          <div className="mono" style={{
            fontSize: 9, letterSpacing: "0.3em",
            color: "rgba(255,255,255,0.5)", marginBottom: 4,
            position: "relative", zIndex: 2,
          }}>
            {isWork ? "WORK" : "REST"} · ROUND {round}/8
          </div>
          <div className="bebas" style={{
            fontSize: 110, lineHeight: 0.9, color: C.white,
            position: "relative", zIndex: 2,
            textShadow: `0 0 60px ${acc}55`,
            transition: "text-shadow 0.25s",
          }}>
            {String(seconds).padStart(2, "0")}
          </div>
          <div className="mono" style={{
            fontSize: 8, color: "rgba(255,255,255,0.3)",
            marginTop: 8, letterSpacing: "0.2em",
            position: "relative", zIndex: 2,
          }}>
            {exerciseLabel}
          </div>
          <div style={{
            position: "absolute", bottom: 0, left: 0, right: 0, height: 2,
            background: "rgba(255,255,255,0.1)",
          }}>
            <div style={{
              height: "100%", background: acc,
              width: isWork ? `${(seconds / 20) * 100}%` : `${(seconds / 10) * 100}%`,
              transition: "width 1s linear, background 0.25s",
            }} />
          </div>
          <div style={{
            position: "absolute", bottom: 24,
            width: 44, height: 44,
            borderRadius: "50%",
            border: "1px solid rgba(255,255,255,0.2)",
            display: "flex", alignItems: "center", justifyContent: "center",
          }}>
            <div style={{
              width: 0, height: 0,
              borderLeft: "14px solid rgba(255,255,255,0.6)",
              borderTop: "9px solid transparent",
              borderBottom: "9px solid transparent",
              marginLeft: 3,
            }} />
          </div>
        </div>
      </div>
      <div className="mono" style={{
        marginTop: 40, textAlign: "center",
        fontSize: 13, color: C.dim, maxWidth: 320, lineHeight: 1.6,
      }}>
        The screen IS the timer.<br />
        Full bleed. Nothing to distract you.
      </div>
    </section>
  );
}

function Features() {
  const features = [
    { phase: "work",  title: "Classic Tabata",       body: "20s work / 10s rest / 8 rounds. Press play. Go." },
    { phase: "rest",  title: "Compose any protocol", body: "Stack reusable Bloks for EMOM, AMRAP, For Time, Boxing — or build your own." },
    { phase: "work",  title: "Name your rounds",     body: "Each round carries its own exercise name. Spoken aloud the moment that round begins." },
    { phase: "rest",  title: "Share workouts",       body: "Send a link or QR. Coaches: one scan and the whole class has it — or a full multi-workout program." },
    { phase: "work",  title: "Your music plays",     body: "Spotify, Apple Music, podcasts — never interrupted." },
    { phase: "rest",  title: "Survives anything",    body: "Locked screen. Phone call. Background. Timer keeps going." },
    { phase: "work",  title: "Haptic cues",          body: "Feel each phase change without looking at your phone." },
    { phase: "rest",  title: "Cloud backup",         body: "Your workouts sync across devices. Never lost." },
  ];

  return (
    <section style={{ background: C.black, padding: "80px 40px 120px" }}>
      <div style={{ maxWidth: 900, margin: "0 auto" }}>
        <div className="mono" style={{
          fontSize: 11, letterSpacing: "0.3em", color: C.orange, marginBottom: 48,
        }}>
          03 — FEATURES
        </div>
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
          gap: 2,
        }}>
          {features.map((f, i) => (
            <div key={i} style={{
              padding: "32px 28px",
              background: "rgba(255,255,255,0.03)",
              borderLeft: `3px solid ${f.phase === "work" ? C.workAcc : C.restAcc}`,
            }}>
              <div className="mono" style={{
                fontSize: 11, color: f.phase === "work" ? C.workAcc : C.restAcc,
                marginBottom: 12, letterSpacing: "0.2em",
              }}>
                {f.title.toUpperCase()}
              </div>
              <div className="mono" style={{ fontSize: 13, color: C.dim, lineHeight: 1.6 }}>
                {f.body}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Pricing() {
  return (
    <section id="pricing" style={{
      background: C.orange, padding: "120px 40px",
      display: "flex", flexDirection: "column", alignItems: "center",
      position: "relative", overflow: "hidden",
    }}>
      <div className="bebas" style={{
        position: "absolute", fontSize: "clamp(160px, 30vw, 300px)",
        color: "rgba(0,0,0,0.08)", top: "50%", left: "50%",
        transform: "translate(-50%, -50%)", whiteSpace: "nowrap",
        userSelect: "none", lineHeight: 1, zIndex: 0,
      }}>
        $4.99
      </div>
      <div style={{ position: "relative", zIndex: 1, textAlign: "center", maxWidth: 560 }}>
        <div className="mono" style={{
          fontSize: 11, letterSpacing: "0.3em", color: "rgba(0,0,0,0.45)", marginBottom: 24,
        }}>
          04 — PRICING
        </div>
        <div className="bebas" style={{
          fontSize: "clamp(64px, 12vw, 120px)", color: C.black,
          lineHeight: 0.9, marginBottom: 24,
        }}>
          $4.99<br />ONCE.<br />FOREVER.
        </div>
        <div className="mono" style={{
          fontSize: 14, color: "rgba(0,0,0,0.55)", lineHeight: 1.7, marginBottom: 48,
        }}>
          One payment. No subscription. No ads.<br />
          Download free, unlock everything for $4.99.
        </div>
        <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
          {["Classic Tabata preset — free", "5 saved workouts — free", "Unlimited workouts — Pro", "Multi-block builder — Pro", "Cloud sync — Pro", "Zero ads — always free"].map((item, i) => (
            <div key={i} className="mono" style={{
              fontSize: 12,
              color: item.includes("Pro") ? C.black : "rgba(0,0,0,0.45)",
              background: item.includes("Pro") ? "rgba(0,0,0,0.12)" : "transparent",
              padding: item.includes("Pro") ? "4px 12px" : "4px 0",
              borderRadius: 4,
            }}>
              {item.includes("free") ? "◦" : "✓"} {item}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Download() {
  return (
    <section id="download" style={{
      background: C.black, padding: "120px 40px",
      display: "flex", flexDirection: "column", alignItems: "center",
    }}>
      <div className="mono" style={{
        fontSize: 11, letterSpacing: "0.3em", color: C.orange, marginBottom: 32,
      }}>
        05 — GET IT
      </div>
      <h2 className="bebas" style={{
        fontSize: "clamp(56px, 10vw, 110px)",
        textAlign: "center", lineHeight: 0.9, marginBottom: 20, color: C.white,
      }}>
        THE TIMER THAT<br />
        <span style={{ color: C.orange }}>NEVER LETS<br />YOU DOWN.</span>
      </h2>
      <div className="mono" style={{ fontSize: 13, color: C.dim, marginBottom: 56 }}>
        Free to download. $4.99 to own forever.
      </div>
      <div style={{ display: "flex", gap: 16, flexWrap: "wrap", justifyContent: "center" }}>
        {[
          { label: "APP STORE",    sub: "iOS · iPhone + iPad", href: "https://apps.apple.com/app/blok/REPLACE_WITH_REAL_ID" },
          { label: "GOOGLE PLAY", sub: "Android",              href: "https://play.google.com/store/apps/details?id=com.blok.timer" },
        ].map((btn, i) => (
          <a key={i} href={btn.href} target="_blank" rel="noopener noreferrer" style={{
            background: i === 0 ? C.white : "transparent",
            color: i === 0 ? C.black : C.white,
            border: i === 0 ? "none" : `1px solid rgba(255,255,255,0.2)`,
            padding: "18px 36px",
            borderRadius: 8, cursor: "pointer",
            display: "flex", flexDirection: "column", alignItems: "center", gap: 2,
            textDecoration: "none",
            minWidth: 200,
            transition: "transform 0.15s",
          }}
            onMouseEnter={e => e.currentTarget.style.transform = "translateY(-2px)"}
            onMouseLeave={e => e.currentTarget.style.transform = "translateY(0)"}
          >
            <span className="bebas" style={{ fontSize: 20, letterSpacing: 2 }}>{btn.label}</span>
            <span className="mono" style={{ fontSize: 10, opacity: 0.5 }}>{btn.sub}</span>
          </a>
        ))}
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer style={{
      background: "#050505",
      borderTop: "1px solid rgba(255,255,255,0.05)",
      padding: "40px",
      display: "flex", justifyContent: "space-between", alignItems: "center",
      flexWrap: "wrap", gap: 16,
    }}>
      <div className="bebas" style={{ fontSize: 22, color: C.orange, letterSpacing: 2 }}>BLOK</div>
      <div className="mono" style={{ fontSize: 11, color: C.dimmer, letterSpacing: "0.15em" }}>
        © 2026 BLOK. INTERVAL TIMER.
      </div>
      <div className="mono" style={{ display: "flex", gap: 24, fontSize: 11 }}>
        <a href="/privacy" style={{ color: C.dimmer, textDecoration: "none" }}>PRIVACY</a>
        <a href="/terms"   style={{ color: C.dimmer, textDecoration: "none" }}>TERMS</a>
        <a href="/support" style={{ color: C.dimmer, textDecoration: "none" }}>SUPPORT</a>
      </div>
    </footer>
  );
}

export default function App() {
  useEffect(() => {
    document.title = "BLOK — Interval Timer";
  }, []);
  return (
    <>
      <style>{FONTS}</style>
      <Nav />
      <Hero />
      <Ticker />
      <WhySection />
      <PhoneMockup />
      <Features />
      <Pricing />
      <Download />
      <Footer />
    </>
  );
}
