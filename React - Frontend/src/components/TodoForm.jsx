import { useState } from 'react';

const inputStyle = {
  width: '100%',
  marginBottom:'12px',
  padding: '12px',
  boxSizing: 'border-box',
  border: '1.5px solid #e5e7eb',
  borderRadius: '8px',
  fontSize: '15px',
  fontFamily: 'inherit',
  color: '#111827',
  background: '#fff',
  outline: 'none',
  transition: 'border-color 0.15s ease, box-shadow 0.15s ease',
};

const labelStyle = {
  display: 'block',
  marginLeft: '5px',
  fontWeight: '600',
  fontSize: '12px',
  letterSpacing: '0.04em',
  textTransform: 'uppercase',
  color: '#6b7280',
};

export default function TodoForm({ onAdd }) {
  const [formData, setFormData] = useState({ title: '', description: '', priority: 'Medium' });
  const [focused, setFocused] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.title.trim()) return;
    await onAdd(formData);
    setFormData({ title: '', description: '', priority: 'Medium' });
  };

  const focusStyle = (field) => focused === field
    ? { ...inputStyle, borderColor: '#6366f1', boxShadow: '0 0 0 3px rgba(99,102,241,0.1)' }
    : inputStyle;

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        marginBottom: '28px',
        padding: '30px',
        border: '1.5px solid #e5e7eb',
        borderRadius: '12px',
        background: '#fafafa',
        textAlign:'left',
      }}
    >
      <div>
        <label style={labelStyle}>Title</label>
        <input
          type="text"
          name="title"
          placeholder="What needs to be done?"
          value={formData.title}
          onChange={handleChange}
          onFocus={() => setFocused('title')}
          onBlur={() => setFocused('')}
          style={focusStyle('title')}
          required
        />
      </div>

      <div>
        <label style={labelStyle}>Description</label>
        <textarea
          name="description"
          placeholder="Add details about this task..."
          value={formData.description}
          onChange={handleChange}
          onFocus={() => setFocused('desc')}
          onBlur={() => setFocused('')}
          rows="2"
          style={{
            ...focusStyle('desc'),
            resize: 'vertical',
          }}
        />
      </div>

      <div style={{ display: 'flex', gap: '15px', alignItems: 'center', }}>
        <div style={{ flex: 1 }}>
          <label style={labelStyle}>Priority</label>
          <select
            name="priority"
            value={formData.priority}
            onChange={handleChange}
            style={{ ...inputStyle, cursor: 'pointer', appearance: 'none', backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%236b7280' d='M6 8L1 3h10z'/%3E%3C/svg%3E")`, backgroundRepeat: 'no-repeat', backgroundPosition: 'right 12px center' }}
          >
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
          </select>
        </div>

        <button
          type="submit"
          style={{
            padding: '12px 22px',
            background: '#111827',
            color: '#fff',
            marginTop:"10px",
            border: 'none',
            cursor: 'pointer',
            borderRadius: '8px',
            fontWeight: '600',
            fontSize: '15px',
            fontFamily: 'inherit',
            letterSpacing: '0.02em',
            transition: 'background 0.15s ease, transform 0.1s ease',
            whiteSpace: 'nowrap',
          }}
          onMouseEnter={e => e.currentTarget.style.background = '#1f2937'}
          onMouseLeave={e => e.currentTarget.style.background = '#111827'}
          onMouseDown={e => e.currentTarget.style.transform = 'scale(0.97)'}
          onMouseUp={e => e.currentTarget.style.transform = 'scale(1)'}
        >
          + Add Task
        </button>
      </div>
    </form>
  );
}