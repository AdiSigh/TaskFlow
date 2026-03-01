import React, { useState, useEffect } from 'react';

const empty = { title: '', description: '', priority: 'medium', status: 'todo', dueDate: '', tags: '' };

export default function TaskModal({ onClose, onSave, task }) {
  const [form, setForm] = useState(empty);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (task) {
      setForm({
        title: task.title || '',
        description: task.description || '',
        priority: task.priority || 'medium',
        status: task.status || 'todo',
        dueDate: task.dueDate ? task.dueDate.split('T')[0] : '',
        tags: task.tags?.join(', ') || '',
      });
    }
  }, [task]);

  const handle = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    if (!form.title.trim()) return;
    setLoading(true);
    const payload = {
      ...form,
      tags: form.tags ? form.tags.split(',').map(t => t.trim()).filter(Boolean) : [],
      dueDate: form.dueDate || undefined,
    };
    await onSave(payload);
    setLoading(false);
  };

  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <div className="modal-title">{task ? '✏️ Edit Task' : '✨ New Task'}</div>
        <form onSubmit={submit}>
          <div className="form-group">
            <label className="form-label">Title *</label>
            <input name="title" className="input" placeholder="What needs to be done?" value={form.title} onChange={handle} required autoFocus />
          </div>
          <div className="form-group">
            <label className="form-label">Description</label>
            <textarea name="description" className="input" placeholder="Add more details..." value={form.description} onChange={handle} rows={3} style={{ resize: 'vertical' }} />
          </div>
          <div className="row-2">
            <div className="form-group">
              <label className="form-label">Priority</label>
              <select name="priority" className="input" value={form.priority} onChange={handle}>
                <option value="low">🟢 Low</option>
                <option value="medium">🟡 Medium</option>
                <option value="high">🔴 High</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Status</label>
              <select name="status" className="input" value={form.status} onChange={handle}>
                <option value="todo">📋 Todo</option>
                <option value="in-progress">⚡ In Progress</option>
                <option value="done">✅ Done</option>
              </select>
            </div>
          </div>
          <div className="row-2">
            <div className="form-group">
              <label className="form-label">Due Date</label>
              <input name="dueDate" type="date" className="input" value={form.dueDate} onChange={handle} />
            </div>
            <div className="form-group">
              <label className="form-label">Tags</label>
              <input name="tags" className="input" placeholder="work, urgent, ..." value={form.tags} onChange={handle} />
            </div>
          </div>
          <div className="modal-actions">
            <button type="button" className="btn btn-ghost" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? 'Saving...' : task ? 'Update Task' : 'Create Task'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
