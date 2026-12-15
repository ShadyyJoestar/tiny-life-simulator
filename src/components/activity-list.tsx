import { validateActivity } from '../domain/activities';
import { formatDuration } from '../domain/time';
import type {
  ActivityDefinition,
  GameState,
  SimulationFeedback,
} from '../domain/types';

type ActivityListProps = {
  state: GameState;
  activities: ActivityDefinition[];
  feedback: SimulationFeedback | null;
  errorMessage: string | null;
  onSelectActivity: (activity: ActivityDefinition) => void;
};

function formatEffectPreview(activity: ActivityDefinition): string[] {
  const tags: string[] = [];

  if (activity.moneyGain && activity.moneyGain > 0) {
    tags.push(`+$${activity.moneyGain}`);
  }
  if (activity.moneyCost > 0) {
    tags.push(`-$${activity.moneyCost}`);
  }

  const { energy, hunger, happiness, social } = activity.needEffects;
  if (typeof energy === 'number' && energy !== 0) {
    tags.push(`${energy > 0 ? '+' : ''}${energy} Energy`);
  }
  if (typeof hunger === 'number' && hunger !== 0) {
    tags.push(`${hunger > 0 ? '+' : ''}${hunger} Hunger`);
  }
  if (typeof happiness === 'number' && happiness !== 0) {
    tags.push(`${happiness > 0 ? '+' : ''}${happiness} Happiness`);
  }
  if (typeof social === 'number' && social !== 0) {
    tags.push(`${social > 0 ? '+' : ''}${social} Social`);
  }

  if (activity.skillEffects) {
    for (const [skill, val] of Object.entries(activity.skillEffects)) {
      if (typeof val === 'number' && val > 0) {
        const label = skill.charAt(0).toUpperCase() + skill.slice(1);
        tags.push(`+${val} ${label}`);
      }
    }
  }

  return tags;
}

export function ActivityList({
  state,
  activities,
  feedback,
  errorMessage,
  onSelectActivity,
}: ActivityListProps) {
  return (
    <section
      style={{
        background: 'var(--bg-surface)',
        border: '1px solid var(--border-color)',
        borderRadius: 'var(--radius-md)',
        padding: '1.25rem',
      }}
    >
      <h2 style={{ fontSize: '1.08rem', marginBottom: '0.25rem' }}>Activities</h2>
      <p style={{ color: 'var(--text-secondary)', fontSize: '0.84rem', marginBottom: '0.9rem' }}>
        Choose how to spend your day. Every action costs time or energy.
      </p>

      {feedback && (
        <div
          role="status"
          style={{
            marginBottom: '0.9rem',
            padding: '0.75rem',
            borderRadius: 'var(--radius-sm)',
            background: '#edf5ef',
            border: '1px solid #b9d4c0',
            fontSize: '0.84rem',
          }}
        >
          <div style={{ fontWeight: 700, color: '#2b5438', marginBottom: '0.3rem' }}>
            {feedback.message}
          </div>
          {feedback.changes.length > 0 && (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
              {feedback.changes.map((item) => (
                <span
                  key={item}
                  style={{
                    padding: '0.15rem 0.45rem',
                    borderRadius: '6px',
                    background: '#ffffff',
                    border: '1px solid #cde0d2',
                    fontSize: '0.76rem',
                    fontWeight: 600,
                  }}
                >
                  {item}
                </span>
              ))}
            </div>
          )}
        </div>
      )}

      {errorMessage && (
        <div
          role="alert"
          style={{
            marginBottom: '0.9rem',
            padding: '0.65rem 0.75rem',
            borderRadius: 'var(--radius-sm)',
            background: '#fdf0ed',
            border: '1px solid #e6b8af',
            color: '#8a2c1c',
            fontSize: '0.84rem',
            fontWeight: 600,
          }}
        >
          {errorMessage}
        </div>
      )}

      <div style={{ display: 'grid', gap: '0.6rem' }}>
        {activities.map((activity) => {
          const validation = validateActivity(state, activity);
          const isAvailable = validation.valid;
          const effectTags = formatEffectPreview(activity);

          return (
            <button
              key={activity.id}
              type="button"
              disabled={!isAvailable}
              onClick={() => onSelectActivity(activity)}
              style={{
                textAlign: 'left',
                padding: '0.75rem 0.85rem',
                borderRadius: 'var(--radius-sm)',
                border: activity.isSleep
                  ? '1px solid #9ab5a2'
                  : '1px solid var(--border-color)',
                background: !isAvailable
                  ? 'var(--bg-subtle)'
                  : activity.isSleep
                    ? '#f1f7f3'
                    : 'var(--bg-page)',
                opacity: isAvailable ? 1 : 0.66,
                cursor: isAvailable ? 'pointer' : 'not-allowed',
                display: 'grid',
                gap: '0.28rem',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '0.5rem',
                }}
              >
                <span style={{ fontWeight: 700, fontSize: '0.94rem', color: 'var(--text-primary)' }}>
                  {activity.name}
                </span>
                <span
                  style={{
                    fontSize: '0.78rem',
                    fontWeight: 600,
                    color: 'var(--text-secondary)',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {activity.isSleep ? 'Ends Day' : formatDuration(activity.durationMinutes)}
                  {activity.moneyCost > 0 ? ` • $${activity.moneyCost}` : ''}
                </span>
              </div>

              <p style={{ fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                {activity.description}
              </p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', marginTop: '0.15rem' }}>
                {effectTags.map((tag) => (
                  <span
                    key={tag}
                    style={{
                      fontSize: '0.73rem',
                      padding: '0.1rem 0.4rem',
                      borderRadius: '5px',
                      background: 'var(--bg-surface)',
                      border: '1px solid var(--border-color)',
                      color: 'var(--text-primary)',
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {!validation.valid && (
                <div
                  style={{
                    marginTop: '0.25rem',
                    fontSize: '0.77rem',
                    fontWeight: 600,
                    color: '#9c3d2b',
                  }}
                >
                  Unavailable: {validation.reason}
                </div>
              )}
            </button>
          );
        })}
      </div>
    </section>
  );
}