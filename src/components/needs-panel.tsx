import { getNeedStatus } from '../domain/needs';
import type { NeedKey, Needs, SkillKey, Skills } from '../domain/types';

type NeedsPanelProps = {
  needs: Needs;
  skills: Skills;
};

const NEED_CONFIG: { key: NeedKey; label: string; color: string }[] = [
  { key: 'energy', label: 'Energy', color: '#4a7c59' },
  { key: 'hunger', label: 'Hunger', color: '#c87d32' },
  { key: 'happiness', label: 'Happiness', color: '#3b7ea1' },
  { key: 'social', label: 'Social', color: '#8c5ba1' },
];

const SKILL_CONFIG: { key: SkillKey; label: string }[] = [
  { key: 'programming', label: 'Programming' },
  { key: 'creativity', label: 'Creativity' },
  { key: 'communication', label: 'Communication' },
  { key: 'fitness', label: 'Fitness' },
];

export function NeedsPanel({ needs, skills }: NeedsPanelProps) {
  return (
    <section
      style={{
        background: 'var(--bg-surface)',
        border: '1px solid var(--border-color)',
        borderRadius: 'var(--radius-md)',
        padding: '1.25rem',
      }}
    >
      <h2 style={{ fontSize: '1.08rem', marginBottom: '0.85rem' }}>Character Needs</h2>

      <div style={{ display: 'grid', gap: '0.8rem', marginBottom: '1.15rem' }}>
        {NEED_CONFIG.map(({ key, label, color }) => {
          const value = needs[key];
          const status = getNeedStatus(value);
          const barColor = value <= 20 ? '#c04838' : color;

          return (
            <div key={key}>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontSize: '0.86rem',
                  marginBottom: '0.25rem',
                }}
              >
                <span style={{ fontWeight: 600 }}>{label}</span>
                <span style={{ color: 'var(--text-secondary)' }}>
                  <strong style={{ color: 'var(--text-primary)' }}>{value}</strong>/100 ({status})
                </span>
              </div>
              <div
                style={{
                  height: '9px',
                  borderRadius: '999px',
                  background: 'var(--bg-subtle)',
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    width: `${value}%`,
                    height: '100%',
                    background: barColor,
                    borderRadius: '999px',
                    transition: 'width 0.25s ease',
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>

      <hr
        style={{
          border: 'none',
          borderTop: '1px solid var(--border-color)',
          margin: '0.9rem 0',
        }}
      />

      <h3 style={{ fontSize: '0.98rem', marginBottom: '0.6rem' }}>Skills</h3>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '0.5rem',
        }}
      >
        {SKILL_CONFIG.map(({ key, label }) => (
          <div
            key={key}
            style={{
              padding: '0.55rem 0.65rem',
              borderRadius: 'var(--radius-sm)',
              background: 'var(--bg-page)',
              border: '1px solid var(--border-color)',
              fontSize: '0.84rem',
            }}
          >
            <div style={{ color: 'var(--text-secondary)', fontSize: '0.76rem' }}>{label}</div>
            <div style={{ fontWeight: 700, fontSize: '0.98rem' }}>Lv. {skills[key]}</div>
          </div>
        ))}
      </div>
    </section>
  );
}