import React, { useState, useEffect } from 'react';

const TEAM = ['Rutuja Deshpande', 'Gemini', 'GitHub Copilot', 'DeepSite'];

const AI_TOOLS = ['Claude', 'ChatGPT', 'Cursor', 'Lovable', 'Replit', 'Other'];

const STAGES = [
  { id: 'todo', label: 'To Do' },
  { id: 'in-progress', label: 'In Progress' },
  { id: 'review', label: 'Review' },
  { id: 'done', label: 'Done' },
];

const DEFAULT_CONTEXT_TEMPLATE = `## Context
**Background**
What are we building or fixing in this task?

**Constraints**
- Keep styling consistent with DESIGN.md
- Persist changes in localStorage

**Tried so far**
- Initial setup complete

**Pick up**
Next step for the AI teammate picking this up...`;

const INITIAL_ANCHORS = [
  { id: 'presentation', label: 'Presentation', url: '' },
  { id: 'demo', label: 'Demo', url: '' },
  { id: 'report', label: 'Report', url: '' },
  { id: 'documentation', label: 'Documentation', url: '' },
];

const INITIAL_TASKS = [
  {
    id: 'task-1',
    title: 'Design card layout & soft color tokens',
    description: 'Apply warm alabaster and charcoal styling across the board.',
    type: 'feature',
    status: 'done',
    assignee: 'Rutuja Deshpande',
    dueDate: '2026-12-08',
    createdDate: '2026-12-07',
    context: `## Context\n**Background**\nSet up custom soft-toned Tailwind colors in tailwind.config.js.\n\n**Constraints**\n- Warm alabaster page (#F8F7F4) and charcoal primary (#2C3333)\n\n**Tried so far**\n- Added all 12 design tokens and tested card contrast\n\n**Pick up**\nDesign system is locked and verified across all columns.`,
    contextTool: 'Gemini',
    contextUpdatedAt: '2026-12-10T14:30:00.000Z',
  },
  {
    id: 'task-2',
    title: 'Build add/edit task modal with localStorage',
    description: 'Allow creating, editing, and deleting Kanban cards with prompt context.',
    type: 'feature',
    status: 'in-progress',
    assignee: 'GitHub Copilot',
    dueDate: '2026-12-10',
    createdDate: '2026-12-09',
    context: `## Context\n**Background**\nNeed a modal to create and edit tasks with full Markdown prompt history.\n\n**Constraints**\n- Persist all task fields in localStorage under vibeflow_tasks_v1\n\n**Tried so far**\n- Built CRUD form with stage dropdown and delete confirmation\n\n**Pick up**\nVerify contextUpdatedAt updates whenever the Markdown context changes.`,
    contextTool: 'Cursor',
    contextUpdatedAt: '2026-12-10T15:10:00.000Z',
  },
  {
    id: 'task-3',
    title: 'Fix mobile header overflow on small viewports',
    description: 'Ensure the wordmark, drivers strip, and primary action button stay aligned.',
    type: 'bug',
    status: 'review',
    assignee: 'Gemini',
    dueDate: '2026-12-09',
    createdDate: '2026-12-08',
    context: `## Context\n**Background**\nHeader items wrapped awkwardly on narrower laptop split-screens.\n\n**Constraints**\n- Keep single-row alignment on desktop without horizontal scroll\n\n**Tried so far**\n- Added flex-wrap and responsive gap spacing\n\n**Pick up**\nReview spacing alongside the 4-card Deliverable Anchor bar.`,
    contextTool: 'Claude',
    contextUpdatedAt: '2026-12-10T15:25:00.000Z',
  },
  {
    id: 'task-4',
    title: 'Prepare 5-minute live hackathon pitch demo',
    description: 'Walk through Anchor Board, due-date tints, and Copy Context workflow.',
    type: 'feature',
    status: 'todo',
    assignee: 'DeepSite',
    dueDate: '2026-12-16',
    createdDate: '2026-12-10',
    context: DEFAULT_CONTEXT_TEMPLATE,
    contextTool: 'ChatGPT',
    contextUpdatedAt: '2026-12-10T15:40:00.000Z',
  },
];

const TASKS_STORAGE_KEY = 'vibeflow_tasks_v1';
const ANCHORS_STORAGE_KEY = 'vibeflow_anchors_v1';

function getInitials(name) {
  return name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
}

function formatRelativeTime(isoString) {
  if (!isoString) return 'not saved yet';
  const diffMs = Date.now() - new Date(isoString).getTime();
  const diffMins = Math.max(0, Math.floor(diffMs / 60000));
  if (diffMins < 1) return 'just now';
  if (diffMins < 60) return `${diffMins}m ago`;
  const diffHours = Math.floor(diffMins / 60);
  if (diffHours < 24) return `${diffHours}h ago`;
  return `${Math.floor(diffHours / 24)}d ago`;
}

function getDueState(task) {
  if (task.status === 'done') {
    return {
      label: 'Completed',
      badgeClass: 'bg-due-neutral/15 text-text-muted border-due-neutral/30',
      tintClass: 'bg-surface-card',
    };
  }
  if (!task.dueDate) {
    return {
      label: 'No due date',
      badgeClass: 'bg-due-safe/15 text-due-safe border-due-safe/30',
      tintClass: 'bg-surface-card',
    };
  }

  const now = new Date();
  const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const [y, m, d] = task.dueDate.split('-').map(Number);
  const dueStart = new Date(y, m - 1, d);
  const diffDays = Math.round((dueStart - todayStart) / (1000 * 60 * 60 * 24));

  if (diffDays < 0) {
    return {
      label: `Past due · ${task.dueDate}`,
      badgeClass: 'bg-due-overdue/15 text-due-overdue border-due-overdue/40',
      tintClass: 'bg-[#C25959]/[0.04]',
    };
  }
  if (diffDays <= 1) {
    return {
      label: diffDays === 0 ? `Due today · ${task.dueDate}` : `Due <24h · ${task.dueDate}`,
      badgeClass: 'bg-due-warning/20 text-[#9C6F26] border-due-warning/40',
      tintClass: 'bg-[#D4A359]/[0.05]',
    };
  }
  return {
    label: task.dueDate,
    badgeClass: 'bg-due-safe/15 text-due-safe border-due-safe/30',
    tintClass: 'bg-surface-card',
  };
}

function TypeBadge({ type }) {
  const isBug = type === 'bug';
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md text-[11px] font-body uppercase tracking-wide border ${
        isBug
          ? 'bg-type-bug/12 text-type-bug border-type-bug/30'
          : 'bg-type-feature/12 text-type-feature border-type-feature/30'
      }`}
    >
      {isBug ? (
        <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M8 2l1.88 1.88M14.12 3.88L16 2M9 7.13v-1a3.003 3.003 0 116 0v1" />
          <path d="M12 20c-3.3 0-6-2.7-6-6v-3a4 4 0 014-4h4a4 4 0 014 4v3c0 3.3-2.7 6-6 6z" />
          <path d="M12 20v-9M6.53 9C4.6 8.8 3 7.1 3 5M6 13H2M3 21c0-2.1 1.7-3.9 3.8-4M20.97 5c0 2.1-1.6 3.8-3.5 4M22 13h-4M17.2 17c2.1.1 3.8 1.9 3.8 4" />
        </svg>
      ) : (
        <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 3l1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3z" />
        </svg>
      )}
      {isBug ? 'Bug' : 'Feature'}
    </span>
  );
}

export default function App() {
  const [tasks, setTasks] = useState(() => {
    try {
      const saved = localStorage.getItem(TASKS_STORAGE_KEY);
      return saved ? JSON.parse(saved) : INITIAL_TASKS;
    } catch {
      return INITIAL_TASKS;
    }
  });

  const [anchors, setAnchors] = useState(() => {
    try {
      const saved = localStorage.getItem(ANCHORS_STORAGE_KEY);
      return saved ? JSON.parse(saved) : INITIAL_ANCHORS;
    } catch {
      return INITIAL_ANCHORS;
    }
  });

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTaskId, setEditingTaskId] = useState(null);
  const [toastMessage, setToastMessage] = useState('');
  const [draggedTaskId, setDraggedTaskId] = useState(null);
  const [dragOverStage, setDragOverStage] = useState(null);
  const [filterAssignee, setFilterAssignee] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    type: 'feature',
    status: 'todo',
    assignee: TEAM[0],
    dueDate: '',
    context: DEFAULT_CONTEXT_TEMPLATE,
    contextTool: 'Claude',
    contextUpdatedAt: null,
  });

  useEffect(() => {
    try {
      localStorage.setItem(TASKS_STORAGE_KEY, JSON.stringify(tasks));
    } catch (err) {
      console.error('Failed to save tasks:', err);
    }
  }, [tasks]);

  useEffect(() => {
    try {
      localStorage.setItem(ANCHORS_STORAGE_KEY, JSON.stringify(anchors));
    } catch (err) {
      console.error('Failed to save anchors:', err);
    }
  }, [anchors]);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 2600);
  };

  const handleAnchorChange = (id, newUrl) => {
    setAnchors((prev) =>
      prev.map((anchor) => (anchor.id === id ? { ...anchor, url: newUrl } : anchor))
    );
  };

  const buildPromptMarkdown = (taskObj) => {
    const lines = [
      `# Task: ${taskObj.title}`,
      `- **Type:** ${taskObj.type.toUpperCase()}`,
      `- **Status:** ${taskObj.status}`,
      `- **Current Driver:** ${taskObj.assignee}`,
      taskObj.contextTool ? `- **Last AI Tool:** ${taskObj.contextTool}` : null,
      '',
      '### Description',
      taskObj.description || 'No description provided.',
      '',
      taskObj.context || DEFAULT_CONTEXT_TEMPLATE,
    ].filter((line) => line !== null);

    return lines.join('\n');
  };

  const handleCopyContext = async (e, taskObj) => {
    if (e) e.stopPropagation();
    const markdown = buildPromptMarkdown(taskObj);
    try {
      await navigator.clipboard.writeText(markdown);
      showToast('Context copied. Paste it straight into your AI.');
    } catch {
      showToast('Could not access clipboard — check browser permissions.');
    }
  };

  const openCreateModal = () => {
    setEditingTaskId(null);
    setFormData({
      title: '',
      description: '',
      type: 'feature',
      status: 'todo',
      assignee: TEAM[0],
      dueDate: new Date().toISOString().split('T')[0],
      context: DEFAULT_CONTEXT_TEMPLATE,
      contextTool: 'Claude',
      contextUpdatedAt: new Date().toISOString(),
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
      context: task.context ?? DEFAULT_CONTEXT_TEMPLATE,
      contextTool: task.contextTool || 'Claude',
      contextUpdatedAt: task.contextUpdatedAt || null,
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
    const nowIso = new Date().toISOString();

    if (editingTaskId) {
      setTasks((prev) =>
        prev.map((t) => {
          if (t.id !== editingTaskId) return t;
          const contextChanged =
            (t.context || '') !== formData.context ||
            (t.contextTool || '') !== formData.contextTool;
          return {
            ...t,
            title: formData.title.trim(),
            description: formData.description.trim(),
            type: formData.type,
            status: formData.status,
            assignee: formData.assignee,
            dueDate: formData.dueDate || null,
            context: formData.context,
            contextTool: formData.contextTool || null,
            contextUpdatedAt: contextChanged ? nowIso : t.contextUpdatedAt || nowIso,
          };
        })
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
        createdDate: nowIso.split('T')[0],
        context: formData.context,
        contextTool: formData.contextTool || null,
        contextUpdatedAt: nowIso,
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

  const handleQuickHandoff = (e, taskId, newAssignee) => {
    e.stopPropagation();
    setTasks((prev) =>
      prev.map((t) => (t.id === taskId ? { ...t, assignee: newAssignee } : t))
    );
    showToast(`Handed off to ${newAssignee}.`);
  };

  // Drag & Drop handlers (M12 Secret Sauce)
  const handleDragStart = (e, taskId) => {
    setDraggedTaskId(taskId);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e, stageId) => {
    e.preventDefault();
    if (dragOverStage !== stageId) setDragOverStage(stageId);
  };

  const handleDrop = (e, targetStageId) => {
    e.preventDefault();
    if (draggedTaskId) {
      setTasks((prev) =>
        prev.map((t) => (t.id === draggedTaskId ? { ...t, status: targetStageId } : t))
      );
      const stageLabel = STAGES.find((s) => s.id === targetStageId)?.label || targetStageId;
      showToast(`Moved to ${stageLabel}.`);
    }
    setDraggedTaskId(null);
    setDragOverStage(null);
  };

  const filteredTasks = tasks.filter((task) => {
    const matchesDriver = filterAssignee === 'ALL' || task.assignee === filterAssignee;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      task.title.toLowerCase().includes(q) ||
      (task.description || '').toLowerCase().includes(q);
    return matchesDriver && matchesSearch;
  });

  const completedCount = tasks.filter((t) => t.status === 'done').length;
  const progressPct = tasks.length ? Math.round((completedCount / tasks.length) * 100) : 0;

  return (
    <div className="min-h-screen bg-surface-page text-text-primary font-body p-6 md:p-10">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 px-4 py-2.5 rounded-lg bg-brand-primary text-[#F8F7F4] text-xs font-medium shadow-sm transition-opacity duration-200">
          {toastMessage}
        </div>
      )}

      {/* Header */}
      <header className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4 mb-6 pb-5 border-b border-[#E6E4DF]">
        <div className="flex items-center gap-3">
          <h1 className="text-2xl font-semibold font-heading tracking-tight text-brand-primary">
            VibeFlow
          </h1>
          <span className="px-2.5 py-0.5 text-xs font-body font-medium rounded-full bg-brand-accent/15 text-brand-accent">
            TRACKER
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* Progress Pill (M12) */}
          <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-surface-card border border-[#E6E4DF] text-xs font-body text-text-muted">
            <span>Ship progress</span>
            <div className="w-16 h-1.5 rounded-full bg-[#E6E4DF] overflow-hidden">
              <div
                className="h-full bg-brand-accent transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
            <span className="text-text-primary font-semibold">{progressPct}%</span>
          </div>

          <button
            onClick={openCreateModal}
            className="px-4 py-2 rounded-lg bg-brand-primary text-[#F8F7F4] text-sm font-medium hover:opacity-90 transition-opacity cursor-pointer"
          >
            + New Task
          </button>
        </div>
      </header>

      {/* Deliverable Anchor Board (M11) */}
      <section className="max-w-7xl mx-auto mb-6">
        <div className="flex items-center justify-between mb-2.5">
          <h2 className="text-[11px] font-body uppercase tracking-wider text-text-muted">
            Deliverable Anchor Board
          </h2>
          <span className="text-[11px] font-body text-text-muted">
            {anchors.filter((a) => a.url && a.url.trim()).length} / 4 linked
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {anchors.map((anchor) => {
            const isLinked = Boolean(anchor.url && anchor.url.trim());
            return (
              <div
                key={anchor.id}
                className="bg-surface-card border border-[#E6E4DF] rounded-xl p-3.5 flex flex-col gap-2"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-text-primary">
                    {anchor.label}
                  </span>
                  <span
                    title={isLinked ? 'Link attached' : 'Missing link'}
                    className={`w-2.5 h-2.5 rounded-full transition-colors ${
                      isLinked
                        ? 'bg-due-safe ring-4 ring-due-safe/15'
                        : 'border border-[#B8B4AC] bg-transparent'
                    }`}
                  />
                </div>
                <div className="flex items-center gap-1.5">
                  <input
                    type="url"
                    placeholder="Paste URL..."
                    value={anchor.url || ''}
                    onChange={(e) => handleAnchorChange(anchor.id, e.target.value)}
                    className="w-full rounded-lg border border-[#E6E4DF] bg-surface-page px-2.5 py-1.5 text-xs font-body text-text-primary placeholder:text-text-muted/60 focus:outline-none focus:border-brand-accent"
                  />
                  {isLinked && (
                    <a
                      href={anchor.url}
                      target="_blank"
                      rel="noreferrer"
                      className="px-2 py-1.5 rounded-lg border border-[#E6E4DF] text-xs font-body text-brand-accent hover:bg-surface-page"
                      title="Open link"
                    >
                      ↗
                    </a>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Drivers Filter Strip & Search (M7 + M12) */}
      <section className="max-w-7xl mx-auto mb-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-body uppercase tracking-wider text-text-muted mr-1">
            Drivers:
          </span>
          <button
            onClick={() => setFilterAssignee('ALL')}
            className={`px-3 py-1 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
              filterAssignee === 'ALL'
                ? 'bg-brand-primary text-[#F8F7F4] border-brand-primary'
                : 'bg-surface-card text-text-muted border-[#E6E4DF] hover:text-text-primary'
            }`}
          >
            All ({tasks.length})
          </button>
          {TEAM.map((member) => {
            const activeCount = tasks.filter(
              (t) => t.assignee === member && t.status !== 'done'
            ).length;
            const isSelected = filterAssignee === member;
            return (
              <button
                key={member}
                onClick={() => setFilterAssignee(isSelected ? 'ALL' : member)}
                className={`inline-flex items-center gap-2 px-3 py-1 rounded-full border text-xs transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-brand-primary text-[#F8F7F4] border-brand-primary'
                    : 'bg-surface-card text-text-primary border-[#E6E4DF] hover:border-brand-accent/50'
                }`}
              >
                <span
                  className={`w-5 h-5 rounded-full font-body text-[10px] font-semibold flex items-center justify-center ${
                    isSelected
                      ? 'bg-[#F8F7F4]/20 text-[#F8F7F4]'
                      : 'bg-brand-accent/15 text-brand-accent'
                  }`}
                >
                  {getInitials(member)}
                </span>
                <span className="font-medium">{member}</span>
                <span className="font-body text-[11px] opacity-75">({activeCount})</span>
              </button>
            );
          })}
        </div>

        <input
          type="search"
          placeholder="Filter tasks..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full sm:w-56 rounded-lg border border-[#E6E4DF] bg-surface-card px-3 py-1.5 text-xs text-text-primary placeholder:text-text-muted focus:outline-none focus:border-brand-accent"
        />
      </section>

      {/* 4-Column Kanban Board */}
      <main className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        {STAGES.map((stage) => {
          const columnTasks = filteredTasks.filter((task) => task.status === stage.id);
          const isDropTarget = dragOverStage === stage.id;

          return (
            <section
              key={stage.id}
              onDragOver={(e) => handleDragOver(e, stage.id)}
              onDragLeave={() => setDragOverStage(null)}
              onDrop={(e) => handleDrop(e, stage.id)}
              className={`flex flex-col rounded-xl border p-4 min-h-[480px] transition-colors ${
                isDropTarget
                  ? 'bg-brand-accent/10 border-brand-accent border-dashed'
                  : 'bg-[#F3F1EC]/70 border-[#E6E4DF]'
              }`}
            >
              {/* Column Header */}
              <div className="flex items-center justify-between mb-4 px-1">
                <h2 className="text-xs font-semibold uppercase tracking-wider text-text-primary">
                  {stage.label}
                </h2>
                <span className="text-xs font-body px-2 py-0.5 rounded-md bg-surface-card text-text-muted border border-[#E6E4DF]">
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
                  columnTasks.map((task) => {
                    const dueInfo = getDueState(task);
                    const isBug = task.type === 'bug';

                    return (
                      <article
                        key={task.id}
                        draggable
                        onDragStart={(e) => handleDragStart(e, task.id)}
                        onClick={() => openEditModal(task)}
                        className={`${dueInfo.tintClass} border border-[#E6E4DF] border-l-4 ${
                          isBug ? 'border-l-type-bug' : 'border-l-type-feature'
                        } rounded-xl p-4 transition-all duration-150 hover:-translate-y-0.5 hover:border-brand-accent/50 cursor-grab active:cursor-grabbing`}
                      >
                        {/* Top Row: Feature/Bug Badge & Due-Date Urgency Pill */}
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                          <TypeBadge type={task.type} />
                          <span
                            className={`text-[10px] font-body px-2 py-0.5 rounded-md border ${dueInfo.badgeClass}`}
                          >
                            {dueInfo.label}
                          </span>
                        </div>

                        <h3 className="text-sm font-medium text-text-primary mb-1.5 leading-snug">
                          {task.title}
                        </h3>

                        {task.description && (
                          <p className="text-xs text-text-muted mb-3 line-clamp-2">
                            {task.description}
                          </p>
                        )}

                        {/* Copy Context Action Bar (M10) */}
                        <div className="mb-3 flex items-center justify-between gap-2">
                          <button
                            type="button"
                            onClick={(e) => handleCopyContext(e, task)}
                            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-surface-page border border-[#E6E4DF] text-[11px] font-body text-text-primary hover:border-brand-accent hover:text-brand-accent transition-colors cursor-pointer"
                          >
                            <span>⧉</span>
                            <span>Copy Context</span>
                          </button>
                          {task.contextTool && (
                            <span className="text-[10px] font-body text-text-muted">
                              via {task.contextTool}
                            </span>
                          )}
                        </div>

                        {/* Bottom Row: Avatar + Hand Off Dropdown */}
                        <div
                          onClick={(e) => e.stopPropagation()}
                          className="pt-2.5 border-t border-[#F0EEE9] flex items-center justify-between gap-2"
                        >
                          <div className="flex items-center gap-2 min-w-0">
                            <span className="w-6 h-6 shrink-0 rounded-full bg-brand-primary text-[#F8F7F4] font-body text-[10px] font-semibold flex items-center justify-center">
                              {getInitials(task.assignee)}
                            </span>
                            <span className="text-xs font-medium text-text-primary truncate">
                              {task.assignee}
                            </span>
                          </div>

                          <select
                            aria-label="Hand off task"
                            value={task.assignee}
                            onChange={(e) => handleQuickHandoff(e, task.id, e.target.value)}
                            className="text-[11px] font-body bg-surface-page border border-[#D5D2CA] rounded-md px-1.5 py-1 text-text-muted hover:text-text-primary focus:outline-none cursor-pointer"
                            title="Hand off to..."
                          >
                            {TEAM.map((member) => (
                              <option key={member} value={member}>
                                → {member.split(' ')[0]}
                              </option>
                            ))}
                          </select>
                        </div>
                      </article>
                    );
                  })
                )}
              </div>
            </section>
          );
        })}
      </main>

      {/* Add / Edit Task Modal with Context Field (M5 + M9 + M10) */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#1F2424]/35 backdrop-blur-xs p-4 overflow-y-auto">
          <div className="w-full max-w-2xl rounded-xl bg-surface-card border border-[#E6E4DF] p-6 my-8">
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#E6E4DF]">
              <div className="flex items-center gap-2.5">
                <h2 className="text-lg font-semibold font-heading text-brand-primary">
                  {editingTaskId ? 'Edit Task' : 'New Task'}
                </h2>
                <TypeBadge type={formData.type} />
              </div>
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
                  rows={2}
                  placeholder="Short summary of what needs to be done..."
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full rounded-lg border border-[#D5D2CA] bg-surface-page px-3 py-2 text-sm text-text-primary focus:outline-none focus:border-brand-accent"
                />
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div>
                  <label className="block text-xs font-medium text-text-primary mb-1">
                    Type
                  </label>
                  <select
                    value={formData.type}
                    onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                    className="w-full rounded-lg border border-[#D5D2CA] bg-surface-page px-2.5 py-2 text-xs text-text-primary focus:outline-none focus:border-brand-accent"
                  >
                    <option value="feature">Feature</option>
                    <option value="bug">Bug</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-text-primary mb-1">
                    Stage
                  </label>
                  <select
                    value={formData.status}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                    className="w-full rounded-lg border border-[#D5D2CA] bg-surface-page px-2.5 py-2 text-xs text-text-primary focus:outline-none focus:border-brand-accent"
                  >
                    {STAGES.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-text-primary mb-1">
                    Driver
                  </label>
                  <select
                    value={formData.assignee}
                    onChange={(e) => setFormData({ ...formData, assignee: e.target.value })}
                    className="w-full rounded-lg border border-[#D5D2CA] bg-surface-page px-2.5 py-2 text-xs text-text-primary focus:outline-none focus:border-brand-accent"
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
                    className="w-full rounded-lg border border-[#D5D2CA] bg-surface-page px-2.5 py-2 text-xs text-text-primary focus:outline-none focus:border-brand-accent"
                  />
                </div>
              </div>

              {/* Context Section (M9 + M10) */}
              <div className="pt-2 border-t border-[#E6E4DF]">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                  <div className="flex items-center gap-2">
                    <label className="text-xs font-semibold text-text-primary">
                      Prompt Context (Markdown)
                    </label>
                    <span className="text-[11px] font-body text-text-muted">
                      · last updated {formatRelativeTime(formData.contextUpdatedAt)}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleCopyContext(null, formData)}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-brand-accent/15 text-brand-accent text-xs font-body font-medium hover:bg-brand-accent/25 transition-colors cursor-pointer"
                  >
                    <span>⧉</span>
                    <span>Copy Context</span>
                  </button>
                </div>

                <textarea
                  rows={6}
                  value={formData.context}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      context: e.target.value,
                      contextUpdatedAt: new Date().toISOString(),
                    })
                  }
                  className="w-full rounded-lg border border-[#D5D2CA] bg-surface-page px-3 py-2 text-xs font-body text-text-primary leading-relaxed focus:outline-none focus:border-brand-accent"
                />

                <div className="mt-2 flex items-center justify-between gap-3">
                  <label className="text-xs text-text-muted">
                    Optional AI Context Tool:
                  </label>
                  <select
                    value={formData.contextTool || ''}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        contextTool: e.target.value,
                        contextUpdatedAt: new Date().toISOString(),
                      })
                    }
                    className="w-44 rounded-lg border border-[#D5D2CA] bg-surface-page px-2.5 py-1.5 text-xs text-text-primary focus:outline-none focus:border-brand-accent"
                  >
                    <option value="">None</option>
                    {AI_TOOLS.map((tool) => (
                      <option key={tool} value={tool}>
                        {tool}
                      </option>
                    ))}
                  </select>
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