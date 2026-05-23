import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { decodeShare, describeBlok } from '../lib/decodeShare';

const PALETTE = {
  bg: '#080808',
  card: '#141414',
  ink: '#FFFFFF',
  inkSoft: 'rgba(255,255,255,0.5)',
  inkFaint: 'rgba(255,255,255,0.3)',
  brand: '#FF4D00',
};

const IOS_STORE_URL = 'https://apps.apple.com/app/blok/REPLACE_WITH_REAL_ID';
const ANDROID_STORE_URL = 'https://play.google.com/store/apps/details?id=com.blok.timer';

export default function Import() {
  const [params] = useSearchParams();
  const d = params.get('d');
  const deepLink = d ? `blok://import?d=${d}` : '';
  const payload = d ? decodeShare(deepLink) : null;

  const [opened, setOpened] = useState(false);

  const handleOpen = () => {
    setOpened(true);
    window.location.href = deepLink;
  };

  if (!payload) {
    return (
      <main style={S.page}>
        <h1 style={S.h1}>BLOK</h1>
        <p style={S.error}>This link couldn&rsquo;t be read. Ask the sender to share it again.</p>
      </main>
    );
  }

  return (
    <main style={S.page}>
      <h1 style={S.h1}>BLOK</h1>
      <p style={S.tagline}>
        {payload.workouts.length === 1
          ? 'A workout was shared with you.'
          : `A ${payload.workouts.length}-workout program was shared with you.`}
      </p>
      {payload.sharedBy ? <p style={S.sharedBy}>From {payload.sharedBy}</p> : null}

      <section style={S.card}>
        {payload.workouts.map((w, i) => (
          <article key={i} style={i === 0 ? S.workout : { ...S.workout, ...S.workoutDivider }}>
            <h2 style={S.workoutName}>{w.name}</h2>
            <ul style={S.list}>
              {w.blokIndexes.map((bi, j) => {
                const b = payload.bloks[bi];
                if (!b) return null;
                return (
                  <li key={j} style={S.listItem}>
                    <span style={S.blokName}>{b.name}</span>
                    <span style={S.blokDesc}>{describeBlok(b)}</span>
                  </li>
                );
              })}
            </ul>
          </article>
        ))}
      </section>

      <button style={S.openBtn} onClick={handleOpen}>
        OPEN IN BLOK
      </button>

      <p style={S.installHelp}>
        Don&rsquo;t have BLOK yet?{' '}
        <a style={S.link} href={IOS_STORE_URL}>App Store</a>
        {' · '}
        <a style={S.link} href={ANDROID_STORE_URL}>Google Play</a>
      </p>

      {opened ? (
        <p style={S.note}>
          If BLOK didn&rsquo;t open, install it from the links above, then tap &ldquo;Open in BLOK&rdquo; again.
        </p>
      ) : null}
    </main>
  );
}

const S = {
  page: {
    fontFamily: 'system-ui, -apple-system, "Segoe UI", sans-serif',
    background: PALETTE.bg,
    color: PALETTE.ink,
    minHeight: '100vh',
    padding: '40px 24px',
    maxWidth: 480,
    margin: '0 auto',
  },
  h1: {
    fontSize: 28,
    letterSpacing: 1,
    color: PALETTE.brand,
    margin: '0 0 8px',
  },
  tagline: { fontSize: 16, color: PALETTE.inkSoft, margin: '0 0 4px' },
  sharedBy: { fontSize: 13, color: PALETTE.inkFaint, margin: '0 0 28px' },
  card: {
    background: PALETTE.card,
    borderRadius: 12,
    padding: 20,
    marginBottom: 28,
  },
  workout: { padding: '12px 0' },
  workoutDivider: { borderTop: '1px solid rgba(255,255,255,0.08)' },
  workoutName: { fontSize: 18, color: PALETTE.ink, margin: '0 0 10px' },
  list: { listStyle: 'none', margin: 0, padding: 0 },
  listItem: {
    display: 'flex',
    justifyContent: 'space-between',
    padding: '6px 0',
    fontSize: 13,
    gap: 12,
  },
  blokName: { color: PALETTE.ink },
  blokDesc: { color: PALETTE.inkFaint, fontVariantNumeric: 'tabular-nums' },
  openBtn: {
    display: 'block',
    width: '100%',
    background: PALETTE.brand,
    color: PALETTE.ink,
    border: 0,
    borderRadius: 10,
    padding: '16px',
    fontSize: 14,
    letterSpacing: 2,
    cursor: 'pointer',
    marginBottom: 16,
  },
  installHelp: {
    fontSize: 13,
    color: PALETTE.inkSoft,
    textAlign: 'center',
    margin: '0 0 8px',
  },
  link: { color: PALETTE.brand, textDecoration: 'none' },
  note: {
    fontSize: 12,
    color: PALETTE.inkFaint,
    textAlign: 'center',
    marginTop: 16,
  },
  error: { fontSize: 14, color: PALETTE.inkSoft },
};
