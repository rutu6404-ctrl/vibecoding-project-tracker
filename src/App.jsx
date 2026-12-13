import React, { useState, useEffect, useRef } from 'react';

const TEAM = ['Rutuja Deshpande', 'Gemini', 'GitHub Copilot', 'DeepSite'];
const AI_TOOLS = ['Claude', 'ChatGPT', 'Cursor', 'Lovable', 'Replit', 'Other'];

const STAGES = [
  { id: 'todo', label: 'To Do', dot: 'bg-[#8EB03E]', badge: 'bg-[#D8E8A8]/55 text-[#2C3614]' },
  { id: 'in-progress', label: 'In Progress', dot: 'bg-[#6F75C9]', badge: 'bg-[#B8BCE8]/50 text-[#2E336B]' },
  { id: 'review', label: 'Review', dot: 'bg-[#C49A3B]', badge: 'bg-[#E9D7A5]/60 text-[#5C4410]' },
  { id: 'done', label: 'Done', dot: 'bg-[#6B8F71]', badge: 'bg-[#6B8F71]/25 text-[#25422B]' },
];

const WIN_MESSAGES = [
  'Shipped! Pip looped across the board.',
  'Another milestone locked in Done!',
  'Clean execution — momentum is rising.',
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
    title: 'Design card layout & design tokens',
    description: 'Set up surface contrast, typography scale, and status badges.',
    type: 'feature',
    status: 'done',
    assignee: 'Rutuja Deshpande',
    dueDate: '2026-12-12',
    createdDate: '2026-12-08',
    context: `## Context\n**Background**\nSet up custom Tailwind tokens and Manrope/Inter typography hierarchy.\n\n**Constraints**\n- Maintain clear contrast across Daylight and Twilight modes\n\n**Tried so far**\n- Verified card legibility and badge contrast\n\n**Pick up**\nDesign tokens locked.`,
    contextTool: 'Gemini',
    contextUpdatedAt: '2026-12-12T14:30:00.000Z',
    handoffHistory: ['Rutuja Deshpande', 'Gemini'],
    decisions: ['Used weighted momentum scoring so in-progress work feels rewarding.'],
  },
  {
    id: 'task-2',
    title: 'Build task modal with localStorage persistence',
    description: 'Create, edit, and delete tasks with structured Markdown context.',
    type: 'feature',
    status: 'in-progress',
    assignee: 'GitHub Copilot',
    dueDate: '2026-12-14',
    createdDate: '2026-12-10',
    context: `## Context\n**Background**\nNeed a frosted modal to manage task fields, Decision Log, and prompt handoff notes.\n\n**Constraints**\n- Persist under vibeflow_tasks_v1 in localStorage\n\n**Tried so far**\n- Built form validation and Undo Delete recovery\n\n**Pick up**\nVerify quick handoff updates the lineage trail smoothly.`,
    contextTool: 'Cursor',
    contextUpdatedAt: '2026-12-13T10:10:00.000Z',
    handoffHistory: ['Rutuja Deshpande', 'Cursor', 'GitHub Copilot'],
    decisions: ['Added non-blocking Undo toast instead of harsh browser confirm alerts.'],
  },
  {
    id: 'task-3',
    title: 'Refine mobile responsiveness & keyboard flow',
    description: 'Ensure shortcuts (N, /, F) and Sprint Timeline work smoothly on laptops.',
    type: 'bug',
    status: 'review',
    assignee: 'Gemini',
    dueDate: '2026-12-13',
    createdDate: '2026-12-11',
    context: `## Context\n**Background**\nHeader controls wrapped awkwardly on narrower split screens.\n\n**Constraints**\n- Zero horizontal scroll on mobile or tablet\n\n**Tried so far**\n- Adjusted flex-wrap breakpoints and Active Focus banner\n\n**Pick up**\nFinal review on Twilight contrast.`,
    contextTool: 'Claude',
    contextUpdatedAt: '2026-12-13T11:25:00.000Z',
    handoffHistory: ['Gemini', 'Claude'],
    decisions: [],
  },
  {
    id: 'task-4',
    title: 'Prepare interactive case study walkthrough',
    description: 'Demonstrate Pip prompt coaching, Context Readiness meter, and Sprint Timeline.',
    type: 'feature',
    status: 'todo',
    assignee: 'DeepSite',
    dueDate: '2026-12-16',
    createdDate: '2026-12-13',
    context: DEFAULT_CONTEXT_TEMPLATE,
    contextTool: 'ChatGPT',
    contextUpdatedAt: '2026-12-13T12:00:00.000Z',
    handoffHistory: ['Rutuja Deshpande', 'DeepSite'],
    decisions: [],
  },
];

const TASKS_STORAGE_KEY = 'vibeflow_tasks_v1';
const ANCHORS_STORAGE_KEY = 'vibeflow_anchors_v1';

function getInitials(name) {
  return name
    .split(' ')
    .map((p) => p[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
}

function formatRelativeTime(isoString) {
  if (!isoString) return 'not saved';
  const diffMins = Math.max(0, Math.floor((Date.now() - new Date(isoString).getTime()) / 60000));
  if (diffMins < 1) return 'just now';
  if (diffMins < 60) return `${diffMins}m ago`;
  const diffHours = Math.floor(diffMins / 60);
  if (diffHours < 24) return `${diffHours}h ago`;
  return `${Math.floor(diffHours / 24)}d ago`;
}

function getContextScore(contextText = '') {
  const text = contextText.toLowerCase();
  let score = 0;
  if (text.includes('**background**') && !text.includes('what are we building or fixing')) score += 1;
  if (text.includes('**constraints**') && text.length > 140) score += 1;
  if (text.includes('**pick up**') && !text.includes('next step for the ai teammate')) score += 1;
  return score;
}

function getPipPromptCoachTip(contextText = '', tool = 'your AI') {
  const text = contextText.toLowerCase();
  const hasBg = text.includes('**background**') && !text.includes('what are we building or fixing');
  const hasConstraints = text.includes('**constraints**') && text.length > 140;
  const hasTried = text.includes('**tried so far**') && !text.includes('initial setup complete');
  const hasPickUp = text.includes('**pick up**') && !text.includes('next step for the ai teammate');

  if (!hasBg) return `Start with 1 line under Background so ${tool || 'your AI'} knows the goal.`;
  if (!hasConstraints) return `Nice background — add 1 constraint so ${tool || 'your AI'} doesn't guess.`;
  if (!hasTried) return `Add what you already tried so ${tool || 'your AI'} doesn't repeat steps.`;
  if (!hasPickUp) return `Finish with a clear 'Pick up' action for the next driver.`;
  return `Crisp & complete! Ready to fold and fly to ${tool || 'your AI'}.`;
}

function getDueState(task, isNight) {
  if (task.status === 'done') {
    return {
      label: 'Shipped ✓',
      badgeClass: isNight
        ? 'bg-[#6B8F71]/25 text-[#A8D5B0] border-[#6B8F71]/40'
        : 'bg-[#D8E8A8]/65 text-[#2C3614] border-[#B8CE7A]',
    };
  }
  if (!task.dueDate) {
    return {
      label: 'Flexible',
      badgeClass: isNight
        ? 'bg-white/10 text-gray-300 border-white/10'
        : 'bg-black/5 text-[#6D717C] border-black/10',
    };
  }
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const [y, m, d] = task.dueDate.split('-').map(Number);
  const due = new Date(y, m - 1, d);
  const diffDays = Math.round((due - today) / 86400000);

  if (diffDays < 0) {
    return {
      label: `Overdue · ${task.dueDate}`,
      badgeClass: 'bg-[#C25959]/20 text-[#E07A7A] border-[#C25959]/40',
    };
  }
  if (diffDays <= 1) {
    return {
      label: diffDays === 0 ? 'Due today' : 'Due tomorrow',
      badgeClass: isNight
        ? 'bg-[#D4A359]/25 text-[#F0C987] border-[#D4A359]/40'
        : 'bg-[#D4A359]/25 text-[#875B14] border-[#D4A359]/45',
    };
  }
  return {
    label: task.dueDate,
    badgeClass: isNight
      ? 'bg-[#B8BCE8]/20 text-[#C9CCF2] border-[#B8BCE8]/30'
      : 'bg-[#B8BCE8]/35 text-[#3B4080] border-[#9DA2DC]/50',
  };
}

function getNext7Days() {
  const days = [];
  const now = new Date();
  for (let i = 0; i < 7; i++) {
    const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + i);
    const iso = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    const label = d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
    days.push({ iso, label, isToday: i === 0 });
  }
  return days;
}

// Prominent Paper Plane / Origami Pip SVG
function PipPlaneSvg({ className = 'w-7 h-7' }) {
  return (
    <svg className={className} viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M28 4L4 15L13.5 18.5L28 4Z" fill="currentColor" fillOpacity="0.14" />
      <path d="M28 4L19 27L13.5 18.5" />
      <path d="M13.5 18.5V26L17.5 22.5" />
    </svg>
  );
}

function TypeBadge({ type, isNight }) {
  const isBug = type === 'bug';
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider border ${
        isBug
          ? isNight
            ? 'bg-[#C86D51]/20 text-[#F29D83] border-[#C86D51]/35'
            : 'bg-[#C86D51]/12 text-[#B35336] border-[#C86D51]/30'
          : isNight
          ? 'bg-[#4F7CAC]/25 text-[#9CC4EE] border-[#4F7CAC]/40'
          : 'bg-[#4F7CAC]/12 text-[#3B6591] border-[#4F7CAC]/30'
      }`}
    >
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

  const [viewMode, setViewMode] = useState('board'); // 'board' | 'timeline'
  const [atmosphere, setAtmosphere] = useState('daylight'); // 'daylight' | 'twilight'
  const [focusMode, setFocusMode] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTaskId, setEditingTaskId] = useState(null);
  const [toast, setToast] = useState(null);
  const [draggedTaskId, setDraggedTaskId] = useState(null);
  const [dragOverStage, setDragOverStage] = useState(null);
  const [filterAssignee, setFilterAssignee] = useState('ALL');
  const [filterType, setFilterType] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedId, setCopiedId] = useState(null);
  const [celebrateTaskId, setCelebrateTaskId] = useState(null);
  const [newDecision, setNewDecision] = useState('');

  // Full-Screen Flying Pip State
  const [pipFlight, setPipFlight] = useState(null); // { mode: 'soar' | 'victory', text: string }
  const [pipTipIndex, setPipTipIndex] = useState(0);

  // Generative Web Audio ('off' | 'chimes' | 'ambient')
  const [soundMode, setSoundMode] = useState('off');
  const audioCtxRef = useRef(null);
  const ambientNodesRef = useRef(null);
  const searchInputRef = useRef(null);

  const isNight = atmosphere === 'twilight';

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
    handoffHistory: [TEAM[0]],
    decisions: [],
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

  // Web Audio Synthesizer
  const ensureAudioContext = () => {
    if (!audioCtxRef.current) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) audioCtxRef.current = new AudioCtx();
    }
    if (audioCtxRef.current?.state === 'suspended') {
      audioCtxRef.current.resume();
    }
    return audioCtxRef.current;
  };

  const playChime = (type = 'handoff') => {
    if (soundMode === 'off') return;
    const ctx = ensureAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const notes = type === 'ship' ? [523.25, 659.25, 783.99, 1046.5] : [587.33, 880];
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + i * 0.08);
      gain.gain.setValueAtTime(0.0001, now + i * 0.08);
      gain.gain.exponentialRampToValueAtTime(0.045, now + i * 0.08 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.08 + 0.42);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + i * 0.08);
      osc.stop(now + i * 0.08 + 0.45);
    });
  };

  useEffect(() => {
    if (soundMode === 'ambient') {
      const ctx = ensureAudioContext();
      if (!ctx) return;
      const masterGain = ctx.createGain();
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(340, ctx.currentTime);
      masterGain.gain.setValueAtTime(0.0001, ctx.currentTime);
      masterGain.gain.exponentialRampToValueAtTime(0.028, ctx.currentTime + 1.2);

      const freqs = [174.61, 220.0, 261.63];
      const oscs = freqs.map((f) => {
        const osc = ctx.createOscillator();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(f, ctx.currentTime);
        osc.connect(filter);
        osc.start();
        return osc;
      });

      filter.connect(masterGain);
      masterGain.connect(ctx.destination);
      ambientNodesRef.current = { oscs, masterGain };

      return () => {
        try {
          oscs.forEach((o) => o.stop());
          masterGain.disconnect();
        } catch {}
      };
    } else if (ambientNodesRef.current) {
      try {
        ambientNodesRef.current.oscs.forEach((o) => o.stop());
        ambientNodesRef.current.masterGain.disconnect();
      } catch {}
      ambientNodesRef.current = null;
    }
  }, [soundMode]);

  // Launch Pip visibly across the entire screen!
  const launchPipAcrossBoard = (text, mode = 'soar') => {
    setPipFlight({ mode, text, key: Date.now() });
    playChime(mode === 'victory' ? 'ship' : 'handoff');
    setTimeout(() => {
      setPipFlight((curr) => (curr?.text === text ? null : curr));
    }, 1900);
  };

  const handleAskPip = () => {
    const lowContextTasks = tasks.filter(
      (t) => t.status !== 'done' && getContextScore(t.context) < 2
    );
    const urgentTasks = tasks.filter((t) => {
      if (t.status === 'done' || !t.dueDate) return false;
      const diff = (new Date(t.dueDate) - new Date()) / 86400000;
      return diff <= 1;
    });
    const unlinkedAnchors = anchors.filter((a) => !a.url || !a.url.trim());

    const insights = [
      lowContextTasks.length > 0
        ? `Pip tip: ${lowContextTasks.length} card${lowContextTasks.length > 1 ? 's' : ''} need richer prompt context!`
        : 'Pip says: All active cards have crisp prompt context!',
      urgentTasks.length > 0
        ? `Heads up: "${urgentTasks[0].title}" is due soon!`
        : 'No overdue deadlines — smooth sailing!',
      unlinkedAnchors.length > 0
        ? `${unlinkedAnchors.length} deliverable link${unlinkedAnchors.length > 1 ? 's' : ''} still open up top.`
        : 'All 4 Deliverable Anchor links are green!',
    ];

    const msg = insights[pipTipIndex % insights.length];
    setPipTipIndex((i) => i + 1);
    launchPipAcrossBoard(msg, 'soar');
  };

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e) => {
      const tag = e.target.tagName.toLowerCase();
      const isTyping = tag === 'input' || tag === 'textarea' || tag === 'select';

      if (e.key === 'Escape' && isModalOpen) {
        closeModal();
        return;
      }
      if (isTyping) return;

      if (e.key === 'n' || e.key === 'N') {
        e.preventDefault();
        openCreateModal('todo');
      } else if (e.key === '/') {
        e.preventDefault();
        searchInputRef.current?.focus();
      } else if (e.key === 'f' || e.key === 'F') {
        e.preventDefault();
        setFocusMode((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isModalOpen]);

  const showToast = (message, undoTask = null) => {
    setToast({ message, undoTask });
    setTimeout(() => {
      setToast((current) => (current?.message === message ? null : current));
    }, 4200);
  };

  const handleUndoDelete = () => {
    if (!toast?.undoTask) return;
    setTasks((prev) => [toast.undoTask, ...prev]);
    setToast(null);
  };

  const handleAnchorChange = (id, newUrl) => {
    setAnchors((prev) => prev.map((a) => (a.id === id ? { ...a, url: newUrl } : a)));
  };

  const buildPromptMarkdown = (taskObj) => {
    const decisionsBlock =
      taskObj.decisions && taskObj.decisions.length > 0
        ? ['', '### Decision Log', ...taskObj.decisions.map((d) => `- ${d}`)].join('\n')
        : '';

    return [
      `# Task: ${taskObj.title}`,
      `- **Type:** ${taskObj.type.toUpperCase()}`,
      `- **Status:** ${taskObj.status}`,
      `- **Driver:** ${taskObj.assignee}`,
      taskObj.contextTool ? `- **AI Tool:** ${taskObj.contextTool}` : null,
      '',
      '### Description',
      taskObj.description || 'No description provided.',
      decisionsBlock,
      '',
      taskObj.context || DEFAULT_CONTEXT_TEMPLATE,
    ]
      .filter((line) => line !== null && line !== '')
      .join('\n');
  };

  const handleCopyContext = async (e, taskObj, idKey = 'modal') => {
    if (e) e.stopPropagation();
    try {
      await navigator.clipboard.writeText(buildPromptMarkdown(taskObj));
      setCopiedId(idKey);
      setTimeout(() => setCopiedId(null), 1600);
      launchPipAcrossBoard(`Delivering context to ${taskObj.contextTool || 'your AI'}!`, 'soar');
      showToast('Context copied — paste straight into your AI chat!');
    } catch {
      showToast('Clipboard blocked by browser.');
    }
  };

  const openCreateModal = (defaultStage = 'todo') => {
    setEditingTaskId(null);
    setNewDecision('');
    setFormData({
      title: '',
      description: '',
      type: 'feature',
      status: defaultStage,
      assignee: TEAM[0],
      dueDate: new Date().toISOString().split('T')[0],
      context: DEFAULT_CONTEXT_TEMPLATE,
      contextTool: 'Claude',
      contextUpdatedAt: new Date().toISOString(),
      handoffHistory: [TEAM[0]],
      decisions: [],
    });
    setIsModalOpen(true);
  };

  const openEditModal = (task) => {
    setEditingTaskId(task.id);
    setNewDecision('');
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
      handoffHistory: task.handoffHistory || [task.assignee || TEAM[0]],
      decisions: task.decisions || [],
    });
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingTaskId(null);
  };

  const handleAddDecision = () => {
    if (!newDecision.trim()) return;
    setFormData((prev) => ({
      ...prev,
      decisions: [...(prev.decisions || []), newDecision.trim()],
    }));
    setNewDecision('');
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
          const prevTrail = t.handoffHistory || [t.assignee];
          const updatedTrail =
            prevTrail[prevTrail.length - 1] === formData.assignee
              ? prevTrail
              : [...prevTrail.slice(-2), formData.assignee];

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
            handoffHistory: updatedTrail,
            decisions: formData.decisions || [],
          };
        })
      );
      if (formData.status === 'done') {
        setCelebrateTaskId(editingTaskId);
        setTimeout(() => setCelebrateTaskId(null), 850);
        launchPipAcrossBoard('Shipped! Victory loop!', 'victory');
      }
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
        handoffHistory: [formData.assignee],
        decisions: formData.decisions || [],
      };
      setTasks((prev) => [newTask, ...prev]);
      launchPipAcrossBoard(`New task assigned to ${formData.assignee.split(' ')[0]}!`, 'soar');
    }
    closeModal();
  };

  const handleDeleteTask = () => {
    if (!editingTaskId) return;
    const deletedTask = tasks.find((t) => t.id === editingTaskId);
    setTasks((prev) => prev.filter((t) => t.id !== editingTaskId));
    closeModal();
    if (deletedTask) {
      showToast(`Removed "${deletedTask.title}"`, deletedTask);
    }
  };

  const handleQuickHandoff = (e, taskId, newAssignee) => {
    e.stopPropagation();
    setTasks((prev) =>
      prev.map((t) => {
        if (t.id !== taskId) return t;
        const prevTrail = t.handoffHistory || [t.assignee];
        const updatedTrail =
          prevTrail[prevTrail.length - 1] === newAssignee
            ? prevTrail
            : [...prevTrail.slice(-2), newAssignee];
        return { ...t, assignee: newAssignee, handoffHistory: updatedTrail };
      })
    );
    launchPipAcrossBoard(`Passing baton to ${newAssignee.split(' ')[0]}!`, 'soar');
    showToast(`Handed off to ${newAssignee}`);
  };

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
      if (targetStageId === 'done') {
        setCelebrateTaskId(draggedTaskId);
        setTimeout(() => setCelebrateTaskId(null), 850);
        const msg = WIN_MESSAGES[Math.floor(Math.random() * WIN_MESSAGES.length)];
        launchPipAcrossBoard(msg, 'victory');
        showToast(msg);
      } else {
        const label = STAGES.find((s) => s.id === targetStageId)?.label || targetStageId;
        playChime('handoff');
        showToast(`Moved to ${label}`);
      }
    }
    setDraggedTaskId(null);
    setDragOverStage(null);
  };

  const cycleSoundMode = () => {
    const order = ['off', 'chimes', 'ambient'];
    const next = order[(order.indexOf(soundMode) + 1) % order.length];
    setSoundMode(next);
    if (next !== 'off') {
      setTimeout(() => playChime('handoff'), 60);
    }
    showToast(
      next === 'off'
        ? 'Sound muted'
        : next === 'chimes'
        ? 'UI Chimes enabled'
        : 'Ambient Focus Pad enabled'
    );
  };

  const filteredTasks = tasks.filter((task) => {
    const matchesDriver = filterAssignee === 'ALL' || task.assignee === filterAssignee;
    const matchesType = filterType === 'ALL' || task.type === filterType;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      task.title.toLowerCase().includes(q) ||
      (task.description || '').toLowerCase().includes(q);
    return matchesDriver && matchesType && matchesSearch;
  });

  const completedCount = tasks.filter((t) => t.status === 'done').length;
  const weightedPoints = tasks.reduce((acc, t) => {
    if (t.status === 'done') return acc + 1;
    if (t.status === 'review') return acc + 0.7;
    if (t.status === 'in-progress') return acc + 0.4;
    return acc;
  }, 0);
  const momentumPct = tasks.length ? Math.round((weightedPoints / tasks.length) * 100) : 0;

  const spotlightTask =
    tasks.find((t) => t.status === 'in-progress') ||
    tasks.find((t) => t.status === 'review') ||
    tasks.find((t) => t.status === 'todo');

  const next7Days = getNext7Days();
  const glassClass = isNight ? 'glass-surface-night' : 'glass-surface-day';
  const cardClass = isNight ? 'task-card-night' : 'task-card-day';
  const mutedText = isNight ? 'text-gray-400' : 'text-[#6D717C]';
  const primaryText = isNight ? 'text-gray-100' : 'text-[#1E2025]';

  return (
    <div className={`${isNight ? 'theme-twilight' : 'theme-daylight'} min-h-screen font-body p-4 sm:p-6 md:p-8 transition-colors duration-300`}>
      {/* FULL-BOARD FLYING PIP OVERLAY */}
      {pipFlight && (
        <div
          key={pipFlight.key}
          className={pipFlight.mode === 'victory' ? 'animate-pip-victory' : 'animate-pip-soar'}
        >
          <div className="flex items-center gap-2.5 px-4 py-2 rounded-full bg-[#23252A] text-white shadow-2xl border border-white/20">
            <span className="w-8 h-8 rounded-full bg-[#D8E8A8] text-[#1E2025] flex items-center justify-center">
              <PipPlaneSvg className="w-5 h-5" />
            </span>
            <span className="text-xs font-semibold whitespace-nowrap">{pipFlight.text}</span>
          </div>
        </div>
      )}

      {/* Celebratory / Undo Toast */}
      {toast && (
        <div className="animate-toast fixed bottom-6 right-6 z-50 flex items-center gap-3 px-4 py-2.5 rounded-full bg-[#23252A] text-white text-xs font-medium shadow-xl border border-white/15">
          <span>{toast.message}</span>
          {toast.undoTask && (
            <button
              type="button"
              onClick={handleUndoDelete}
              className="px-2.5 py-0.5 rounded-full bg-[#D8E8A8] text-[#1E2025] font-bold hover:opacity-90 cursor-pointer"
            >
              Undo
            </button>
          )}
        </div>
      )}

      {/* Main Layout: Left Floating Sidebar + Workspace */}
      <div className="max-w-[1440px] mx-auto flex flex-col lg:flex-row gap-5">
        {/* LEFT FLOATING SIDEBAR RAIL */}
        <aside className="hidden lg:flex flex-col items-center justify-between py-3 w-16 shrink-0">
          {/* Top Brand Orb */}
          <button
            type="button"
            onClick={() => {
              setFilterAssignee('ALL');
              setFilterType('ALL');
              setSearchQuery('');
            }}
            title="Reset all filters"
            className={`w-11 h-11 rounded-full flex items-center justify-center shadow-sm hover:scale-105 transition-transform cursor-pointer ${
              isNight ? 'bg-white/10 border border-white/15' : 'bg-white/90 border border-white'
            }`}
          >
            <span className="w-5 h-5 rounded-full bg-gradient-to-tr from-[#23252A] via-[#6F75C9] to-[#D8E8A8]" />
          </button>

          {/* Center Navigation & Filter Dock */}
          <div className={`flex flex-col items-center gap-2 p-2 rounded-full ${glassClass}`}>
            <button
              type="button"
              onClick={() => setViewMode('board')}
              title="Kanban Board View"
              className={`w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold transition-all cursor-pointer ${
                viewMode === 'board'
                  ? 'bg-[#23252A] text-white shadow-sm'
                  : `${mutedText} hover:bg-black/5`
              }`}
            >
              ⊞
            </button>
            <button
              type="button"
              onClick={() => setViewMode('timeline')}
              title="7-Day Sprint Timeline"
              className={`w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold transition-all cursor-pointer ${
                viewMode === 'timeline'
                  ? 'bg-[#23252A] text-white shadow-sm'
                  : `${mutedText} hover:bg-black/5`
              }`}
            >
              📅
            </button>

            <div className={`w-6 h-px my-0.5 ${isNight ? 'bg-white/10' : 'bg-black/10'}`} />

            <button
              type="button"
              onClick={() => setFilterType(filterType === 'feature' ? 'ALL' : 'feature')}
              title="Filter Features"
              className={`w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold transition-all cursor-pointer ${
                filterType === 'feature'
                  ? 'bg-[#4F7CAC] text-white shadow-sm'
                  : `${mutedText} hover:bg-black/5`
              }`}
            >
              ✦
            </button>
            <button
              type="button"
              onClick={() => setFilterType(filterType === 'bug' ? 'ALL' : 'bug')}
              title="Filter Bugs"
              className={`w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold transition-all cursor-pointer ${
                filterType === 'bug'
                  ? 'bg-[#C86D51] text-white shadow-sm'
                  : `${mutedText} hover:bg-black/5`
              }`}
            >
              ⚑
            </button>

            <div className={`w-6 h-px my-0.5 ${isNight ? 'bg-white/10' : 'bg-black/10'}`} />

            <button
              type="button"
              onClick={() => setFocusMode((f) => !f)}
              title="Focus Mode (Shortcut: F)"
              className={`w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold transition-all cursor-pointer ${
                focusMode
                  ? 'bg-[#6B8F71] text-white shadow-sm'
                  : `${mutedText} hover:bg-black/5`
              }`}
            >
              ◎
            </button>
            <button
              type="button"
              onClick={cycleSoundMode}
              title={`Sound: ${soundMode} (Click to switch)`}
              className={`w-10 h-10 rounded-full flex items-center justify-center text-xs transition-all cursor-pointer ${
                soundMode !== 'off'
                  ? 'bg-[#23252A] text-white shadow-sm'
                  : `${mutedText} hover:bg-black/5`
              }`}
            >
              {soundMode === 'off' ? '🔇' : soundMode === 'chimes' ? '🔔' : '🎵'}
            </button>
            <button
              type="button"
              onClick={() => setAtmosphere(isNight ? 'daylight' : 'twilight')}
              title="Toggle Daylight / Twilight"
              className={`w-10 h-10 rounded-full flex items-center justify-center text-xs transition-all cursor-pointer ${mutedText} hover:bg-black/5`}
            >
              {isNight ? '☀' : '☾'}
            </button>
          </div>

          {/* Bottom Quick Add Button */}
          <button
            type="button"
            onClick={() => openCreateModal('todo')}
            title="New Task (Shortcut: N)"
            className="w-11 h-11 rounded-full bg-[#23252A] text-white text-lg font-bold flex items-center justify-center shadow-md hover:scale-105 transition-transform cursor-pointer"
          >
            +
          </button>
        </aside>

        {/* WORKSPACE MAIN COLUMN */}
        <div className="flex-1 min-w-0">
          {/* Clean Top Header with Prominent Pip Button */}
          <div className="flex flex-wrap items-center justify-between gap-3 mb-5 px-1">
            <div className="flex items-center gap-2.5">
              <span className={`text-lg font-bold font-heading tracking-tight ${primaryText}`}>
                VibeFlow
              </span>
              <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-medium ${isNight ? 'bg-white/10 text-gray-300' : 'bg-white/80 text-[#5A5E69]'}`}>
                Studio
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {/* Mobile/Tablet View & Sound Controls */}
              <div className={`lg:hidden inline-flex p-1 rounded-full text-xs ${isNight ? 'bg-white/10' : 'bg-white/75'}`}>
                <button
                  type="button"
                  onClick={() => setViewMode(viewMode === 'board' ? 'timeline' : 'board')}
                  className="px-3 py-1 rounded-full font-semibold cursor-pointer"
                >
                  {viewMode === 'board' ? 'Timeline' : 'Board'}
                </button>
                <button
                  type="button"
                  onClick={cycleSoundMode}
                  className="px-3 py-1 rounded-full font-semibold cursor-pointer"
                >
                  {soundMode === 'off' ? '🔇' : soundMode === 'chimes' ? '🔔' : '🎵'}
                </button>
                <button
                  type="button"
                  onClick={() => setAtmosphere(isNight ? 'daylight' : 'twilight')}
                  className="px-3 py-1 rounded-full font-semibold cursor-pointer"
                >
                  {isNight ? '☀' : '☾'}
                </button>
              </div>

              {/* PROMINENT INTERACTIVE PIP COMPANION PILL */}
              <button
                type="button"
                onClick={handleAskPip}
                title="Click Pip to launch a board check-in flight!"
                className={`group inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border shadow-sm transition-all hover:scale-105 active:scale-95 cursor-pointer ${
                  isNight
                    ? 'bg-[#B8BCE8]/20 border-[#B8BCE8]/40 text-white hover:bg-[#B8BCE8]/30'
                    : 'bg-white border-[#B8BCE8] text-[#1E2025] hover:bg-[#F5F6FC]'
                }`}
              >
                <span className="w-7 h-7 rounded-full bg-gradient-to-tr from-[#6F75C9] to-[#8EB03E] text-white flex items-center justify-center shadow-2xs">
                  <PipPlaneSvg className="w-4 h-4 animate-pip-float" />
                </span>
                <div className="text-left">
                  <div className="text-xs font-bold font-heading leading-none">
                    Pip · Click to Fly
                  </div>
                  <div className={`text-[10px] leading-tight mt-0.5 ${mutedText}`}>
                    Prompt &amp; Sprint Buddy
                  </div>
                </div>
              </button>

              <button
                type="button"
                onClick={() => openCreateModal('todo')}
                className="px-4 py-2 rounded-full bg-[#23252A] text-white text-xs font-semibold shadow-sm hover:opacity-90 cursor-pointer"
              >
                + New Task
              </button>
            </div>
          </div>

          {/* Hero Row: Greeting + Momentum Bar + Resume Spotlight */}
          <header className="grid grid-cols-1 lg:grid-cols-12 gap-4 mb-6">
            <div className={`${glassClass} lg:col-span-7 rounded-[26px] p-5 sm:p-6 flex flex-col justify-between gap-4`}>
              <div>
                <h1 className={`text-2xl sm:text-3xl font-bold font-heading tracking-tight ${primaryText}`}>
                  Ready to build, Rutuja?
                </h1>
                <p className={`text-xs sm:text-sm mt-1 ${mutedText}`}>
                  {completedCount} of {tasks.length} tasks shipped · {momentumPct}% sprint momentum
                </p>
              </div>

              <div>
                <div className="flex items-center justify-between text-[11px] font-medium mb-1.5">
                  <span className={mutedText}>Sprint Momentum</span>
                  <span className={`font-bold ${primaryText}`}>{momentumPct}%</span>
                </div>
                <div className={`w-full h-2.5 rounded-full overflow-hidden ${isNight ? 'bg-white/10' : 'bg-black/8'}`}>
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#6F75C9] via-[#6B8F71] to-[#9BB84C] transition-all duration-500 ease-out"
                    style={{ width: `${momentumPct}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Pick Up Next Spotlight */}
            <div className={`${glassClass} lg:col-span-5 rounded-[26px] p-5 sm:p-6 flex flex-col justify-between gap-3`}>
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#6B8F71]">
                  <span className="w-2 h-2 rounded-full bg-[#6B8F71] animate-pulse" />
                  Pick Up Next
                </span>
                {spotlightTask && (
                  <span className={`text-[11px] ${mutedText}`}>
                    Driver: {spotlightTask.assignee.split(' ')[0]}
                  </span>
                )}
              </div>

              {spotlightTask ? (
                <>
                  <div>
                    <h2 className={`text-base font-bold font-heading leading-snug ${primaryText}`}>
                      {spotlightTask.title}
                    </h2>
                    <p className={`text-xs mt-1 line-clamp-1 ${mutedText}`}>
                      {spotlightTask.description || 'Open card to review prompt context.'}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 pt-1">
                    <button
                      type="button"
                      onClick={(e) => handleCopyContext(e, spotlightTask, 'spotlight')}
                      className="px-3.5 py-1.5 rounded-full bg-[#23252A] text-white text-xs font-semibold hover:opacity-90 active:scale-95 transition-all cursor-pointer"
                    >
                      {copiedId === 'spotlight' ? '✓ Context Copied' : '⧉ Copy Context & Fly'}
                    </button>
                    <button
                      type="button"
                      onClick={() => openEditModal(spotlightTask)}
                      className={`px-3 py-1.5 rounded-full text-xs font-semibold cursor-pointer ${
                        isNight ? 'bg-white/10 text-gray-200 hover:bg-white/15' : 'bg-white text-[#1E2025] hover:bg-black/5'
                      }`}
                    >
                      Open
                    </button>
                  </div>
                </>
              ) : (
                <p className={`text-xs ${mutedText}`}>
                  All caught up! Add a new task to get started.
                </p>
              )}
            </div>
          </header>

          {/* Deliverable Anchor Board */}
          <section className={`${glassClass} rounded-[24px] p-4 sm:px-6 mb-6 transition-opacity duration-200 ${focusMode ? 'opacity-40' : ''}`}>
            <div className="flex items-center justify-between mb-3">
              <h2 className={`text-xs font-bold font-heading uppercase tracking-wider ${mutedText}`}>
                Deliverable Anchor Board
              </h2>
              <span className={`text-xs font-semibold ${primaryText}`}>
                {anchors.filter((a) => a.url && a.url.trim()).length} / 4 ready
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {anchors.map((anchor) => {
                const isLinked = Boolean(anchor.url && anchor.url.trim());
                return (
                  <div key={anchor.id} className={`${cardClass} rounded-2xl p-3 flex flex-col gap-1.5`}>
                    <div className="flex items-center justify-between">
                      <span className={`text-xs font-bold font-heading ${primaryText}`}>
                        {anchor.label}
                      </span>
                      <span
                        className={`w-2.5 h-2.5 rounded-full transition-all ${
                          isLinked ? 'bg-[#6B8F71] ring-4 ring-[#6B8F71]/20' : 'border border-gray-400'
                        }`}
                      />
                    </div>
                    <div className="flex items-center gap-1.5">
                      <input
                        type="url"
                        placeholder="Paste URL..."
                        value={anchor.url || ''}
                        onChange={(e) => handleAnchorChange(anchor.id, e.target.value)}
                        className={`w-full rounded-xl px-2.5 py-1 text-xs focus:outline-none ${
                          isNight
                            ? 'bg-white/5 border border-white/10 text-gray-100 focus:border-white/30'
                            : 'bg-[#F4F5F8] border border-black/8 text-[#1E2025] focus:bg-white focus:border-[#23252A]'
                        }`}
                      />
                      {isLinked && (
                        <a
                          href={anchor.url}
                          target="_blank"
                          rel="noreferrer"
                          className={`px-2 py-1 rounded-lg text-xs font-bold ${
                            isNight ? 'bg-white/10 text-white hover:bg-white/20' : 'bg-[#F4F5F8] text-[#1E2025] hover:bg-[#23252A] hover:text-white'
                          }`}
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

          {/* Driver Filter & Search Bar */}
          <section className="flex flex-wrap items-center justify-between gap-3 mb-5 px-1">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setFilterAssignee('ALL')}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold cursor-pointer transition-colors ${
                  filterAssignee === 'ALL'
                    ? 'bg-[#23252A] text-white'
                    : isNight
                    ? 'bg-white/10 text-gray-300 hover:bg-white/15'
                    : 'bg-white/80 text-[#5A5E69] hover:text-[#1E2025]'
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
                    type="button"
                    onClick={() => setFilterAssignee(isSelected ? 'ALL' : member)}
                    className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs cursor-pointer transition-colors ${
                      isSelected
                        ? 'bg-[#23252A] text-white'
                        : isNight
                        ? 'bg-white/10 text-gray-200 hover:bg-white/15'
                        : 'bg-white/80 text-[#1E2025] hover:bg-white'
                    }`}
                  >
                    <span className="w-5 h-5 rounded-full bg-[#B8BCE8]/45 text-[10px] font-bold flex items-center justify-center">
                      {getInitials(member)}
                    </span>
                    <span className="font-semibold">{member}</span>
                    <span className="text-[11px] opacity-75">({activeCount})</span>
                  </button>
                );
              })}
            </div>

            <input
              ref={searchInputRef}
              type="search"
              placeholder="Search (press /)"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={`w-44 sm:w-56 rounded-full px-3.5 py-1.5 text-xs focus:outline-none ${
                isNight
                  ? 'bg-white/10 border border-white/10 text-gray-100 placeholder:text-gray-400 focus:border-white/30'
                  : 'bg-white/85 border border-black/10 text-[#1E2025] placeholder:text-[#8A8E99] focus:bg-white focus:border-[#23252A]'
              }`}
            />
          </section>

          {/* VIEW 1: 4-COLUMN BOARD */}
          {viewMode === 'board' ? (
            <main className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
              {STAGES.map((stage) => {
                const columnTasks = filteredTasks.filter((task) => task.status === stage.id);
                const isDropTarget = dragOverStage === stage.id;
                const isDimmedInFocus = focusMode && stage.id !== 'in-progress';

                return (
                  <section
                    key={stage.id}
                    onDragOver={(e) => handleDragOver(e, stage.id)}
                    onDragLeave={() => setDragOverStage(null)}
                    onDrop={(e) => handleDrop(e, stage.id)}
                    className={`${glassClass} flex flex-col rounded-[26px] p-4 min-h-[480px] transition-all duration-200 ${
                      isDropTarget ? 'ring-2 ring-[#6B8F71] scale-[1.01]' : ''
                    } ${isDimmedInFocus ? 'opacity-35' : ''}`}
                  >
                    <div className="flex items-center justify-between mb-4 px-1">
                      <div className="flex items-center gap-2">
                        <span className={`w-2.5 h-2.5 rounded-full ${stage.dot}`} />
                        <h2 className={`text-sm font-bold font-heading ${primaryText}`}>
                          {stage.label}
                        </h2>
                        <span className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${stage.badge}`}>
                          {columnTasks.length}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => openCreateModal(stage.id)}
                        className={`w-7 h-7 rounded-full text-sm font-bold flex items-center justify-center transition-colors cursor-pointer ${
                          isNight
                            ? 'bg-white/10 text-gray-200 hover:bg-white hover:text-[#1E2025]'
                            : 'bg-white text-[#1E2025] hover:bg-[#23252A] hover:text-white'
                        }`}
                      >
                        +
                      </button>
                    </div>

                    <div className="flex flex-col gap-3 flex-1">
                      {columnTasks.length === 0 ? (
                        <div className={`flex-1 flex items-center justify-center rounded-2xl border border-dashed p-4 text-center text-xs ${
                          isNight ? 'border-white/15 text-gray-400' : 'border-black/15 bg-white/35 text-[#6D717C]'
                        }`}>
                          Clear lane. Ready when you are.
                        </div>
                      ) : (
                        columnTasks.map((task) => {
                          const dueInfo = getDueState(task, isNight);
                          const contextScore = getContextScore(task.context);
                          const isCopied = copiedId === task.id;
                          const isCelebrating = celebrateTaskId === task.id;
                          const trail = task.handoffHistory || [task.assignee];

                          return (
                            <article
                              key={task.id}
                              draggable
                              onDragStart={(e) => handleDragStart(e, task.id)}
                              onDragEnd={() => setDraggedTaskId(null)}
                              onClick={() => openEditModal(task)}
                              className={`${cardClass} rounded-[20px] p-4 cursor-grab active:cursor-grabbing ${
                                draggedTaskId === task.id ? 'opacity-45 rotate-1' : ''
                              } ${isCelebrating ? 'animate-celebrate ring-2 ring-[#6B8F71]' : ''}`}
                            >
                              <div className="flex items-center justify-between gap-2 mb-2">
                                <TypeBadge type={task.type} isNight={isNight} />
                                <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full border ${dueInfo.badgeClass}`}>
                                  {dueInfo.label}
                                </span>
                              </div>

                              <h3 className={`text-sm font-bold font-heading mb-1 leading-snug ${primaryText}`}>
                                {task.title}
                              </h3>

                              {task.description && (
                                <p className={`text-xs mb-3 line-clamp-2 ${mutedText}`}>
                                  {task.description}
                                </p>
                              )}

                              {/* Context Readiness Meter + Copy Action */}
                              <div className="mb-3 flex items-center justify-between gap-2">
                                <button
                                  type="button"
                                  onClick={(e) => handleCopyContext(e, task, task.id)}
                                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium transition-colors cursor-pointer ${
                                    isCopied
                                      ? 'bg-[#D8E8A8] text-[#1E2025] font-semibold'
                                      : isNight
                                      ? 'bg-white/10 text-gray-200 hover:bg-white hover:text-[#1E2025]'
                                      : 'bg-[#F3F4F8] text-[#1E2025] hover:bg-[#23252A] hover:text-white'
                                  }`}
                                >
                                  <span>{isCopied ? '✓' : '⧉'}</span>
                                  <span>{isCopied ? 'Copied' : 'Copy Context'}</span>
                                </button>

                                <div
                                  title={`Prompt readiness: ${contextScore}/3 sections filled`}
                                  className="flex items-center gap-1"
                                >
                                  {[1, 2, 3].map((bar) => (
                                    <span
                                      key={bar}
                                      className={`w-3 h-1.5 rounded-full transition-colors ${
                                        bar <= contextScore
                                          ? 'bg-[#6B8F71]'
                                          : isNight
                                          ? 'bg-white/15'
                                          : 'bg-black/10'
                                      }`}
                                    />
                                  ))}
                                </div>
                              </div>

                              {trail.length > 1 && (
                                <div className={`mb-2.5 text-[10px] truncate ${mutedText}`}>
                                  Trail: {trail.map((n) => n.split(' ')[0]).join(' → ')}
                                </div>
                              )}

                              <div
                                onClick={(e) => e.stopPropagation()}
                                className={`pt-2.5 border-t flex items-center justify-between gap-2 ${
                                  isNight ? 'border-white/10' : 'border-black/5'
                                }`}
                              >
                                <div className="flex items-center gap-2 min-w-0">
                                  <span className="w-6 h-6 shrink-0 rounded-full bg-[#23252A] text-white text-[10px] font-bold flex items-center justify-center">
                                    {getInitials(task.assignee)}
                                  </span>
                                  <span className={`text-xs font-medium truncate ${primaryText}`}>
                                    {task.assignee}
                                  </span>
                                </div>

                                <select
                                  aria-label="Hand off task"
                                  value={task.assignee}
                                  onChange={(e) => handleQuickHandoff(e, task.id, e.target.value)}
                                  className={`text-[11px] rounded-full px-2 py-1 focus:outline-none cursor-pointer ${
                                    isNight
                                      ? 'bg-white/10 text-gray-300 hover:text-white'
                                      : 'bg-[#F3F4F8] text-[#5A5E69] hover:text-[#1E2025]'
                                  }`}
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
          ) : (
            /* VIEW 2: 7-DAY SPRINT TIMELINE */
            <main className={`${glassClass} rounded-[26px] p-5 overflow-x-auto`}>
              <div className="min-w-[880px]">
                <div className={`grid grid-cols-7 gap-3 pb-3 mb-4 border-b ${isNight ? 'border-white/10' : 'border-black/10'}`}>
                  {next7Days.map((day) => (
                    <div
                      key={day.iso}
                      className={`px-3 py-2 rounded-xl text-xs font-bold font-heading ${
                        day.isToday
                          ? 'bg-[#23252A] text-white'
                          : isNight
                          ? 'bg-white/10 text-gray-200'
                          : 'bg-white/75 text-[#1E2025]'
                      }`}
                    >
                      {day.label} {day.isToday ? '· Today' : ''}
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-7 gap-3 min-h-[360px]">
                  {next7Days.map((day) => {
                    const dayTasks = filteredTasks.filter((t) => t.dueDate === day.iso);
                    return (
                      <div
                        key={day.iso}
                        className={`flex flex-col gap-2.5 rounded-2xl p-2.5 ${
                          isNight ? 'bg-white/5' : 'bg-white/40'
                        }`}
                      >
                        {dayTasks.length === 0 ? (
                          <span className={`text-[11px] text-center py-6 ${mutedText}`}>
                            Open day
                          </span>
                        ) : (
                          dayTasks.map((task) => (
                            <div
                              key={task.id}
                              onClick={() => openEditModal(task)}
                              className={`${cardClass} rounded-xl p-3 cursor-pointer`}
                            >
                              <div className="flex items-center justify-between gap-1 mb-1.5">
                                <TypeBadge type={task.type} isNight={isNight} />
                                <span className={`text-[10px] font-semibold uppercase ${mutedText}`}>
                                  {task.status}
                                </span>
                              </div>
                              <div className={`text-xs font-bold font-heading mb-1.5 ${primaryText}`}>
                                {task.title}
                              </div>
                              <div className={`text-[11px] ${mutedText}`}>
                                {task.assignee}
                              </div>
                            </div>
                          ))
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </main>
          )}
        </div>
      </div>

      {/* Edit / Create Task Modal with Live Pip Prompt Coach */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 backdrop-blur-xs p-4 overflow-y-auto">
          <div className={`w-full max-w-2xl rounded-[26px] border shadow-2xl p-6 my-8 ${
            isNight ? 'bg-[#22252E] border-white/15 text-gray-100' : 'bg-white border-black/10 text-[#1E2025]'
          }`}>
            <div className={`flex items-center justify-between pb-3 mb-4 border-b ${isNight ? 'border-white/10' : 'border-black/10'}`}>
              <div className="flex items-center gap-2.5">
                <h2 className="text-lg font-bold font-heading">
                  {editingTaskId ? 'Edit Task' : 'New Task'}
                </h2>
                <TypeBadge type={formData.type} isNight={isNight} />
              </div>
              <button
                type="button"
                onClick={closeModal}
                className={`w-8 h-8 rounded-full text-xs flex items-center justify-center cursor-pointer ${
                  isNight ? 'bg-white/10 text-gray-300 hover:text-white' : 'bg-[#F3F4F8] text-[#5A5E69] hover:text-[#1E2025]'
                }`}
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSaveTask} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold mb-1">Title *</label>
                <input
                  type="text"
                  required
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className={`w-full rounded-xl px-3 py-2 text-sm focus:outline-none ${
                    isNight ? 'bg-white/10 border border-white/10 text-white' : 'bg-[#F4F5F8] border border-black/10 text-[#1E2025] focus:bg-white'
                  }`}
                />
              </div>

              <div>
                <label className="block text-xs font-semibold mb-1">Description</label>
                <textarea
                  rows={2}
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className={`w-full rounded-xl px-3 py-2 text-sm focus:outline-none ${
                    isNight ? 'bg-white/10 border border-white/10 text-white' : 'bg-[#F4F5F8] border border-black/10 text-[#1E2025] focus:bg-white'
                  }`}
                />
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div>
                  <label className="block text-xs font-semibold mb-1">Type</label>
                  <select
                    value={formData.type}
                    onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                    className={`w-full rounded-xl px-2.5 py-2 text-xs ${
                      isNight ? 'bg-white/10 border border-white/10 text-white' : 'bg-[#F4F5F8] border border-black/10 text-[#1E2025]'
                    }`}
                  >
                    <option value="feature">Feature</option>
                    <option value="bug">Bug</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold mb-1">Stage</label>
                  <select
                    value={formData.status}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                    className={`w-full rounded-xl px-2.5 py-2 text-xs ${
                      isNight ? 'bg-white/10 border border-white/10 text-white' : 'bg-[#F4F5F8] border border-black/10 text-[#1E2025]'
                    }`}
                  >
                    {STAGES.map((s) => (
                      <option key={s.id} value={s.id}>{s.label}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold mb-1">Driver</label>
                  <select
                    value={formData.assignee}
                    onChange={(e) => setFormData({ ...formData, assignee: e.target.value })}
                    className={`w-full rounded-xl px-2.5 py-2 text-xs ${
                      isNight ? 'bg-white/10 border border-white/10 text-white' : 'bg-[#F4F5F8] border border-black/10 text-[#1E2025]'
                    }`}
                  >
                    {TEAM.map((m) => (
                      <option key={m} value={m}>{m}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold mb-1">Due Date</label>
                  <input
                    type="date"
                    value={formData.dueDate}
                    onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
                    className={`w-full rounded-xl px-2.5 py-2 text-xs ${
                      isNight ? 'bg-white/10 border border-white/10 text-white' : 'bg-[#F4F5F8] border border-black/10 text-[#1E2025]'
                    }`}
                  />
                </div>
              </div>

              {/* Decision Log */}
              <div className={`pt-2 border-t ${isNight ? 'border-white/10' : 'border-black/10'}`}>
                <label className="block text-xs font-semibold mb-1.5">
                  Decision Log (Why we pivoted / trade-offs)
                </label>
                <div className="flex gap-2 mb-2">
                  <input
                    type="text"
                    placeholder="e.g., Added left sidebar dock to keep the workspace uncluttered..."
                    value={newDecision}
                    onChange={(e) => setNewDecision(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        handleAddDecision();
                      }
                    }}
                    className={`flex-1 rounded-xl px-3 py-1.5 text-xs focus:outline-none ${
                      isNight ? 'bg-white/10 border border-white/10 text-white' : 'bg-[#F4F5F8] border border-black/10 text-[#1E2025] focus:bg-white'
                    }`}
                  />
                  <button
                    type="button"
                    onClick={handleAddDecision}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold cursor-pointer ${
                      isNight ? 'bg-white/15 text-white hover:bg-white/25' : 'bg-[#F3F4F8] text-[#1E2025] hover:bg-[#23252A] hover:text-white'
                    }`}
                  >
                    + Log
                  </button>
                </div>
                {formData.decisions && formData.decisions.length > 0 && (
                  <ul className={`space-y-1 text-xs rounded-xl p-2.5 ${isNight ? 'bg-white/5 text-gray-300' : 'bg-[#F8F9FB] text-[#5A5E69]'}`}>
                    {formData.decisions.map((item, idx) => (
                      <li key={idx}>• {item}</li>
                    ))}
                  </ul>
                )}
              </div>

              {/* Prompt Context + Live Pip Coach Tip */}
              <div className={`pt-2 border-t ${isNight ? 'border-white/10' : 'border-black/10'}`}>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <div className="flex items-center gap-2">
                    <label className="text-xs font-semibold">Prompt Context (Markdown)</label>
                    <span className={`text-[11px] ${mutedText}`}>
                      · updated {formatRelativeTime(formData.contextUpdatedAt)}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleCopyContext(null, formData, 'modal')}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#23252A] text-white text-xs font-semibold cursor-pointer"
                  >
                    <span>{copiedId === 'modal' ? '✓' : '⧉'}</span>
                    <span>{copiedId === 'modal' ? 'Copied' : 'Copy Context'}</span>
                  </button>
                </div>

                {/* Live Pip Coaching Tip Banner */}
                <div className={`mb-2 flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs border ${
                  isNight
                    ? 'bg-[#B8BCE8]/15 border-[#B8BCE8]/30 text-[#D8DAF7]'
                    : 'bg-[#F3F4FA] border-[#B8BCE8]/60 text-[#3B4080]'
                }`}>
                  <PipPlaneSvg className="w-4 h-4 shrink-0" />
                  <span>
                    <strong>Pip:</strong> {getPipPromptCoachTip(formData.context, formData.contextTool)}
                  </span>
                </div>

                <textarea
                  rows={5}
                  value={formData.context}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      context: e.target.value,
                      contextUpdatedAt: new Date().toISOString(),
                    })
                  }
                  className={`w-full rounded-xl px-3 py-2 text-xs leading-relaxed focus:outline-none ${
                    isNight ? 'bg-white/10 border border-white/10 text-white' : 'bg-[#F4F5F8] border border-black/10 text-[#1E2025] focus:bg-white'
                  }`}
                />

                <div className="mt-2 flex items-center justify-between gap-3">
                  <label className={`text-xs ${mutedText}`}>AI Tool:</label>
                  <select
                    value={formData.contextTool || ''}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        contextTool: e.target.value,
                        contextUpdatedAt: new Date().toISOString(),
                      })
                    }
                    className={`w-44 rounded-xl px-2.5 py-1.5 text-xs ${
                      isNight ? 'bg-white/10 border border-white/10 text-white' : 'bg-[#F4F5F8] border border-black/10 text-[#1E2025]'
                    }`}
                  >
                    <option value="">None</option>
                    {AI_TOOLS.map((tool) => (
                      <option key={tool} value={tool}>{tool}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className={`pt-4 border-t flex items-center justify-between ${isNight ? 'border-white/10' : 'border-black/10'}`}>
                {editingTaskId ? (
                  <button
                    type="button"
                    onClick={handleDeleteTask}
                    className="px-3.5 py-2 rounded-full text-xs font-semibold text-[#C25959] hover:bg-[#C25959]/10 cursor-pointer"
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
                    className={`px-4 py-2 rounded-full text-xs font-semibold cursor-pointer ${
                      isNight ? 'bg-white/10 text-gray-200' : 'bg-[#F3F4F8] text-[#1E2025]'
                    }`}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-full bg-[#23252A] text-white text-xs font-semibold hover:bg-[#141518] cursor-pointer"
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