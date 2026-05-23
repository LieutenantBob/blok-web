// Pure-JS port of blok-timer's decodeWorkoutFromUrl, simplified to
// "display only" — no id regeneration, no store writes. Returns a v3-shaped
// payload or null. Keep in sync with blok-timer/src/utils/share.ts manually
// (acceptable duplication for a two-app project without monorepo tooling).
const SCHEME = 'blok';

const v2ToV3 = (p) => ({
  v: 'v3',
  sharedBy: undefined,
  workouts: [
    {
      name: p.workout.name,
      notes: p.workout.notes,
      blokIndexes: p.bloks.map((_, i) => i),
    },
  ],
  bloks: p.bloks,
});

export const decodeShare = (url) => {
  try {
    if (!url || !url.startsWith(`${SCHEME}://`)) return null;
    const m = url.match(/[?&]d=([^&]+)/);
    if (!m) return null;
    const raw = JSON.parse(decodeURIComponent(m[1]));
    const payload =
      raw.v === 'v3' ? raw : raw.v === 'v2' ? v2ToV3(raw) : null;
    if (!payload) return null;
    if (!Array.isArray(payload.workouts) || payload.workouts.length === 0) return null;
    if (!Array.isArray(payload.bloks) || payload.bloks.length === 0) return null;
    return payload;
  } catch {
    return null;
  }
};

/** Summarize one Blok's pattern in a single human line. */
export const describeBlok = (b) => {
  if (b.mode === 'emom') {
    const win = b.windowSeconds || 60;
    const winLabel = Number.isInteger(win / 60) ? `${win / 60}m` : `${win}s`;
    return `EMOM ${winLabel} × ${b.rounds}`;
  }
  const intervalSecs = b.intervals.reduce((s, iv) => s + iv.duration, 0);
  const totalSecs =
    intervalSecs * b.rounds +
    (b.restBetweenRounds || 0) * Math.max(0, b.rounds - 1);
  const m = Math.floor(totalSecs / 60);
  const s = totalSecs % 60;
  const roundsLabel = `${b.rounds} round${b.rounds === 1 ? '' : 's'}`;
  const ivLabel = `${b.intervals.length} interval${b.intervals.length === 1 ? '' : 's'}`;
  return `${ivLabel} × ${roundsLabel} · ${m}:${String(s).padStart(2, '0')}`;
};
