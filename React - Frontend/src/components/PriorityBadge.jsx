const priorityConfig = {
  High: { color: '#ef4444', bg: '#fef2f2', label: 'High' },
  Medium: { color: '#fa9e00', bg: '#fffbeb', label: 'Medium' },
  Low: { color: '#10b981', bg: '#f0fdf4', label: 'Low' },
};

export default function PriorityBadge({ priority }) {
  const config = priorityConfig[priority] || priorityConfig.Medium;
  return (
    <span
      style={{
        fontSize: '11px',
        fontWeight: '600',
        letterSpacing: '0.04em',
        textTransform: 'uppercase',
        padding: '3px 8px',
        borderRadius: '4px',
        color: config.color,
        background: config.bg,
        border: `1px solid ${config.color}30`,
        fontFamily: 'inherit',
        whiteSpace: 'nowrap',
      }}
    >
      {config.label}
    </span>
  );
}