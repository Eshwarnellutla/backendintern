import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import api from '../api/axios';
import { LogOut, Plus, Trash2, Edit2, CheckCircle, Clock } from 'lucide-react';

const Dashboard = () => {
    const { user, logout } = useContext(AuthContext);
    const [tasks, setTasks] = useState([]);
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [successMsg, setSuccessMsg] = useState('');
    const [editingId, setEditingId] = useState(null);

    const fetchTasks = async () => {
        try {
            const { data } = await api.get('/tasks');
            setTasks(data.data);
            setLoading(false);
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to fetch tasks');
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchTasks();
    }, []);

    const showSuccess = (msg) => {
        setSuccessMsg(msg);
        setTimeout(() => setSuccessMsg(''), 3000);
    };

    const handleCreateOrUpdate = async (e) => {
        e.preventDefault();
        if (!title || !description) return;

        try {
            if (editingId) {
                await api.put(`/tasks/${editingId}`, { title, description });
                showSuccess('Task updated successfully');
            } else {
                await api.post('/tasks', { title, description });
                showSuccess('Task created successfully');
            }
            setTitle('');
            setDescription('');
            setEditingId(null);
            fetchTasks();
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to save task');
        }
    };

    const handleDelete = async (id) => {
        try {
            await api.delete(`/tasks/${id}`);
            showSuccess('Task deleted successfully');
            fetchTasks();
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to delete task');
        }
    };

    const handleStatusToggle = async (task) => {
        const newStatus = task.status === 'completed' ? 'pending' : 'completed';
        try {
            await api.put(`/tasks/${task._id}`, { status: newStatus });
            fetchTasks();
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to update status');
        }
    };

    const startEdit = (task) => {
        setEditingId(task._id);
        setTitle(task.title);
        setDescription(task.description);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <div className="dashboard-container">
            <nav className="navbar glass-panel">
                <div className="nav-brand">
                    <h2>TaskMaster</h2>
                    <span className="badge">{user?.role}</span>
                </div>
                <div className="nav-user">
                    <span>Hello, {user?.name}</span>
                    <button onClick={logout} className="btn-icon" title="Logout">
                        <LogOut size={20} />
                    </button>
                </div>
            </nav>

            <main className="dashboard-content">
                {error && <div className="alert error-alert">{error}</div>}
                {successMsg && <div className="alert success-alert">{successMsg}</div>}

                <div className="task-form-card">
                    <h3>{editingId ? 'Edit Task' : 'Create New Task'}</h3>
                    <form onSubmit={handleCreateOrUpdate} className="task-form">
                        <div className="form-row">
                            <input
                                type="text"
                                placeholder="Task Title"
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                required
                            />
                            <input
                                type="text"
                                placeholder="Description"
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                                required
                            />
                        </div>
                        <div style={{ marginTop: '16px', display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
                            {editingId && (
                                <button
                                    type="button"
                                    className="btn-secondary"
                                    onClick={() => {
                                        setEditingId(null);
                                        setTitle('');
                                        setDescription('');
                                    }}
                                >
                                    Cancel
                                </button>
                            )}
                            <button type="submit" className="btn-primary">
                                {editingId ? <Edit2 size={16} /> : <Plus size={16} />}
                                {editingId ? 'Update' : 'Add Task'}
                            </button>
                        </div>
                    </form>
                </div>

                <div className="task-list">
                    <h3>{user?.role === 'admin' ? 'All System Tasks' : 'Your Tasks'}</h3>
                    {loading ? (
                        <div className="loader">Loading...</div>
                    ) : tasks.length === 0 ? (
                        <div className="empty-state glass-panel">
                            <p>No tasks found. Create one above!</p>
                        </div>
                    ) : (
                        <div className="grid">
                            {tasks.map((task) => (
                                <div key={task._id} className={`task-card glass-panel ${task.status === 'completed' ? 'completed' : ''}`}>
                                    <div className="task-header">
                                        <h4 className={task.status === 'completed' ? 'strike' : ''}>{task.title}</h4>
                                        <div className="task-actions">
                                            <button
                                                onClick={() => handleStatusToggle(task)}
                                                className={`status-btn ${task.status === 'completed' ? 'text-success' : 'text-warning'}`}
                                                title="Toggle Status"
                                            >
                                                {task.status === 'completed' ? <CheckCircle size={18} /> : <Clock size={18} />}
                                            </button>
                                            <button onClick={() => startEdit(task)} className="edit-btn">
                                                <Edit2 size={16} />
                                            </button>
                                            <button onClick={() => handleDelete(task._id)} className="delete-btn">
                                                <Trash2 size={16} />
                                            </button>
                                        </div>
                                    </div>
                                    <p className="task-desc">{task.description}</p>
                                    <div className="task-footer">
                                        <span className={`status-badge ${task.status}`}>{task.status}</span>
                                        {user?.role === 'admin' && task.user && (
                                            <span className="owner-badge">Owner: {task.user.name}</span>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
};

export default Dashboard;
