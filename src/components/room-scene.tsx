import { formatClock, getTimePeriod } from '../domain/time';
import type { ActivityLogEntry, TimePeriod } from '../domain/types';

type RoomSceneProps = {
  characterName: string;
  minutes: number;
  activityLog: ActivityLogEntry[];
};

const PERIOD_AMBIENCE: Record<
  TimePeriod,
  { skyBg: string; windowColor: string; caption: string }
> = {
  Morning: {
    skyBg: '#efe9dc',
    windowColor: '#cbe3f0',
    caption: 'Morning sunlight streams onto your desk.',
  },
  Afternoon: {
    skyBg: '#ede5d5',
    windowColor: '#b7dcf2',
    caption: 'A bright afternoon in your cozy apartment.',
  },
  Evening: {
    skyBg: '#e6ddd2',
    windowColor: '#f2c69b',
    caption: 'Warm sunset light fills the room.',
  },
  Night: {
    skyBg: '#dcd7d0',
    windowColor: '#3a465c',
    caption: 'Quiet night outside. Desk lamp glowing softly.',
  },
};

export function RoomScene({ characterName, minutes, activityLog }: RoomSceneProps) {
  const period = getTimePeriod(minutes);
  const ambience = PERIOD_AMBIENCE[period];

  return (
    <section
      style={{
        background: 'var(--bg-subtle)',
        border: '1px solid var(--border-color)',
        borderRadius: 'var(--radius-md)',
        padding: '1.25rem',
        display: 'grid',
        gap: '1rem',
      }}
    >
      <div>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '0.5rem',
          }}
        >
          <h2 style={{ fontSize: '1.08rem' }}>{characterName}&apos;s Apartment</h2>
          <span
            style={{
              fontSize: '0.76rem',
              fontWeight: 700,
              padding: '0.18rem 0.5rem',
              borderRadius: '999px',
              background: 'var(--bg-surface)',
              border: '1px solid var(--border-color)',
              color: 'var(--text-secondary)',
            }}
          >
            {period}
          </span>
        </div>

        {/* Simple Cozy Room Illustration */}
        <div
          style={{
            background: ambience.skyBg,
            border: '1px solid var(--border-color)',
            borderRadius: 'var(--radius-sm)',
            padding: '0.85rem',
            transition: 'background 0.3s ease',
          }}
        >
          <svg
            viewBox="0 0 320 130"
            role="img"
            aria-label="Cozy studio apartment illustration"
            style={{ width: '100%', height: 'auto', display: 'block' }}
          >
            {/* Floor */}
            <rect x="0" y="96" width="320" height="34" fill="#d3c5b4" />
            {/* Window */}
            <rect
              x="125"
              y="16"
              width="70"
              height="48"
              rx="4"
              fill={ambience.windowColor}
              stroke="#7a6d62"
              strokeWidth="3"
            />
            <line x1="160" y1="16" x2="160" y2="64" stroke="#7a6d62" strokeWidth="2" />
            <line x1="125" y1="40" x2="195" y2="40" stroke="#7a6d62" strokeWidth="2" />
            {/* Bed */}
            <rect x="18" y="72" width="84" height="28" rx="4" fill="#8fa893" />
            <rect x="22" y="64" width="24" height="10" rx="3" fill="#fffdf9" />
            {/* Desk & Monitor */}
            <rect x="215" y="74" width="86" height="6" rx="2" fill="#8b6b4f" />
            <rect x="223" y="80" width="6" height="20" fill="#6f533c" />
            <rect x="287" y="80" width="6" height="20" fill="#6f533c" />
            <rect x="242" y="52" width="32" height="20" rx="2" fill="#3a3f47" />
            <rect x="255" y="72" width="6" height="4" fill="#5c636e" />
            {/* Plant */}
            <rect x="110" y="84" width="12" height="14" rx="2" fill="#b86b4b" />
            <circle cx="116" cy="79" r="8" fill="#598a64" />
          </svg>
          <p
            style={{
              marginTop: '0.5rem',
              fontSize: '0.82rem',
              color: 'var(--text-secondary)',
              textAlign: 'center',
            }}
          >
            {ambience.caption}
          </p>
        </div>
      </div>

      {/* Activity Log */}
      <div
        style={{
          padding: '0.85rem',
          background: 'var(--bg-surface)',
          borderRadius: 'var(--radius-sm)',
          border: '1px solid var(--border-color)',
        }}
      >
        <h3 style={{ fontSize: '0.9rem', marginBottom: '0.55rem' }}>Activity Log</h3>
        {activityLog.length === 0 ? (
          <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
            No activities logged yet.
          </p>
        ) : (
          <ul
            style={{
              listStyle: 'none',
              display: 'grid',
              gap: '0.5rem',
              maxHeight: '260px',
              overflowY: 'auto',
              paddingRight: '0.2rem',
              fontSize: '0.82rem',
            }}
          >
            {activityLog.slice(0, 12).map((entry) => (
              <li
                key={entry.id}
                style={{
                  paddingBottom: '0.45rem',
                  borderBottom: '1px solid var(--bg-subtle)',
                  color: 'var(--text-secondary)',
                }}
              >
                <div style={{ color: 'var(--text-primary)', fontWeight: 600 }}>
                  Day {entry.day} • {formatClock(entry.minutes)} — {entry.title}
                </div>
                <div>{entry.summary}</div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}