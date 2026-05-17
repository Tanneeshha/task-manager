import PriorityBadge from './PriorityBadge';

const priorityAccent = {
  High: '#ef4444',
  Medium: '#f59e0b',
  Low: '#10b981',
};

export default function TodoItem({ todo, onToggle, onDelete }) {
  const accent = priorityAccent[todo.Priority] || '#94a3b8';
  const isComplete = !!todo.status;

  return (
    <li
      style={{
        position: 'relative',
        padding: '16px 18px',
        borderRadius: '10px',
        marginBottom: '10px',
        background: isComplete ? '#fafafa' : '#ffffff',
        border: '1px solid #e8eaed',
        borderLeft: `4px solid ${isComplete ? '#d1d5db' : accent}`,
        transition: 'box-shadow 0.18s ease, transform 0.18s ease, opacity 0.18s ease',
        opacity: isComplete ? 0.65 : 1,
        boxShadow: '0 1px 3px rgba(0,0,0,0.04)',
        cursor: 'default',
      }}
      onMouseEnter={e => {
        e.currentTarget.style.boxShadow = '0 4px 16px rgba(0,0,0,0.09)';
        e.currentTarget.style.transform = 'translateY(-1px)';
      }}
      onMouseLeave={e => {
        e.currentTarget.style.boxShadow = '0 1px 3px rgba(0,0,0,0.04)';
        e.currentTarget.style.transform = 'translateY(0)';
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '12px' }}>
        {/* Left: checkbox + content */}
        <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start', flex: 1, minWidth: 0 }}>
          {/* Custom checkbox */}
          <div
            onClick={() => onToggle(todo.id, todo.status)}
            style={{
              marginTop: '3px',
              width: '18px',
              height: '18px',
              borderRadius: '5px',
              border: isComplete ? `2px solid ${accent}` : '2px solid #d1d5db',
              background: isComplete ? accent : 'transparent',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              flexShrink: 0,
              transition: 'all 0.15s ease',
            }}
          >
            {isComplete && (
              <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                <path d="M1 4L3.5 6.5L9 1" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            )}
          </div>

          {/* Text content */}
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '15px', flexWrap: 'wrap', marginBottom: '5px' }}>
              <span
                style={{
                  fontWeight: '600',
                  fontSize: '20px',
                  color: isComplete ? '#9ca3af' : '#111827',
                  textDecoration: isComplete ? 'line-through' : 'none',
                  lineHeight: 1.3,
                  wordBreak: 'break-word',
                  fontFamily: 'inherit',
                }}
              >
                {todo.Title}
              </span>
              <PriorityBadge priority={todo.Priority} />
            </div>
            {todo.Description && (
              <p
                style={{
                  margin: 0,
                  fontSize: '18px',
                  color: '#6b7280',
                  lineHeight: '1.5',
                  whiteSpace: 'pre-wrap',
                  wordBreak: 'break-word',
                }}
              >
                {todo.Description}
              </p>
            )}
          </div>
        </div>

        {/* Delete button */}
        <button
          onClick={() => onDelete(todo.id)}
          title="Delete task"
          style={{
            background: 'transparent',
            border: '1px solid transparent',
            color: '#d1d5db',
            cursor: 'pointer',
            borderRadius: '6px',
            width: '28px',
            height: '28px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
            transition: 'all 0.15s ease',
            padding: 0,
          }}
          onMouseEnter={e => {
            e.currentTarget.style.background = '#fef2f2';
            e.currentTarget.style.border = '1px solid #fecaca';
            e.currentTarget.style.color = '#ef4444';
          }}
          onMouseLeave={e => {
            e.currentTarget.style.background = 'transparent';
            e.currentTarget.style.border = '1px solid transparent';
            e.currentTarget.style.color = '#d1d5db';
          }}
        >
          <svg width="60" height="60" viewBox="0 0 15 15" fill="none">
            <path d="M2 3.5h10M5.5 3.5V2.5a1 1 0 011-1h1a1 1 0 011 1v1M5.5 6v4.5M8.5 6v4.5M3 3.5l.7 7a1 1 0 001 .9h4.6a1 1 0 001-.9l.7-7" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
      </div>
    </li>
  );
}