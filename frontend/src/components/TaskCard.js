import React from 'react';

export default function TaskCard({ task, onEdit, onDelete, onToggle }) {
  const isDone = task.status === 'done';
  const due = task.dueDate ? new Date(task.dueDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) : null;
  const isOverdue = task.dueDate && !isDone && new Date(task.dueDate) < new Date();

  return (
    <div className={`task-card priority-${task.priority} ${isDone ? 'done-card' : ''}`}>
      <div className={`task-check ${isDone ? 'checked' : ''}`} onClick={() => onToggle(task)} title={isDone ? 'Mark as todo' : 'Mark as done'} />
      <div className="task-body">
        <div className={`task-title ${isDone ? 'striked' : ''}`}>{task.title}</div>
        {task.description && <div className="task-desc">{task.description}</div>}
        <div className="task-meta">
          <span className={`badge badge-status-${task.status}`}>{task.status === 'in-progress' ? 'In Progress' : task.status.charAt(0).toUpperCase() + task.status.slice(1)}</span>
          <span className={`badge badge-priority-${task.priority}`}>{task.priority}</span>
          {due && <span className={`badge badge-due`} style={isOverdue ? { color: 'var(--high)' } : {}}>{isOverdue ? '⚠️ ' : '📅 '}{due}</span>}
          {task.tags?.map(tag => <span key={tag} className="badge badge-tag">#{tag}</span>)}
        </div>
      </div>
      <div className="task-actions">
        <button className="task-btn" onClick={() => onEdit(task)} title="Edit">✏️</button>
        <button className="task-btn delete" onClick={() => onDelete(task._id)} title="Delete">🗑️</button>
      </div>
    </div>
  );
}
