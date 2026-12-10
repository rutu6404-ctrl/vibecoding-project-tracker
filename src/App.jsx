import React, { useState, useEffect } from 'react';

const TEAM = ['Rutuja Deshpande', 'Gemini', 'GitHub Copilot', 'DeepSite'];

const STAGES = [
  { id: 'todo', label: 'To Do' },
  { id: 'in-progress', label: 'In Progress' },
  { id: 'review', label: 'Review' },
  { id: 'done', label: 'Done' },
];

const INITIAL_TASKS = [
  {
    id: 'task-1',
    title: 'Design card layout & soft color tokens',
    description: 'Apply warm alabaster and charcoal styling across the board.',
    type: 'feature',
    status: 'done',
    assignee: 'Rutuja Deshpande',
    dueDate: '2026-12-10',
    createdDate: '2026-12-10',
  },
  {
    id: 'task-2',
    title: 'Build add/edit task modal with localStorage',
    description: 'Allow creating, editing, and deleting Kanban cards.',
    type: 'feature',
    status: 'in-progress',
    assignee: 'GitHub Copilot',
    dueDate: '2026-12-11',
    createdDate: '2026-12-10',
  },
  {
    id: 'task-3',
    title: 'Fix mobile header overflow on small viewports',
    description: 'Ensure the wordmark and primary action button stay aligned.',
    type: 'bug',
    status: 'review',
    assignee: 'Gemini',
    dueDate: '2026-12-12',
    createdDate: '2026-12-10',
  },
  {
    id: 'task-4',
    title: 'Draft Copy-as-Prompt Markdown template',
    description: 'Structure Background, Constraints, Tried so far, and Pick up.',
    type: 'feature',
    status: 'todo',
    assignee: 'DeepSite',
    dueDate: '2026-12-14',
    createdDate: '2026-12-10',
  },
];

const STORAGE_KEY = 'vibeflow_tasks_v1';

export default function App() {
  const [tasks, setTasks] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : INITIAL_TASKS;
    } catch {
      return INITIAL_TASKS;
    }
  });

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTaskId, setEditingTaskId] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    type: 'feature',
    status: 'todo',
    assignee: TEAM[0],
    dueDate: '',
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch (err) {
      console.error('Failed to save tasks to localStorage:', err);
    }
  }, [tasks]);

  const openCreateModal = () => {
    setEditingTaskId(null);
    setFormData({
      title: '',
      description: '',
      type: 'feature',
      status: 'todo',
      assignee: TEAM[0],
      dueDate: new Date().toISOString().split('T')[0],
    });
    setIsModalOpen(true);
  };

  const openEditModal = (task) => {
    setEditingTaskId(task.id);
    setFormData({
      title: task.title,
      description: task.description || '',
      type: task.type || 'feature',
      status: task.status || 'todo',
      assignee: task.assignee || TEAM[0],
      dueDate: task.dueDate || '',
    });
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingTaskId(null);
  };

  const handleSaveTask = (e) => {
    e.preventDefault();
    if (!formData.title.trim()) return;

    if (editingTaskId) {
      setTasks((prev) =>
        prev.map((t) =>
          t.id === editingTaskId
            ? {
                ...t,
                title: formData.title.trim(),
                description: formData.description.trim(),
                type: formData.type,
                status: formData.status,
                assignee: formData.assignee,
                dueDate: formData.dueDate || null,
              }
            : t
        )
      );
    } else {
      const newTask = {
        id: `task-${Date.now()}`,
        title: formData.title.trim(),
        description: formData.description.trim(),
        type: formData.type,
        status: formData.status,
        assignee: formData.assignee,
        dueDate: formData.dueDate || null,
        createdDate: new Date().toISOString().split('T')[0],
      };
      setTasks((prev) => [newTask, ...prev]);
    }
    closeModal();
  };

  const handleDeleteTask = () => {
    if (!editingTaskId) return;
    if (window.confirm('Remove this task permanently?')) {
      setTasks((prev) => prev.filter((t) => t.id !== editingTaskId));
      closeModal();
    }
  };

  return (
    <div className="min-h-screen bg-surface-page text-text-primary font-body p-6 md:p-10">
      {/* Header */}
      <header className="max-w-7xl mx-auto flex items-center justify-between mb-8 pb-5 border-b border-[#E6E4DF]">
        <div className="flex items-center gap-3">
          <h1 className="text-2xl font-semibold font-heading tracking-tight text-brand-primary">
            VibeFlow
          </h1>
          <span className="px-2.5 py-0.5 text-xs font-mono font-medium rounded-full bg-brand-accent/15 text-brand-accent">
            TRACKER
          </span>
        </div>

        <div className="flex items-center gap-4">
          <span className="hidden sm:inline text-xs font-mono text-text-muted">
            {tasks.length} tasks · {TEAM.length} teammates
          </span>
          <button
            onClick={openCreateModal}
            className="px-4 py-2 rounded-lg bg-brand-primary text-[#F8F7F4] text-sm font-medium hover:opacity-90 transition-opacity cursor-pointer"
          >
            + New Task
          </button>
        </div>
      </header>

      {/* 4-Column Kanban Board */}
      <main className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        {STAGES.map((stage) => {
          const columnTasks = tasks.filter((task) => task.status === stage.id);

          return (
            <section
              key={stage.id}
              className="flex flex-col rounded-xl bg-[#F3F1EC]/70 border border-[#E6E4DF] p-4 min-h-[480px]"
            >
              {/* Column Header */}
              <div className="flex items-center justify-between mb-4 px-1">
                <h2 className="text-xs font-semibold uppercase tracking-wider text-text-primary">
                  {stage.label}
                </h2>
                <span className="text-xs font-mono px-2 py-0.5 rounded-md bg-surface-card text-text-muted border border-[#E6E4DF]">
                  {columnTasks.length}
                </span>
              </div>

              {/* Task Cards */}
              <div className="flex flex-col gap-3 flex-1">
                {columnTasks.length === 0 ? (
                  <div className="flex-1 flex items-center justify-center rounded-xl border border-dashed border-[#D5D2CA] p-4 text-center text-xs text-text-muted">
                    Clear lane — ready when you are.
                  </div>
                ) : (
                  columnTasks.map((task) => (
                    <article
                      key={task.id}
                      onClick={() => openEditModal(task)}
                      className="bg-surface-card border border-[#E6E4DF] rounded-xl p-4 transition-all duration-150 hover:-translate-y-0.5 hover:border-brand-accent/50 cursor-pointer"
                    >
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="text-[11px] font-mono uppercase tracking-wide text-text-muted">
                          {task.type}
                        </span>
                        {task.dueDate && (
                          <span className="text-[11px] font-mono text-text-muted">
                            {task.dueDate}
                          </span>
                        )}
                      </div>

                      <h3 className="text-sm font-medium text-text-primary mb-1.5 leading-snug">
                        {task.title}
                      </h3>

                      {task.description && (
                        <p className="text-xs text-text-muted mb-3 line-clamp-2">
                          {task.description}
                        </p>
                      )}

                      <div className="pt-2.5 border-t border-[#F0EEE9] flex items-center justify-between">
                        <span className="text-xs font-medium text-brand-accent">
                          {task.assignee}
                        </span>
                      </div>
                    </article>
                  ))
                )}
              </div>
            </section>
          );
        })}
      </main>

      {/* Add / Edit Task Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#1F2424]/35 backdrop-blur-xs p-4">
          <div className="w-full max-w-lg rounded-xl bg-surface-card border border-[#E6E4DF] p-6">
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#E6E4DF]">
              <h2 className="text-lg font-semibold font-heading text-brand-primary">
                {editingTaskId ? 'Edit Task' : 'New Task'}
              </h2>
              <button
                type="button"
                onClick={closeModal}
                className="text-text-muted hover:text-text-primary text-sm px-2 py-1 rounded-md cursor-pointer"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSaveTask} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-text-primary mb-1">
                  Title *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g., Add prompt copy button"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full rounded-lg border border-[#D5D2CA] bg-surface-page px-3 py-2 text-sm text-text-primary focus:outline-none focus:border-brand-accent"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-text-primary mb-1">
                  Description
                </label>
                <textarea
                  rows={3}
                  placeholder="Short summary of what needs to be done..."
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full rounded-lg border border-[#D5D2CA] bg-surface-page px-3 py-2 text-sm text-text-primary focus:outline-none focus:border-brand-accent"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-text-primary mb-1">
                    Type
                  </label>
                  <select
                    value={formData.type}
                    onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                    className="w-full rounded-lg border border-[#D5D2CA] bg-surface-page px-3 py-2 text-sm text-text-primary focus:outline-none focus:border-brand-accent"
                  >
                    <option value="feature">Feature</option>
                    <option value="bug">Bug</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-text-primary mb-1">
                    Stage / Status
                  </label>
                  <select
                    value={formData.status}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                    className="w-full rounded-lg border border-[#D5D2CA] bg-surface-page px-3 py-2 text-sm text-text-primary focus:outline-none focus:border-brand-accent"
                  >
                    {STAGES.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-text-primary mb-1">
                    Assignee
                  </label>
                  <select
                    value={formData.assignee}
                    onChange={(e) => setFormData({ ...formData, assignee: e.target.value })}
                    className="w-full rounded-lg border border-[#D5D2CA] bg-surface-page px-3 py-2 text-sm text-text-primary focus:outline-none focus:border-brand-accent"
                  >
                    {TEAM.map((member) => (
                      <option key={member} value={member}>
                        {member}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-text-primary mb-1">
                    Due Date
                  </label>
                  <input
                    type="date"
                    value={formData.dueDate}
                    onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
                    className="w-full rounded-lg border border-[#D5D2CA] bg-surface-page px-3 py-2 text-sm text-text-primary focus:outline-none focus:border-brand-accent"
                  />
                </div>
              </div>

              <div className="pt-4 border-t border-[#E6E4DF] flex items-center justify-between">
                {editingTaskId ? (
                  <button
                    type="button"
                    onClick={handleDeleteTask}
                    className="px-3 py-2 rounded-lg text-xs font-medium text-[#C25959] hover:bg-[#C25959]/10 transition-colors cursor-pointer"
                  >
                    Delete Task
                  </button>
                ) : (
                  <div />
                )}

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={closeModal}
                    className="px-4 py-2 rounded-lg border border-[#D5D2CA] text-xs font-medium text-text-primary hover:bg-surface-page cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-lg bg-brand-primary text-[#F8F7F4] text-xs font-medium hover:opacity-90 cursor-pointer"
                  >
                    {editingTaskId ? 'Save Changes' : 'Create Task'}
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}