import React, { useState, useEffect, useRef } from 'react';

const TEAM = ['Rutuja Deshpande', 'Gemini', 'GitHub Copilot', 'DeepSite'];
const AI_TOOLS = ['Claude', 'ChatGPT', 'Cursor', 'Lovable', 'Replit', 'Other'];

const STAGES = [
  { id: 'todo', label: 'To Do', dot: 'bg-[#8EB03E]', badge: 'bg-[#D8E8A8]/65 text-[#2C3614]' },
  { id: 'in-progress', label: 'In Progress', dot: 'bg-[#6F75C9]', badge: 'bg-[#B8BCE8]/55 text-[#2E336B]' },
  { id: 'review', label: 'Review', dot: 'bg-[#C49A3B]', badge: 'bg-[#E9D7A5]/65 text-[#5C4410]' },
  { id: 'done', label: 'Done', dot: 'bg-[#6B8F71]', badge: 'bg-[#6B8F71]/25 text-[#25422B]' },
];

const WIN_MESSAGES = [
  'Shipped! Milestone moved to Done.',
  'Clean execution — sprint momentum updated.',
  'Task completed and locked in Done.',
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

function getOffsetDateIso(daysFromToday) {
  const now = new Date();
  const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + daysFromToday);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

const INITIAL_ANCHORS = [
  { id: 'presentation', label: 'Presentation', url: 'https://www.figma.com' },
  { id: 'demo', label: 'Live Demo', url: 'https://vibecoding-project-tracker-five-cyan.vercel.app' },
  { id: 'report', label: 'UX Case Study', url: '' },
  { id: 'documentation', label: 'GitHub Repo', url: 'https://github.com/rutu6404-ctrl/vibecoding-project-tracker' },
];

function buildInitialTasks() {
  return [
    {
      id: 'task-1',
      title: 'Establish semantic color & typography tokens',
      description: 'Define WCAG-compliant daylight/twilight surfaces and Manrope/Inter hierarchy.',
      type: 'feature',
      status: 'done',
      assignee: 'Rutuja Deshpande',
      dueDate: getOffsetDateIso(-1),
      createdDate: getOffsetDateIso(-4),
      context: `## Context\n**Background**\nSet up semantic Tailwind color tokens and Manrope/Inter typography.\n\n**Constraints**\n- Maintain >= 4.5:1 text contrast across Daylight and Twilight modes\n\n**Tried so far**\n- Verified card legibility and badge contrast\n\n**Pick up**\nDesign tokens locked and verified.`,
      contextTool: 'Gemini',
      contextUpdatedAt: new Date(Date.now() - 86400000).toISOString(),
      handoffHistory: ['Rutuja Deshpande', 'Gemini'],
      decisions: ['Used weighted momentum scoring so in-progress work reflects real progress.'],
    },
    {
      id: 'task-2',
      title: 'Implement Deliverable Anchor Board with live status dots',
      description: 'Pin Presentation, Demo, Case Study, and Repo URLs with instant validation.',
      type: 'feature',
      status: 'done',
      assignee: 'Gemini',
      dueDate: getOffsetDateIso(0),
      createdDate: getOffsetDateIso(-3),
      context: `## Context\n**Background**\nSubmission links often get buried in chat threads.\n\n**Constraints**\n- Persist URLs in localStorage and indicate readiness visually\n\n**Tried so far**\n- Added green status rings and one-click external launch buttons\n\n**Pick up**\nCompleted and verified.`,
      contextTool: 'Claude',
      contextUpdatedAt: new Date(Date.now() - 43200000).toISOString(),
      handoffHistory: ['Rutuja Deshpande', 'Gemini'],
      decisions: ['Placed Anchor Board above the Kanban lanes for constant submission visibility.'],
    },
    {
      id: 'task-3',
      title: 'Build structured Markdown context & Copy handoff flow',
      description: 'Format task background, constraints, and decision log for one-click AI pasting.',
      type: 'feature',
      status: 'in-progress',
      assignee: 'GitHub Copilot',
      dueDate: getOffsetDateIso(0),
      createdDate: getOffsetDateIso(-2),
      context: `## Context\n**Background**\nSwitching between Cursor, Claude, and Gemini causes prompt context loss.\n\n**Constraints**\n- Format output as clean Markdown with zero manual editing required\n\n**Tried so far**\n- Built Context Readiness meter (3-segment bar) and one-click clipboard copy\n\n**Pick up**\nVerify Decision Log entries append cleanly to copied Markdown.`,
      contextTool: 'Cursor',
      contextUpdatedAt: new Date(Date.now() - 7200000).toISOString(),
      handoffHistory: ['Rutuja Deshpande', 'Cursor', 'GitHub Copilot'],
      decisions: ['Added 3-bar Context Readiness indicator to prevent incomplete AI handoffs.'],
    },
    {
      id: 'task-4',
      title: 'Add 7-Day Sprint Timeline dual-lens view',
      description: 'Allow switching between execution stages (Board) and chronological due dates.',
      type: 'feature',
      status: 'in-progress',
      assignee: 'Rutuja Deshpande',
      dueDate: getOffsetDateIso(1),
      createdDate: getOffsetDateIso(-2),
      context: `## Context\n**Background**\nProduct teams need both status columns and deadline visibility.\n\n**Constraints**\n- Reuse single task state without duplicating data\n\n**Tried so far**\n- Built 7-day horizontal grid mapped by ISO due date\n\n**Pick up**\nTest clicking timeline cards to open the edit drawer.`,
      contextTool: 'Claude',
      contextUpdatedAt: new Date(Date.now() - 3600000).toISOString(),
      handoffHistory: ['Rutuja Deshpande'],
      decisions: ['Kept timeline scoped to 7 days rather than a cluttered 30-day grid.'],
    },
    {
      id: 'task-5',
      title: 'Add expandable sidebar navigation with clear section titles',
      description: 'Support both labeled expanded mode and compact collapsed icon mode.',
      type: 'bug',
      status: 'review',
      assignee: 'Gemini',
      dueDate: getOffsetDateIso(1),
      createdDate: getOffsetDateIso(-1),
      context: `## Context\n**Background**\nUsers want clear section headings in the sidebar plus the option to collapse it for more board space.\n\n**Constraints**\n- Keep section titles legible and provide tooltips when collapsed\n\n**Tried so far**\n- Built smooth width transition with collapse/expand toggle button\n\n**Pick up**\nVerify responsive behavior on laptop screens.`,
      contextTool: 'Claude',
      contextUpdatedAt: new Date(Date.now() - 1800000).toISOString(),
      handoffHistory: ['Rutuja Deshpande', 'Gemini'],
      decisions: ['Added collapsible toggle so users get both discoverability and screen space.'],
    },
    {
      id: 'task-6',
      title: 'Prevent accidental task deletion with Undo recovery',
      description: 'Replace blocking browser confirm() alerts with a 4-second Undo toast.',
      type: 'bug',
      status: 'review',
      assignee: 'DeepSite',
      dueDate: getOffsetDateIso(2),
      createdDate: getOffsetDateIso(-1),
      context: `## Context\n**Background**\nNative confirm dialogs interrupt flow and feel dated.\n\n**Constraints**\n- Restore full task object including handoff history if Undo is clicked\n\n**Tried so far**\n- Implemented state snapshot recovery in toast notification\n\n**Pick up**\nConfirm toast auto-dismisses cleanly after 4.2 seconds.`,
      contextTool: 'ChatGPT',
      contextUpdatedAt: new Date(Date.now() - 900000).toISOString(),
      handoffHistory: ['DeepSite', 'Rutuja Deshpande'],
      decisions: [],
    },
    {
      id: 'task-7',
      title: 'Prepare SAP Business Suite UX portfolio walkthrough',
      description: 'Structure 3-part UX rationale: user pain, trade-offs, and live interaction demo.',
      type: 'feature',
      status: 'todo',
      assignee: 'Rutuja Deshpande',
      dueDate: getOffsetDateIso(3),
      createdDate: getOffsetDateIso(0),
      context: DEFAULT_CONTEXT_TEMPLATE,
      contextTool: 'Claude',
      contextUpdatedAt: new Date().toISOString(),
      handoffHistory: ['Rutuja Deshpande'],
      decisions: [],
    },
    {
      id: 'task-8',
      title: 'Audit keyboard shortcuts & reduced-motion accessibility',
      description: 'Verify N, /, F, and Esc shortcuts plus prefers-reduced-motion compliance.',
      type: 'feature',
      status: 'todo',
      assignee: 'GitHub Copilot',
      dueDate: getOffsetDateIso(4),
      createdDate: getOffsetDateIso(0),
      context: `## Context\n**Background**\nEnterprise tools require full keyboard operability and motion sensitivity.\n\n**Constraints**\n- Disable shortcuts when typing inside inputs or textareas\n\n**Tried so far**\n- Added tag-name guard on global keydown listener\n\n**Pick up**\nTest all shortcuts across Chrome and Safari.`,
      contextTool: 'Cursor',
      contextUpdatedAt: new Date().toISOString(),
      handoffHistory: ['GitHub Copilot'],
      decisions: [],
    },
  ];
}

const TASKS_STORAGE_KEY = 'vibeflow_tasks_v4';
const ANCHORS_STORAGE_KEY = 'vibeflow_anchors_v4';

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

  if (!hasBg) return `Add 1 sentence under Background so ${tool || 'your AI'} knows the goal.`;
  if (!hasConstraints) return `Good start — add 1 constraint so ${tool || 'your AI'} avoids guesswork.`;
  if (!hasTried) return `Note what you already tried so ${tool || 'your AI'} doesn't repeat steps.`;
  if (!hasPickUp) return `Finish with a clear 'Pick up' action for the next driver.`;
  return `Prompt readiness 3/3 — ready to copy to ${tool || 'your AI'}.`;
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
      label: 'No deadline',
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

// Cuter Faceted Two-Tone Origami Bird SVG (Sweet proportions, crest, eye dot & rosy cheek)
function PipOrigamiBird({ className = 'w-8 h-8', flapping = false }) {
  return (
    <svg
      className={className}
      viewBox="0 0 64 64"
      fill="none"
      stroke="#23252A"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* Back Wing (Soft Ice Blue) */}
      <polygon points="36,35 55,32 45,43" fill="#B5E3FA" />
      {/* Tail Feather (Cerulean Blue) */}
      <polygon points="27,42 45,56 50,51 34,37" fill="#1890C4" />
      {/* Cute Folded Crest Feather */}
      <polygon points="16,12 20,6 23,13" fill="#B5E3FA" />
      {/* Sweet Rounded Origami Head & Beak */}
      <polygon points="6,19 12,12 22,12 23,21 13,22" fill="#9FD8F7" />
      {/* Tiny Cute Beak Tip */}
      <polygon points="4,20 9,17 9,22" fill="#F4A261" />
      {/* Cozy Origami Chest & Body */}
      <polygon points="13,22 23,21 29,31 18,38" fill="#1890C4" />
      {/* Lower Belly Facet */}
      <polygon points="18,38 29,31 35,38 27,43" fill="#1176A3" />
      {/* Cute Eye Dot & Rosy Cheek */}
      <circle cx="15.5" cy="16.5" r="1.7" fill="#23252A" stroke="none" />
      <circle cx="18.5" cy="19.2" r="2.1" fill="#F4978E" stroke="none" opacity="0.85" />
      {/* Front Folded Wing Group (Flaps gently in flight) */}
      <g className={flapping ? 'animate-pip-wing' : ''}>
        <polygon points="19,35 38,20 43,35 34,36" fill="#A6DDF8" />
        <polygon points="38,20 56,22 48,35 43,35" fill="#1890C4" />
      </g>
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
      return saved ? JSON.parse(saved) : buildInitialTasks();
    } catch {
      return buildInitialTasks();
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

  const [sidebarExpanded, setSidebarExpanded] = useState(true);
  const [viewMode, setViewMode] = useState('board');
  const [atmosphere, setAtmosphere] = useState('daylight');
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

  // Pure Origami Bird Flight State (NO text box attached)
  const [pipFlight, setPipFlight] = useState(null);

  // Cute Bird Voice & Ambient Audio ('off' | 'bird' | 'ambient')
  const [soundMode, setSoundMode] = useState('bird');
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

  // Cute Synthesized Bird Chirp / Happy Songbird Melody
  const playBirdVoice = (type = 'chirp') => {
    if (soundMode === 'off') return;
    const ctx = ensureAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;

    if (type === 'victory') {
      // Happy 4-chirp celebratory songbird melody
      const chirps = [
        { start: 0.0, f1: 1450, f2: 2150, dur: 0.11 },
        { start: 0.13, f1: 1650, f2: 2450, dur: 0.11 },
        { start: 0.27, f1: 1900, f2: 2800, dur: 0.13 },
        { start: 0.43, f1: 2200, f2: 3100, dur: 0.18 },
      ];
      chirps.forEach((c) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(c.f1, now + c.start);
        osc.frequency.exponentialRampToValueAtTime(c.f2, now + c.start + c.dur * 0.7);
        osc.frequency.exponentialRampToValueAtTime(c.f1 * 1.1, now + c.start + c.dur);

        gain.gain.setValueAtTime(0.0001, now + c.start);
        gain.gain.exponentialRampToValueAtTime(0.055, now + c.start + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + c.start + c.dur);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + c.start);
        osc.stop(now + c.start + c.dur + 0.02);
      });
    } else {
      // Cute double "tweet-tweet!" chirp
      const tweets = [
        { start: 0.0, f1: 1550, f2: 2350, dur: 0.095 },
        { start: 0.12, f1: 1750, f2: 2650, dur: 0.11 },
      ];
      tweets.forEach((t) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(t.f1, now + t.start);
        osc.frequency.exponentialRampToValueAtTime(t.f2, now + t.start + t.dur * 0.65);
        osc.frequency.exponentialRampToValueAtTime(t.f1 * 1.05, now + t.start + t.dur);

        gain.gain.setValueAtTime(0.0001, now + t.start);
        gain.gain.exponentialRampToValueAtTime(0.048, now + t.start + 0.018);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + t.start + t.dur);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + t.start);
        osc.stop(now + t.start + t.dur + 0.02);
      });
    }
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
      masterGain.gain.exponentialRampToValueAtTime(0.026, ctx.currentTime + 1.2);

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

  const triggerPipFlight = (mode = 'soar') => {
    const flightKey = Date.now();
    setPipFlight({ mode, key: flightKey });
    playBirdVoice(mode === 'victory' ? 'victory' : 'chirp');
    setTimeout(() => {
      setPipFlight((curr) => (curr?.key === flightKey ? null : curr));
    }, 1800);
  };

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

  const handleResetDemoData = () => {
    setTasks(buildInitialTasks());
    setAnchors(INITIAL_ANCHORS);
    setFilterAssignee('ALL');
    setFilterType('ALL');
    setSearchQuery('');
    setFocusMode(false);
    triggerPipFlight('soar');
    showToast('Demo workspace restored (8 tasks).');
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
      triggerPipFlight('soar');
      showToast('Context copied — paste straight into your AI chat.');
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
      dueDate: getOffsetDateIso(1),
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
        triggerPipFlight('victory');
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
      triggerPipFlight('soar');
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
    triggerPipFlight('soar');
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
        triggerPipFlight('victory');
        showToast(msg);
      } else {
        const label = STAGES.find((s) => s.id === targetStageId)?.label || targetStageId;
        playBirdVoice('chirp');
        showToast(`Moved to ${label}`);
      }
    }
    setDraggedTaskId(null);
    setDragOverStage(null);
  };

  const cycleSoundMode = () => {
    const order = ['bird', 'ambient', 'off'];
    const next = order[(order.indexOf(soundMode) + 1) % order.length];
    setSoundMode(next);
    if (next !== 'off') {
      setTimeout(() => {
        const ctx = ensureAudioContext();
        if (ctx) playBirdVoice('chirp');
      }, 60);
    }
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

  const featureCount = tasks.filter((t) => t.type === 'feature').length;
  const bugCount = tasks.filter((t) => t.type === 'bug').length;

  return (
    <div className={`${isNight ? 'theme-twilight' : 'theme-daylight'} min-h-screen font-body p-4 sm:p-6 transition-colors duration-300`}>
      {/* PURE CUTE ORIGAMI BIRD FLIGHT (Zero text box attached) */}
      {pipFlight && (
        <div
          key={pipFlight.key}
          aria-hidden="true"
          className={pipFlight.mode === 'victory' ? 'animate-pip-loop-pure' : 'animate-pip-soar-pure'}
        >
          <PipOrigamiBird className="w-14 h-14 drop-shadow-md" flapping={true} />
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

      <div className="max-w-[1480px] mx-auto flex flex-col lg:flex-row gap-5">
        {/* EXPANDABLE & COLLAPSIBLE LEFT NAVIGATION SIDEBAR */}
        <aside
          className={`${glassClass} shrink-0 rounded-[26px] p-4 flex flex-col justify-between gap-6 transition-all duration-300 ${
            sidebarExpanded ? 'lg:w-64' : 'lg:w-20'
          }`}
        >
          <div className="space-y-5">
            {/* Top Brand + Cute Pip Bird + Expand/Collapse Button */}
            <div className={`flex items-center ${sidebarExpanded ? 'justify-between px-1.5' : 'flex-col gap-2'} pt-1`}>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => triggerPipFlight('soar')}
                  title="Click Pip to chirp & fly across the board!"
                  className={`p-1 rounded-full transition-transform hover:scale-110 active:scale-95 cursor-pointer ${
                    isNight ? 'hover:bg-white/10' : 'hover:bg-black/5'
                  }`}
                >
                  <PipOrigamiBird className="w-8 h-8 animate-pip-idle" />
                </button>
                {sidebarExpanded && (
                  <span className={`text-lg font-bold font-heading tracking-tight ${primaryText}`}>
                    VibeFlow
                  </span>
                )}
              </div>

              <button
                type="button"
                onClick={() => setSidebarExpanded((prev) => !prev)}
                title={sidebarExpanded ? 'Collapse sidebar' : 'Expand sidebar with titles'}
                aria-label={sidebarExpanded ? 'Collapse sidebar' : 'Expand sidebar'}
                className={`w-7 h-7 rounded-full text-xs font-bold flex items-center justify-center transition-colors cursor-pointer ${
                  isNight
                    ? 'bg-white/10 text-gray-300 hover:bg-white/20 hover:text-white'
                    : 'bg-black/5 text-[#5A5E69] hover:bg-black/10 hover:text-[#1E2025]'
                }`}
              >
                {sidebarExpanded ? '«' : '»'}
              </button>
            </div>

            {/* Section 1: Workspace Views */}
            <div>
              {sidebarExpanded ? (
                <div className={`px-2.5 mb-1.5 text-[10px] font-bold uppercase tracking-wider ${mutedText}`}>
                  Workspace Views
                </div>
              ) : (
                <div className={`h-px my-2 mx-2 ${isNight ? 'bg-white/10' : 'bg-black/10'}`} />
              )}
              <nav className="space-y-1">
                <button
                  type="button"
                  onClick={() => setViewMode('board')}
                  title="Kanban Board"
                  className={`w-full flex items-center ${
                    sidebarExpanded ? 'justify-between px-3' : 'justify-center px-0'
                  } py-2.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                    viewMode === 'board'
                      ? 'bg-[#23252A] text-white'
                      : `${primaryText} hover:bg-black/5`
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <span>⊞</span>
                    {sidebarExpanded && <span>Kanban Board</span>}
                  </span>
                  {sidebarExpanded && <span className="text-[11px] opacity-75">{tasks.length}</span>}
                </button>

                <button
                  type="button"
                  onClick={() => setViewMode('timeline')}
                  title="7-Day Timeline"
                  className={`w-full flex items-center ${
                    sidebarExpanded ? 'justify-between px-3' : 'justify-center px-0'
                  } py-2.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                    viewMode === 'timeline'
                      ? 'bg-[#23252A] text-white'
                      : `${primaryText} hover:bg-black/5`
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <span>📅</span>
                    {sidebarExpanded && <span>7-Day Timeline</span>}
                  </span>
                  {sidebarExpanded && <span className="text-[11px] opacity-75">Week</span>}
                </button>
              </nav>
            </div>

            {/* Section 2: Filter by Type */}
            <div>
              {sidebarExpanded ? (
                <div className={`px-2.5 mb-1.5 text-[10px] font-bold uppercase tracking-wider ${mutedText}`}>
                  Filter by Type
                </div>
              ) : (
                <div className={`h-px my-2 mx-2 ${isNight ? 'bg-white/10' : 'bg-black/10'}`} />
              )}
              <div className="space-y-1">
                <button
                  type="button"
                  onClick={() => setFilterType('ALL')}
                  title="All Items"
                  className={`w-full flex items-center ${
                    sidebarExpanded ? 'justify-between px-3' : 'justify-center px-0'
                  } py-2.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                    filterType === 'ALL'
                      ? 'bg-[#23252A] text-white'
                      : `${primaryText} hover:bg-black/5`
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <span>◈</span>
                    {sidebarExpanded && <span>All Items</span>}
                  </span>
                  {sidebarExpanded && <span className="text-[11px] opacity-75">{tasks.length}</span>}
                </button>

                <button
                  type="button"
                  onClick={() => setFilterType('feature')}
                  title="Features"
                  className={`w-full flex items-center ${
                    sidebarExpanded ? 'justify-between px-3' : 'justify-center px-0'
                  } py-2.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                    filterType === 'feature'
                      ? 'bg-[#4F7CAC] text-white'
                      : `${primaryText} hover:bg-black/5`
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <span>✦</span>
                    {sidebarExpanded && <span>Features</span>}
                  </span>
                  {sidebarExpanded && <span className="text-[11px] opacity-75">{featureCount}</span>}
                </button>

                <button
                  type="button"
                  onClick={() => setFilterType('bug')}
                  title="Bugs"
                  className={`w-full flex items-center ${
                    sidebarExpanded ? 'justify-between px-3' : 'justify-center px-0'
                  } py-2.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                    filterType === 'bug'
                      ? 'bg-[#C86D51] text-white'
                      : `${primaryText} hover:bg-black/5`
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <span>⚑</span>
                    {sidebarExpanded && <span>Bugs</span>}
                  </span>
                  {sidebarExpanded && <span className="text-[11px] opacity-75">{bugCount}</span>}
                </button>
              </div>
            </div>

            {/* Section 3: Environment & Voice */}
            <div>
              {sidebarExpanded ? (
                <div className={`px-2.5 mb-1.5 text-[10px] font-bold uppercase tracking-wider ${mutedText}`}>
                  Environment &amp; Voice
                </div>
              ) : (
                <div className={`h-px my-2 mx-2 ${isNight ? 'bg-white/10' : 'bg-black/10'}`} />
              )}
              <div className="space-y-1">
                <button
                  type="button"
                  onClick={() => setFocusMode((f) => !f)}
                  title="Focus Mode (Shortcut: F)"
                  className={`w-full flex items-center ${
                    sidebarExpanded ? 'justify-between px-3' : 'justify-center px-0'
                  } py-2.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                    focusMode
                      ? 'bg-[#6B8F71] text-white'
                      : `${primaryText} hover:bg-black/5`
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <span>◎</span>
                    {sidebarExpanded && <span>Focus Mode</span>}
                  </span>
                  {sidebarExpanded && (
                    <span className="text-[10px] opacity-75">{focusMode ? 'ON' : 'F'}</span>
                  )}
                </button>

                <button
                  type="button"
                  onClick={cycleSoundMode}
                  title={`Pip Voice & Audio: ${soundMode}`}
                  className={`w-full flex items-center ${
                    sidebarExpanded ? 'justify-between px-3' : 'justify-center px-0'
                  } py-2.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                    soundMode !== 'off'
                      ? 'bg-[#1890C4] text-white'
                      : `${primaryText} hover:bg-black/5`
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <span>{soundMode === 'off' ? '🔇' : soundMode === 'bird' ? '🐦' : '🎵'}</span>
                    {sidebarExpanded && <span>Pip Voice</span>}
                  </span>
                  {sidebarExpanded && (
                    <span className="text-[11px] opacity-90">
                      {soundMode === 'off' ? 'Muted' : soundMode === 'bird' ? 'Chirps' : 'Focus Pad'}
                    </span>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => setAtmosphere(isNight ? 'daylight' : 'twilight')}
                  title="Switch Daylight / Twilight Theme"
                  className={`w-full flex items-center ${
                    sidebarExpanded ? 'justify-between px-3' : 'justify-center px-0'
                  } py-2.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${primaryText} hover:bg-black/5`}
                >
                  <span className="flex items-center gap-2.5">
                    <span>{isNight ? '☀' : '☾'}</span>
                    {sidebarExpanded && <span>Theme</span>}
                  </span>
                  {sidebarExpanded && (
                    <span className="text-[11px] opacity-80">
                      {isNight ? 'Twilight' : 'Daylight'}
                    </span>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Bottom Sidebar Actions */}
          <div className="space-y-2 pt-3 border-t border-black/8">
            <button
              type="button"
              onClick={() => openCreateModal('todo')}
              title="New Task (N)"
              className="w-full py-2.5 px-3 rounded-full bg-[#23252A] text-white text-xs font-semibold shadow-sm hover:opacity-90 cursor-pointer flex items-center justify-center gap-1.5"
            >
              <span>+</span>
              {sidebarExpanded && <span>New Task (N)</span>}
            </button>
            {sidebarExpanded && (
              <button
                type="button"
                onClick={handleResetDemoData}
                className={`w-full py-1.5 px-3 rounded-full text-[11px] font-medium hover:underline cursor-pointer ${mutedText}`}
              >
                Reset Demo Data
              </button>
            )}
          </div>
        </aside>

        {/* WORKSPACE MAIN COLUMN */}
        <div className="flex-1 min-w-0">
          <header className="grid grid-cols-1 lg:grid-cols-12 gap-4 mb-6">
            <div className={`${glassClass} lg:col-span-7 rounded-[26px] p-5 sm:p-6 flex flex-col justify-between gap-4`}>
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h1 className={`text-2xl sm:text-3xl font-bold font-heading tracking-tight ${primaryText}`}>
                    Ready to build, Rutuja?
                  </h1>
                  <p className={`text-xs sm:text-sm mt-1 ${mutedText}`}>
                    {completedCount} of {tasks.length} tasks shipped · {momentumPct}% sprint momentum
                  </p>
                </div>

                <input
                  ref={searchInputRef}
                  type="search"
                  placeholder="Search tasks (press /)"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className={`w-48 sm:w-56 rounded-full px-3.5 py-2 text-xs focus:outline-none ${
                    isNight
                      ? 'bg-white/10 border border-white/10 text-gray-100 placeholder:text-gray-400 focus:border-white/30'
                      : 'bg-white border border-black/10 text-[#1E2025] placeholder:text-[#8A8E99] focus:border-[#23252A]'
                  }`}
                />
              </div>

              <div>
                <div className="flex items-center justify-between text-[11px] font-medium mb-1.5">
                  <span className={mutedText}>Sprint Momentum</span>
                  <span className={`font-bold ${primaryText}`}>{momentumPct}%</span>
                </div>
                <div className={`w-full h-2.5 rounded-full overflow-hidden ${isNight ? 'bg-white/10' : 'bg-black/8'}`}>
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#1890C4] via-[#6B8F71] to-[#9BB84C] transition-all duration-500 ease-out"
                    style={{ width: `${momentumPct}%` }}
                  />
                </div>
              </div>
            </div>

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
                      {copiedId === 'spotlight' ? '✓ Context Copied' : '⧉ Copy Context & Resume'}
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

          {/* Driver Filter Strip */}
          <section className="flex flex-wrap items-center justify-between gap-3 mb-5 px-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className={`text-xs font-semibold mr-1 ${mutedText}`}>Drivers:</span>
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
          </section>

          {/* VIEW 1: 4-COLUMN KANBAN BOARD */}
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
                        title={`Add task to ${stage.label}`}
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
                          No matching tasks in {stage.label}.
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

      {/* Edit / Create Task Modal */}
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

              <div className={`pt-2 border-t ${isNight ? 'border-white/10' : 'border-black/10'}`}>
                <label className="block text-xs font-semibold mb-1.5">
                  Decision Log (Why we pivoted / trade-offs)
                </label>
                <div className="flex gap-2 mb-2">
                  <input
                    type="text"
                    placeholder="e.g., Made left sidebar expandable with clear section titles..."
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

                <div className={`mb-2 flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs border ${
                  isNight
                    ? 'bg-[#1890C4]/15 border-[#1890C4]/30 text-[#B5E3FA]'
                    : 'bg-[#F0F7FB] border-[#9FD8F7] text-[#1176A3]'
                }`}>
                  <PipOrigamiBird className="w-6 h-6 shrink-0" />
                  <span>{getPipPromptCoachTip(formData.context, formData.contextTool)}</span>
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