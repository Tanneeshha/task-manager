import TodoItem from './TodoItem';

export default function TodoList({ todos, onToggle, onDelete }) {
  const title = { fontSize: '30px', textAlign:'left', fontWeight: '700', letterSpacing: '0.08em', textTransform: 'uppercase', color: '#9f9f9f', margin: '30px 0' };
  if (todos.length === 0) {
    return (
      <div
        style={{
          padding: '48px 20px',
          color: '#9ca3af',
        }}
      >
        <div style={{ fontSize: '36px', marginBottom: '12px' }}>✓</div>
        <p style={{ margin: 0, fontWeight: '500', fontSize: '15px', color: '#6b7280' }}>
          All clear — no tasks yet
        </p>
        <p style={{ margin: '6px 0 0', fontSize: '13px', color: '#9ca3af' }}>
          Add your first task above to get started
        </p>
      </div>
    );
  }

  const pending = todos.filter(t => !t.status);
  const completed = todos.filter(t => !!t.status);

  return (
    <div>
      {/* Pending tasks */}
      {pending.length > 0 && (
        <div>
          <p style={title}>
            Tasks · {pending.length}
          </p>
          <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 24px 0' }}>
            {pending.map(todo => (
              <TodoItem key={todo.id} todo={todo} onToggle={onToggle} onDelete={onDelete} />
            ))}
          </ul>
        </div>
      )}

      {/* Completed tasks */}
      {completed.length > 0 && (
        <div>
          <p style={title}>
            Completed · {completed.length}
          </p>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
            {completed.map(todo => (
              <TodoItem key={todo.id} todo={todo} onToggle={onToggle} onDelete={onDelete} />
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}