import React, { useState, useEffect, useRef } from 'react';

const TEAM = ['Rutuja Deshpande', 'Gemini', 'GitHub Copilot', 'DeepSite'];
const AI_TOOLS = ['Claude', 'ChatGPT', 'Cursor', 'Lovable', 'Replit', 'Other'];

const STAGES = [
  { id: 'todo', label: 'To Do', dot: 'bg-[#94A3B8]', badge: 'bg-[#94A3B8]/20 text-[#334155]' },
  { id: 'in-progress', label: 'In Progress', dot: 'bg-[#E11D48]', badge: 'bg-[#FFE4E6] text-[#9F1239]' },
  { id: 'review', label: 'Review', dot: 'bg-[#D97706]', badge: 'bg-[#FEF3C7] text-[#92400E]' },
  { id: 'done', label: 'Done', dot: 'bg-[#10B981]', badge: 'bg-[#D1FAE5] text-[#065F46]' },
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
      decisions: ['Aligned momentum bar colors with the crimson & charcoal ladybug palette.'],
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
      title: 'Lock board layout when expanding left sidebar',
      description: 'Ensure expanding/collapsing the left sidebar never shifts or resizes board columns.',
      type: 'bug',
      status: 'review',
      assignee: 'Gemini',
      dueDate: getOffsetDateIso(1),
      createdDate: getOffsetDateIso(-1),
      context: `## Context\n**Background**\nExpanding an inline sidebar pushes Kanban columns sideways.\n\n**Constraints**\n- Reserve fixed rail margin and overlay expanded sidebar smoothly\n\n**Tried so far**\n- Implemented overlay drawer transition with unified rounded icon system\n\n**Pick up**\nVerify keyboard focus and hover states.`,
      contextTool: 'Claude',
      contextUpdatedAt: new Date(Date.now() - 1800000).toISOString(),
      handoffHistory: ['Rutuja Deshpande', 'Gemini'],
      decisions: ['Overlay expansion preserves spatial memory of cards on the board.'],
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

const TASKS_STORAGE_KEY = 'vibeflow_tasks_v5';
const ANCHORS_STORAGE_KEY = 'vibeflow_anchors_v5';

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

function getCoachTip(contextText = '', tool = 'your AI') {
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
      label: 'Shipped',
      badgeClass: isNight
        ? 'bg-[#10B981]/20 text-[#6EE7B7] border-[#10B981]/35'
        : 'bg-[#D1FAE5] text-[#065F46] border-[#A7F3D0]',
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
      badgeClass: 'bg-[#FFE4E6] text-[#9F1239] border-[#FECDD3]',
    };
  }
  if (diffDays <= 1) {
    return {
      label: diffDays === 0 ? 'Due today' : 'Due tomorrow',
      badgeClass: isNight
        ? 'bg-[#F59E0B]/20 text-[#FCD34D] border-[#F59E0B]/35'
        : 'bg-[#FEF3C7] text-[#92400E] border-[#FDE68A]',
    };
  }
  return {
    label: task.dueDate,
    badgeClass: isNight
      ? 'bg-white/10 text-gray-300 border-white/10'
      : 'bg-[#F1F5F9] text-[#475569] border-[#E2E8F0]',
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

// Unified Soft-Curved Vector Icon System (1.75px rounded strokes, consistent geometry)
function Icon({ name, className = 'w-4 h-4' }) {
  const props = {
    className,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: '1.85',
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
  };

  switch (name) {
    case 'board':
      return (
        <svg {...props}>
          <rect x="3" y="4" width="5" height="16" rx="1.5" />
          <rect x="10" y="4" width="5" height="11" rx="1.5" />
          <rect x="17" y="4" width="4" height="14" rx="1.5" />
        </svg>
      );
    case 'calendar':
      return (
        <svg {...props}>
          <rect x="3" y="5" width="18" height="16" rx="3" />
          <path d="M16 3v4M8 3v4M3 10h18" />
        </svg>
      );
    case 'layers':
      return (
        <svg {...props}>
          <path d="M12 3L3 8l9 5 9-5-9-5z" />
          <path d="M3 13l9 5 9-5" />
        </svg>
      );
    case 'sparkles':
      return (
        <svg {...props}>
          <path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z" />
        </svg>
      );
    case 'bug':
      return (
        <svg {...props}>
          <rect x="7" y="8" width="10" height="11" rx="5" />
          <path d="M9 8V6a3 3 0 016 0v2M4 11h3M17 11h3M4 16h3M17 16h3" />
        </svg>
      );
    case 'focus':
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="8" />
          <circle cx="12" cy="12" r="3" />
        </svg>
      );
    case 'volume':
      return (
        <svg {...props}>
          <path d="M11 5L6 9H3v6h3l5 4V5z" />
          <path d="M15.5 8.5a5 5 0 010 7" />
        </svg>
      );
    case 'mute':
      return (
        <svg {...props}>
          <path d="M11 5L6 9H3v6h3l5 4V5z" />
          <path d="M21 9l-6 6M15 9l6 6" />
        </svg>
      );
    case 'sun':
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="4" />
          <path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M18.4 5.6L17 7M7 17l-1.4 1.4" />
        </svg>
      );
    case 'moon':
      return (
        <svg {...props}>
          <path d="M20 14.5A8.5 8.5 0 119.5 4a7 7 0 0010.5 10.5z" />
        </svg>
      );
    case 'copy':
      return (
        <svg {...props}>
          <rect x="9" y="9" width="11" height="11" rx="2.5" />
          <path d="M5 15H4a1 1 0 01-1-1V4a1 1 0 011-1h10a1 1 0 011 1v1" />
        </svg>
      );
    case 'check':
      return (
        <svg {...props}>
          <path d="M5 12.5l4.5 4.5L19 7" />
        </svg>
      );
    case 'plus':
      return (
        <svg {...props}>
          <path d="M12 5v14M5 12h14" />
        </svg>
      );
    case 'search':
      return (
        <svg {...props}>
          <circle cx="11" cy="11" r="7" />
          <path d="M20 20l-3.5-3.5" />
        </svg>
      );
    case 'chevronsLeft':
      return (
        <svg {...props}>
          <path d="M11 17l-5-5 5-5M18 17l-5-5 5-5" />
        </svg>
      );
    case 'chevronsRight':
      return (
        <svg {...props}>
          <path d="M13 17l5-5-5-5M6 17l5-5-5-5" />
        </svg>
      );
    case 'arrowUpRight':
      return (
        <svg {...props}>
          <path d="M7 17L17 7M8 7h9v9" />
        </svg>
      );
    default:
      return null;
  }
}

// Cute 3D Shaded Ladybug Companion ("Dot") with Glossy Shell, Specular Highlight & Translucent Wings
function Cute3DLadybug({ className = 'w-9 h-9', flying = false }) {
  const uid = useRef(`bug-${Math.random().toString(36).slice(2, 7)}`).current;
  return (
    <svg className={className} viewBox="0 0 64 64" fill="none">
      <defs>
        <radialGradient id={`${uid}-shell`} cx="36%" cy="28%" r="68%">
          <stop offset="0%" stopColor="#FF6B8B" />
          <stop offset="45%" stopColor="#E11D48" />
          <stop offset="100%" stopColor="#881337" />
        </radialGradient>
        <radialGradient id={`${uid}-head`} cx="35%" cy="30%" r="65%">
          <stop offset="0%" stopColor="#4B5563" />
          <stop offset="100%" stopColor="#111827" />
        </radialGradient>
      </defs>

      {/* Soft 3D Ground/Air Drop Shadow */}
      <ellipse cx="32" cy="56" rx="14" ry="4" fill="#000000" opacity="0.14" />

      {/* Cute Antennae */}
      <path d="M27 16C25 11 21 10 19 11" stroke="#1F2937" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="19" cy="11" r="1.8" fill="#E11D48" />
      <path d="M37 16C39 11 43 10 45 11" stroke="#1F2937" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="45" cy="11" r="1.8" fill="#E11D48" />

      {/* Little Rounded Feet */}
      <path d="M16 30L11 28M15 38L10 39M18 46L13 49M48 30L53 28M49 38L54 39M46 46L51 49" stroke="#1F2937" strokeWidth="2.4" strokeLinecap="round" />

      {/* 3D Head */}
      <ellipse cx="32" cy="19" rx="10" ry="7.5" fill={`url(#${uid}-head)`} />
      {/* Cute Eyes & Rosy Cheeks */}
      <circle cx="28.2" cy="17.5" r="2.1" fill="#FFFFFF" />
      <circle cx="28.5" cy="17.5" r="1" fill="#111827" />
      <circle cx="35.8" cy="17.5" r="2.1" fill="#FFFFFF" />
      <circle cx="35.5" cy="17.5" r="1" fill="#111827" />
      <ellipse cx="25.5" cy="20.2" rx="1.8" ry="1.1" fill="#FDA4AF" opacity="0.8" />
      <ellipse cx="38.5" cy="20.2" rx="1.8" ry="1.1" fill="#FDA4AF" opacity="0.8" />

      {/* Translucent Fluttering Inner Wings (Visible when flying) */}
      {flying && (
        <g className="animate-bug-wing">
          <ellipse cx="17" cy="34" rx="11" ry="5.5" transform="rotate(-24 17 34)" fill="#FFE4E6" fillOpacity="0.85" stroke="#FDA4AF" strokeWidth="1.2" />
          <ellipse cx="47" cy="34" rx="11" ry="5.5" transform="rotate(24 47 34)" fill="#FFE4E6" fillOpacity="0.85" stroke="#FDA4AF" strokeWidth="1.2" />
        </g>
      )}

      {/* 3D Glossy Crimson Dome Shell */}
      <ellipse cx="32" cy="36" rx="16.5" ry="17.5" fill={`url(#${uid}-shell)`} />

      {/* Center Wing Seam */}
      <path d="M32 20V53" stroke="#4C0519" strokeWidth="2" strokeLinecap="round" />

      {/* Classic Ladybug Spots */}
      <circle cx="24" cy="30" r="2.8" fill="#1F2937" />
      <circle cx="40" cy="30" r="2.8" fill="#1F2937" />
      <circle cx="22.5" cy="40" r="3.1" fill="#1F2937" />
      <circle cx="41.5" cy="40" r="3.1" fill="#1F2937" />
      <circle cx="27" cy="48" r="2.1" fill="#1F2937" />
      <circle cx="37" cy="48" r="2.1" fill="#1F2937" />

      {/* 3D Specular Glass Highlight on Top-Left of Shell */}
      <ellipse cx="25" cy="26" rx="5.5" ry="2.8" transform="rotate(-32 25 26)" fill="#FFFFFF" opacity="0.45" />
    </svg>
  );
}

function TypeBadge({ type, isNight }) {
  const isBug = type === 'bug';
  return (
    <span
      className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider border ${
        isBug
          ? isNight
            ? 'bg-[#E11D48]/20 text-[#FDA4AF] border-[#E11D48]/35'
            : 'bg-[#FFE4E6] text-[#9F1239] border-[#FECDD3]'
          : isNight
          ? 'bg-white/10 text-gray-200 border-white/15'
          : 'bg-[#F1F5F9] text-[#334155] border-[#E2E8F0]'
      }`}
    >
      <Icon name={isBug ? 'bug' : 'sparkles'} className="w-3 h-3" />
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

  const [sidebarExpanded, setSidebarExpanded] = useState(false);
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

  // Upright Circular Ladybug Flight State
  const [bugFlight, setBugFlight] = useState(null);

  // Cute Ladybug Chirp Voice & Ambient Audio ('chirp' | 'ambient' | 'off')
  const [soundMode, setSoundMode] = useState('chirp');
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

  const playLadybugVoice = (type = 'chirp') => {
    if (soundMode === 'off') return;
    const ctx = ensureAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const notes =
      type === 'victory'
        ? [
            { start: 0.0, f1: 1400, f2: 2050, dur: 0.1 },
            { start: 0.12, f1: 1650, f2: 2350, dur: 0.1 },
            { start: 0.25, f1: 1950, f2: 2750, dur: 0.15 },
          ]
        : [
            { start: 0.0, f1: 1500, f2: 2250, dur: 0.09 },
            { start: 0.11, f1: 1750, f2: 2550, dur: 0.1 },
          ];

    notes.forEach((n) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(n.f1, now + n.start);
      osc.frequency.exponentialRampToValueAtTime(n.f2, now + n.start + n.dur * 0.7);
      gain.gain.setValueAtTime(0.0001, now + n.start);
      gain.gain.exponentialRampToValueAtTime(0.045, now + n.start + 0.018);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + n.start + n.dur);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + n.start);
      osc.stop(now + n.start + n.dur + 0.02);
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
      masterGain.gain.exponentialRampToValueAtTime(0.025, ctx.currentTime + 1.2);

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

  const triggerLadybugCircleFlight = (voiceType = 'chirp') => {
    const flightKey = Date.now();
    setBugFlight({ key: flightKey });
    playLadybugVoice(voiceType);
    setTimeout(() => {
      setBugFlight((curr) => (curr?.key === flightKey ? null : curr));
    }, 1900);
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
    triggerLadybugCircleFlight('chirp');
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
      triggerLadybugCircleFlight('chirp');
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
        triggerLadybugCircleFlight('victory');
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
      triggerLadybugCircleFlight('chirp');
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
    triggerLadybugCircleFlight('chirp');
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
        triggerLadybugCircleFlight('victory');
        showToast(msg);
      } else {
        const label = STAGES.find((s) => s.id === targetStageId)?.label || targetStageId;
        playLadybugVoice('chirp');
        showToast(`Moved to ${label}`);
      }
    }
    setDraggedTaskId(null);
    setDragOverStage(null);
  };

  const cycleSoundMode = () => {
    const order = ['chirp', 'ambient', 'off'];
    const next = order[(order.indexOf(soundMode) + 1) % order.length];
    setSoundMode(next);
    if (next !== 'off') {
      setTimeout(() => {
        const ctx = ensureAudioContext();
        if (ctx) playLadybugVoice('chirp');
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

  const next7Days = getNext7Days();
  const glassClass = isNight ? 'glass-surface-night' : 'glass-surface-day';
  const cardClass = isNight ? 'task-card-night' : 'task-card-day';
  const mutedText = isNight ? 'text-gray-400' : 'text-[#6D717C]';
  const primaryText = isNight ? 'text-gray-100' : 'text-[#1E2025]';

  const featureCount = tasks.filter((t) => t.type === 'feature').length;
  const bugCount = tasks.filter((t) => t.type === 'bug').length;

  return (
    <div className={`${isNight ? 'theme-twilight' : 'theme-daylight'} min-h-screen font-body p-4 sm:p-6 transition-colors duration-300`}>
      {/* UPRIGHT CIRCULAR 3D LADYBUG FLIGHT */}
      {bugFlight && (
        <div key={bugFlight.key} aria-hidden="true" className="animate-bug-circle">
          <Cute3DLadybug className="w-14 h-14 drop-shadow-lg" flying={true} />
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
              className="px-2.5 py-0.5 rounded-full bg-[#FFE4E6] text-[#9F1239] font-bold hover:opacity-90 cursor-pointer"
            >
              Undo
            </button>
          )}
        </div>
      )}

      {/* Fixed-Margin Container so Expanding Sidebar NEVER Shifts the Board */}
      <div className="max-w-[1480px] mx-auto relative lg:pl-24">
        {/* EXPANDABLE OVERLAY SIDEBAR (Board width stays 100% constant) */}
        <aside
          className={`${glassClass} rounded-[26px] p-3.5 mb-5 lg:mb-0 lg:fixed lg:top-6 lg:left-6 lg:bottom-6 lg:z-40 flex flex-col justify-between transition-all duration-300 ${
            sidebarExpanded ? 'lg:w-64 shadow-2xl' : 'lg:w-20'
          }`}
        >
          <div className="space-y-5">
            {/* Top Brand + 3D Ladybug + Expand/Collapse Button */}
            <div className={`flex items-center ${sidebarExpanded ? 'justify-between px-1.5' : 'flex-col gap-2'} pt-1`}>
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => triggerLadybugCircleFlight('chirp')}
                  title="Click Dot to chirp & fly in a circle!"
                  className={`p-0.5 rounded-full transition-transform hover:scale-110 active:scale-95 cursor-pointer ${
                    isNight ? 'hover:bg-white/10' : 'hover:bg-black/5'
                  }`}
                >
                  <Cute3DLadybug className="w-9 h-9 animate-bug-idle" />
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
                className={`w-7 h-7 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
                  isNight
                    ? 'bg-white/10 text-gray-300 hover:bg-white/20 hover:text-white'
                    : 'bg-black/5 text-[#5A5E69] hover:bg-black/10 hover:text-[#1E2025]'
                }`}
              >
                <Icon name={sidebarExpanded ? 'chevronsLeft' : 'chevronsRight'} className="w-3.5 h-3.5" />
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
                    <Icon name="board" className="w-4 h-4 shrink-0" />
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
                    <Icon name="calendar" className="w-4 h-4 shrink-0" />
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
                    <Icon name="layers" className="w-4 h-4 shrink-0" />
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
                      ? 'bg-[#23252A] text-white'
                      : `${primaryText} hover:bg-black/5`
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <Icon name="sparkles" className="w-4 h-4 shrink-0" />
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
                      ? 'bg-[#E11D48] text-white'
                      : `${primaryText} hover:bg-black/5`
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <Icon name="bug" className="w-4 h-4 shrink-0" />
                    {sidebarExpanded && <span>Bugs</span>}
                  </span>
                  {sidebarExpanded && <span className="text-[11px] opacity-75">{bugCount}</span>}
                </button>
              </div>
            </div>

            {/* Section 3: Environment & Sound */}
            <div>
              {sidebarExpanded ? (
                <div className={`px-2.5 mb-1.5 text-[10px] font-bold uppercase tracking-wider ${mutedText}`}>
                  Environment &amp; Sound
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
                      ? 'bg-[#E11D48] text-white'
                      : `${primaryText} hover:bg-black/5`
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <Icon name="focus" className="w-4 h-4 shrink-0" />
                    {sidebarExpanded && <span>Focus Mode</span>}
                  </span>
                  {sidebarExpanded && (
                    <span className="text-[10px] opacity-80">{focusMode ? 'ON' : 'F'}</span>
                  )}
                </button>

                <button
                  type="button"
                  onClick={cycleSoundMode}
                  title={`Audio: ${soundMode}`}
                  className={`w-full flex items-center ${
                    sidebarExpanded ? 'justify-between px-3' : 'justify-center px-0'
                  } py-2.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                    soundMode !== 'off'
                      ? 'bg-[#23252A] text-white'
                      : `${primaryText} hover:bg-black/5`
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <Icon name={soundMode === 'off' ? 'mute' : 'volume'} className="w-4 h-4 shrink-0" />
                    {sidebarExpanded && <span>Ladybug Audio</span>}
                  </span>
                  {sidebarExpanded && (
                    <span className="text-[11px] opacity-85">
                      {soundMode === 'off' ? 'Muted' : soundMode === 'chirp' ? 'Chirps' : 'Ambient'}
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
                    <Icon name={isNight ? 'sun' : 'moon'} className="w-4 h-4 shrink-0" />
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
              className="w-full py-2.5 px-3 rounded-full bg-[#E11D48] text-white text-xs font-semibold shadow-sm hover:bg-[#BE123C] transition-colors cursor-pointer flex items-center justify-center gap-1.5"
            >
              <Icon name="plus" className="w-4 h-4" />
              {sidebarExpanded && <span>New Task (N)</span>}
            </button>
            {sidebarExpanded && (
              <button
                type="button"
                onClick={handleResetDemoData}
                className={`w-full py-1 px-3 rounded-full text-[11px] font-medium hover:underline cursor-pointer ${mutedText}`}
              >
                Reset Demo Data
              </button>
            )}
          </div>
        </aside>

        {/* WORKSPACE MAIN COLUMN (Steady width, zero clutter) */}
        <div className="w-full">
          {/* Clean Single-Card Header with Ladybug-Coherent Sprint Momentum */}
          <header className={`${glassClass} rounded-[26px] p-5 sm:p-6 mb-6`}>
            <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
              <div>
                <h1 className={`text-2xl sm:text-3xl font-bold font-heading tracking-tight ${primaryText}`}>
                  Ready to build, Rutuja?
                </h1>
                <p className={`text-xs sm:text-sm mt-1 ${mutedText}`}>
                  {completedCount} of {tasks.length} tasks shipped · {momentumPct}% sprint momentum
                </p>
              </div>

              <div className="flex items-center gap-2.5">
                <div className="relative">
                  <Icon name="search" className={`w-3.5 h-3.5 absolute left-3.5 top-1/2 -translate-y-1/2 ${mutedText}`} />
                  <input
                    ref={searchInputRef}
                    type="search"
                    placeholder="Search tasks (/)"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className={`w-48 sm:w-60 rounded-full pl-9 pr-3.5 py-2 text-xs focus:outline-none ${
                      isNight
                        ? 'bg-white/10 border border-white/10 text-gray-100 placeholder:text-gray-400 focus:border-white/30'
                        : 'bg-white border border-black/10 text-[#1E2025] placeholder:text-[#8A8E99] focus:border-[#E11D48]'
                    }`}
                  />
                </div>

                <button
                  type="button"
                  onClick={() => openCreateModal('todo')}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#23252A] text-white text-xs font-semibold shadow-sm hover:opacity-90 cursor-pointer"
                >
                  <Icon name="plus" className="w-3.5 h-3.5" />
                  <span>New Task</span>
                </button>
              </div>
            </div>

            {/* Ladybug-Coherent Sprint Momentum Bar (Soft Rose -> Crimson -> Deep Charcoal) */}
            <div>
              <div className="flex items-center justify-between text-[11px] font-medium mb-1.5">
                <span className={mutedText}>Sprint Momentum</span>
                <span className={`font-bold ${primaryText}`}>{momentumPct}%</span>
              </div>
              <div className={`w-full h-2.5 rounded-full overflow-hidden ${isNight ? 'bg-white/10' : 'bg-black/8'}`}>
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#FDA4AF] via-[#E11D48] to-[#1F2937] transition-all duration-500 ease-out"
                  style={{ width: `${momentumPct}%` }}
                />
              </div>
            </div>
          </header>

          {/* Deliverable Anchor Board */}
          <section className={`${glassClass} rounded-[24px] p-4 sm:px-6 mb-6 transition-opacity duration-200 ${focusMode ? 'opacity-35' : ''}`}>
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
                          isLinked ? 'bg-[#10B981] ring-4 ring-[#10B981]/20' : 'border border-gray-400'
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
                          className={`p-1.5 rounded-lg flex items-center justify-center ${
                            isNight ? 'bg-white/10 text-white hover:bg-white/20' : 'bg-[#F4F5F8] text-[#1E2025] hover:bg-[#23252A] hover:text-white'
                          }`}
                        >
                          <Icon name="arrowUpRight" className="w-3.5 h-3.5" />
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
                    <span className="w-5 h-5 rounded-full bg-[#FFE4E6] text-[#9F1239] text-[10px] font-bold flex items-center justify-center">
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
                      isDropTarget ? 'ring-2 ring-[#E11D48] scale-[1.01]' : ''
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
                        className={`w-7 h-7 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
                          isNight
                            ? 'bg-white/10 text-gray-200 hover:bg-white hover:text-[#1E2025]'
                            : 'bg-white text-[#1E2025] hover:bg-[#23252A] hover:text-white'
                        }`}
                      >
                        <Icon name="plus" className="w-3.5 h-3.5" />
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
                              } ${isCelebrating ? 'animate-celebrate ring-2 ring-[#E11D48]' : ''}`}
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
                                      ? 'bg-[#D1FAE5] text-[#065F46] font-semibold'
                                      : isNight
                                      ? 'bg-white/10 text-gray-200 hover:bg-white hover:text-[#1E2025]'
                                      : 'bg-[#F3F4F8] text-[#1E2025] hover:bg-[#23252A] hover:text-white'
                                  }`}
                                >
                                  <Icon name={isCopied ? 'check' : 'copy'} className="w-3 h-3" />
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
                                          ? 'bg-[#E11D48]'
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
                          ? 'bg-[#E11D48] text-white'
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
                    placeholder="e.g., Locked board width when expanding sidebar..."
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
                    <Icon name={copiedId === 'modal' ? 'check' : 'copy'} className="w-3.5 h-3.5" />
                    <span>{copiedId === 'modal' ? 'Copied' : 'Copy Context'}</span>
                  </button>
                </div>

                <div className={`mb-2 flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs border ${
                  isNight
                    ? 'bg-[#E11D48]/15 border-[#E11D48]/30 text-[#FDA4AF]'
                    : 'bg-[#FFF1F2] border-[#FECDD3] text-[#9F1239]'
                }`}>
                  <Cute3DLadybug className="w-6 h-6 shrink-0" />
                  <span>{getCoachTip(formData.context, formData.contextTool)}</span>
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
                    className="px-3.5 py-2 rounded-full text-xs font-semibold text-[#E11D48] hover:bg-[#E11D48]/10 cursor-pointer"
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