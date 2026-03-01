import React, { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';
import TaskCard from '../components/TaskCard';
import TaskModal from '../components/TaskModal';

function Toast({ msg, type, onHide }) {
  useEffect(() => { const t = setTimeout(onHide, 3000); return () => clearTimeout(t); }, [onHide]);
  return <div className={`toast ${type}`}>{msg}</div>;
}

export default function Dashboard() {
  const { user, logout } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [stats, setStats] = useState({ total: 0, todo: 0, inProgress: 0, done: 0 });
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editTask, setEditTask] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const [filters, setFilters] = useState({ search: '', status: '', priority: '' });

  const showToast = (msg, type = 'success') => setToast({ msg, type });

  const loadTasks = useCallback(async () => {
    try {
      const params = {};
      if (filters.search) params.search = filters.search;
      if (filters.status) params.status = filters.status;
      if (filters.priority) params.priority = filters.priority;
      const { data } = await api.get('/tasks', { params });
      setTasks(data);
    } catch (err) {
      showToast('Failed to load tasks', 'error');
    }
  }, [filters]);

  const loadStats = useCallback(async () => {
    try {
      const { data } = await api.get('/tasks/stats');
      setStats(data);
    } catch {}
  }, []);

  useEffect(() => {
    const init = async () => {
      setLoading(true);
      await Promise.all([loadTasks(), loadStats()]);
      setLoading(false);
    };
    init();
  }, [loadTasks, loadStats]);

  const handleSave = async (payload) => {
    try {
      if (editTask) {
        await api.put(`/tasks/${editTask._id}`, payload);
        showToast('Task updated!');
      } else {
        await api.post('/tasks', payload);
        showToast('Task created!');
      }
      setShowModal(false);
      setEditTask(null);
      await Promise.all([loadTasks(), loadStats()]);
    } catch (err) {
      showToast(err.response?.data?.message || 'Error saving task', 'error');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this task?')) return;
    try {
      await api.delete(`/tasks/${id}`);
      showToast('Task deleted');
      await Promise.all([loadTasks(), loadStats()]);
    } catch {
      showToast('Error deleting task', 'error');
    }
  };

  const handleToggle = async (task) => {
    const newStatus = task.status === 'done' ? 'todo' : 'done';
    try {
      await api.put(`/tasks/${task._id}`, { status: newStatus });
      await Promise.all([loadTasks(), loadStats()]);
    } catch {}
  };

  const openEdit = (task) => { setEditTask(task); setShowModal(true); };
  const openCreate = () => { setEditTask(null); setShowModal(true); };
  const closeModal = () => { setShowModal(false); setEditTask(null); };

  const filterChange = e => setFilters(f => ({ ...f, [e.target.name]: e.target.value }));

  const initials = user?.name?.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2);

  return (
    <div className="dashboard">
      {/* Mobile menu toggle */}
      <button className="menu-toggle" onClick={() => setSidebarOpen(o => !o)}>☰</button>

      {/* Sidebar */}
      <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="sidebar-logo">⚡ <span>TaskFlow</span></div>

        <div className="sidebar-section">Menu</div>
        <button className="sidebar-link active">
          <span className="icon">📋</span> All Tasks
        </button>
        <button className="sidebar-link" onClick={() => setFilters({ search: '', status: 'todo', priority: '' })}>
          <span className="icon">🔲</span> Todo
        </button>
        <button className="sidebar-link" onClick={() => setFilters({ search: '', status: 'in-progress', priority: '' })}>
          <span className="icon">⚡</span> In Progress
        </button>
        <button className="sidebar-link" onClick={() => setFilters({ search: '', status: 'done', priority: '' })}>
          <span className="icon">✅</span> Completed
        </button>

        <div className="sidebar-section">Priority</div>
        <button className="sidebar-link" onClick={() => setFilters({ search: '', status: '', priority: 'high' })}>
          <span className="icon">🔴</span> High Priority
        </button>
        <button className="sidebar-link" onClick={() => setFilters({ search: '', status: '', priority: 'medium' })}>
          <span className="icon">🟡</span> Medium
        </button>
        <button className="sidebar-link" onClick={() => setFilters({ search: '', status: '', priority: 'low' })}>
          <span className="icon">🟢</span> Low
        </button>

        <div className="sidebar-bottom">
          <div className="user-badge">
            <div className="user-avatar">{initials}</div>
            <div className="user-info">
              <div className="user-name">{user?.name}</div>
              <div className="user-email">{user?.email}</div>
            </div>
            <button className="logout-btn" onClick={logout} title="Logout">⏏</button>
          </div>
        </div>
      </aside>

      {/* Main */}
      <main className="main" onClick={() => sidebarOpen && setSidebarOpen(false)}>
        <div className="page-header">
          <h1 className="page-title">My Tasks</h1>
          <p className="page-subtitle">Welcome back, {user?.name?.split(' ')[0]}! You have {stats.todo} pending tasks.</p>
        </div>

        {/* Stats */}
        <div className="stats-grid">
          <div className="stat-card total">
            <div className="stat-icon">📊</div>
            <div className="stat-value">{stats.total}</div>
            <div className="stat-label">Total Tasks</div>
          </div>
          <div className="stat-card todo">
            <div className="stat-icon">📋</div>
            <div className="stat-value">{stats.todo}</div>
            <div className="stat-label">To Do</div>
          </div>
          <div className="stat-card inprog">
            <div className="stat-icon">⚡</div>
            <div className="stat-value">{stats.inProgress}</div>
            <div className="stat-label">In Progress</div>
          </div>
          <div className="stat-card done">
            <div className="stat-icon">✅</div>
            <div className="stat-value">{stats.done}</div>
            <div className="stat-label">Completed</div>
          </div>
        </div>

        {/* Filters + Add */}
        <div className="filters">
          <input name="search" className="input" placeholder="🔍 Search tasks..." value={filters.search} onChange={filterChange} />
          <select name="status" className="input filter-select" value={filters.status} onChange={filterChange}>
            <option value="">All Status</option>
            <option value="todo">Todo</option>
            <option value="in-progress">In Progress</option>
            <option value="done">Done</option>
          </select>
          <select name="priority" className="input filter-select" value={filters.priority} onChange={filterChange}>
            <option value="">All Priority</option>
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>
          {(filters.search || filters.status || filters.priority) && (
            <button className="btn btn-ghost btn-sm" onClick={() => setFilters({ search: '', status: '', priority: '' })}>✕ Clear</button>
          )}
          <button className="btn btn-primary" style={{ marginLeft: 'auto' }} onClick={openCreate}>+ New Task</button>
        </div>

        {/* Task list */}
        <div className="tasks-header">
          <span className="tasks-count">{tasks.length} task{tasks.length !== 1 ? 's' : ''}</span>
        </div>

        {loading ? (
          <div className="loading-wrapper"><div className="spinner" /></div>
        ) : tasks.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📭</div>
            <div className="empty-title">No tasks found</div>
            <p className="empty-text">
              {filters.search || filters.status || filters.priority
                ? 'Try adjusting your filters'
                : 'Create your first task to get started!'}
            </p>
          </div>
        ) : (
          <div className="task-grid">
            {tasks.map(task => (
              <TaskCard key={task._id} task={task} onEdit={openEdit} onDelete={handleDelete} onToggle={handleToggle} />
            ))}
          </div>
        )}
      </main>

      {showModal && (
        <TaskModal onClose={closeModal} onSave={handleSave} task={editTask} />
      )}

      {toast && <Toast msg={toast.msg} type={toast.type} onHide={() => setToast(null)} />}
    </div>
  );
}
