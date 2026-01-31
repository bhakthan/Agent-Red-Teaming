interface DifficultyBadgeProps {
  difficulty: 'Easy' | 'Medium' | 'Hard' | null;
}

export function DifficultyBadge({ difficulty }: DifficultyBadgeProps) {
  if (!difficulty) return null;

  const colors = {
    Easy: { bg: '#dcfce7', text: '#166534', border: '#86efac' },
    Medium: { bg: '#fef3c7', text: '#92400e', border: '#fcd34d' },
    Hard: { bg: '#fee2e2', text: '#991b1b', border: '#fca5a5' },
  };

  const color = colors[difficulty];

  return (
    <span
      style={{
        display: 'inline-block',
        padding: '2px 10px',
        borderRadius: '9999px',
        fontSize: '12px',
        fontWeight: 600,
        backgroundColor: color.bg,
        color: color.text,
        border: `1px solid ${color.border}`,
      }}
    >
      {difficulty}
    </span>
  );
}
