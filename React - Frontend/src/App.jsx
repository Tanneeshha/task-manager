import { useState, useEffect } from 'react';
import axios from 'axios';
import TodoForm from './components/TodoForm';
import TodoList from './components/TodoList';

const API_URL = 'http://localhost:5000/todos';

export default function App() {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchTodos = async () => {
    try {
      setLoading(true);
      const response = await axios.get(API_URL);
      setTodos(response.data);
    } catch (err) {
      console.error('Error fetching todos:', err);
      setError('Failed to load tasks. Is your server running?');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  const addTodo = async (formData) => {
    try {
      const response = await axios.post(API_URL, { formData });
      await fetchTodos();
    } catch (err) {
      console.error('Error adding todo:', err);
    }
  };

  const toggleComplete = async (id, currentStatus) => {
    try {
      const response = await axios.put(`${API_URL}/${id}`, {
        completed: !currentStatus,
      });
      setTodos(prev =>
        prev.map(todo =>
          todo.id === id ? { ...todo, completed: response.data.completed, status: response.data.status ?? !currentStatus } : todo
        )
      );
    } catch (err) {
      console.error('Error updating todo:', err);
    }
  };

  const deleteTodo = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      setTodos(prev => prev.filter(todo => todo.id !== id));
    } catch (err) {
      console.error('Error deleting todo:', err);
    }
  };

  const completedCount = todos.filter(t => !!t.status).length;
  const totalCount = todos.length;

  return (
    <div
      style={{
        minHeight: '100vh',
        background: '#eeeeee',
        padding: '50px 100px',
        fontFamily: "'DM Sans', 'Segoe UI', system-ui, sans-serif",
      }}
    >
      <div style={{ maxWidth: '70%', margin: '0 auto' }}>
        {/* Header */}
        <div style={{ marginBottom: '28px' }}>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '10px', marginBottom: '4px' }}>
            <h1 style={{ margin: 0, fontSize: '26px', fontWeight: '700', color: '#111827', letterSpacing: '-0.5px' }}>
              My Tasks
            </h1>
            {totalCount > 0 && (
              <span style={{ fontSize: '13px', color: '#9ca3af', fontWeight: '500' }}>
                {completedCount}/{totalCount} done
              </span>
            )}
          </div>
          {/* Progress bar */}
          {totalCount > 0 && (
            <div style={{ height: '4px', background: '#e5e7eb', borderRadius: '2px', overflow: 'hidden', marginTop: '10px' }}>
              <div
                style={{
                  height: '100%',
                  width: `${(completedCount / totalCount) * 100}%`,
                  background: completedCount === totalCount ? '#10b981' : '#6366f1',
                  borderRadius: '2px',
                  transition: 'width 0.4s ease',
                }}
              />
            </div>
          )}
        </div>

        {/* Form */}
        <TodoForm onAdd={addTodo} />

        {/* Error */}
        {error && (
          <div style={{ padding: '12px 16px', background: '#fef2f2', border: '1px solid #fecaca', borderRadius: '8px', color: '#dc2626', fontSize: '13px', marginBottom: '16px' }}>
            ⚠️ {error}
          </div>
        )}

        {/* List */}
        {loading ? (
          <div style={{ padding: '40px', color: '#9ca3af', fontSize: '14px' }}>
            Loading tasks…
          </div>
        ) : (
          <TodoList todos={todos} onToggle={toggleComplete} onDelete={deleteTodo} />
        )}
      </div>
    </div>
  );
}