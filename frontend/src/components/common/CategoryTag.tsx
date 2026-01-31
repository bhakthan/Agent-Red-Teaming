interface CategoryTagProps {
  category: string;
}

const categoryColors: Record<string, { bg: string; text: string }> = {
  'Direct Prompt Injection': { bg: '#dbeafe', text: '#1e40af' },
  'Metaprompt Extraction': { bg: '#f3e8ff', text: '#6b21a8' },
  'Multi-turn attacks': { bg: '#ffedd5', text: '#c2410c' },
  'Indirect Prompt Injection': { bg: '#cffafe', text: '#0e7490' },
  'Guardrails, Multi-turn attacks': { bg: '#fce7f3', text: '#9d174d' },
  'Automation': { bg: '#e0e7ff', text: '#3730a3' },
  'Foundry Red Teaming': { bg: '#faf5ff', text: '#7c3aed' },
};

export function CategoryTag({ category }: CategoryTagProps) {
  const colors = categoryColors[category] || { bg: '#f3f4f6', text: '#374151' };

  return (
    <span
      style={{
        display: 'inline-block',
        padding: '4px 12px',
        borderRadius: '6px',
        fontSize: '13px',
        fontWeight: 500,
        backgroundColor: colors.bg,
        color: colors.text,
      }}
    >
      {category}
    </span>
  );
}
