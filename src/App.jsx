import React, { useState, useEffect, useRef } from 'react';

const AI_TEAMMATES = [
  'Claude',
  'Cursor',
  'Gemini',
  'GitHub Copilot',
  'ChatGPT',
  'DeepSite',
];

const STAGES = [
  { id: 'todo', label: 'To Do', dot: 'bg-[#8FA395]', badge: 'bg-[#8FA395]/20 text-[#3B4D40]' },
  { id: 'in-progress', label: 'In Progress', dot: 'bg-[#161917]', badge: 'bg-[#161917]/10 text-[#161917]' },
  { id: 'review', label: 'Review', dot: 'bg-[#C48B3F]', badge: 'bg-[#FEF3C7] text-[#85581A]' },
  { id: 'done', label: 'Done', dot: 'bg-[#4A7C59]', badge: 'bg-[#DCECE1] text-[#23472F]' },
];

const WIN_MESSAGES = [
  'Shipped! Milestone moved to Done.',
  'Clean execution — garden momentum updated.',
  'Task completed and locked in Done.',
];

// Garden Confetti Burst Coordinates Around the Ladybug on "Done"
const CONFETTI_PETALS = [
  { tx: '-68px', ty: '-54px', rot: '140deg', color: '#4A7C59', shape: 'rounded-full' },
  { tx: '72px', ty: '-50px', rot: '-120deg', color: '#F26A63', shape: 'rounded-sm' },
  { tx: '-82px', ty: '-10px', rot: '95deg', color: '#EAB308', shape: 'rounded-full' },
  { tx: '84px', ty: '-8px', rot: '-85deg', color: '#8EB69B', shape: 'rounded-sm' },
  { tx: '-56px', ty: '48px', rot: '160deg', color: '#F26A63', shape: 'rounded-full' },
  { tx: '60px', ty: '52px', rot: '-150deg', color: '#4A7C59', shape: 'rounded-sm' },
  { tx: '-26px', ty: '-74px', rot: '110deg', color: '#8EB69B', shape: 'rounded-sm' },
  { tx: '28px', ty: '-76px', rot: '-110deg', color: '#EAB308', shape: 'rounded-full' },
  { tx: '-74px', ty: '24px', rot: '75deg', color: '#DCECE1', shape: 'rounded-sm' },
  { tx: '76px', ty: '22px', rot: '-75deg', color: '#FDA4AF', shape: 'rounded-full' },
  { tx: '-18px', ty: '64px', rot: '130deg', color: '#EAB308', shape: 'rounded-sm' },
  { tx: '20px', ty: '66px', rot: '-130deg', color: '#8EB69B', shape: 'rounded-full' },
  { tx: '-46px', ty: '-36px', rot: '45deg', color: '#FFFFFF', shape: 'rounded-full' },
  { tx: '48px', ty: '-34px', rot: '-45deg', color: '#4A7C59', shape: 'rounded-sm' },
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

const INITIAL_AI_METRICS = [
  {
    tool: 'Claude',
    specialty: 'UI Architecture & React Components',
    tasksCompleted: 6,
    totalPrompts: 8,
    workedPrompt: 'Structured Markdown (Background + Constraints) → 1-shot clean React UI',
    failedPrompt: 'Vague "make it look modern" requests without layout constraints',
  },
  {
    tool: 'Cursor',
    specialty: 'State Persistence, CSS & Debugging',
    tasksCompleted: 5,
    totalPrompts: 8,
    workedPrompt: 'Exact CSS keyframes + state schema → zero-bug localStorage sync',
    failedPrompt: 'Multi-file edits without naming target files',
  },
  {
    tool: 'Gemini',
    specialty: 'UX Heuristics, Tokens & Design Systems',
    tasksCompleted: 4,
    totalPrompts: 7,
    workedPrompt: 'UX heuristic rules (Fiori clarity, WCAG contrast) → crisp design tokens',
    failedPrompt: 'Open-ended icon requests without stroke-width specs',
  },
  {
    tool: 'GitHub Copilot',
    specialty: 'Inline Boilerplate & Refactoring',
    tasksCompleted: 3,
    totalPrompts: 6,
    workedPrompt: 'Clear function signatures + edge-case comments → fast autocomplete',
    failedPrompt: 'Broad cross-component state rewrites without file context',
  },
  {
    tool: 'ChatGPT',
    specialty: 'Copywriting, Case Studies & Brainstorming',
    tasksCompleted: 3,
    totalPrompts: 7,
    workedPrompt: 'Adding "Tried so far" bullets → stopped repetitive debug loops',
    failedPrompt: 'Long unstructured paragraphs hiding key requirements',
  },
  {
    tool: 'DeepSite',
    specialty: 'Rapid Visual Prototyping & Layouts',
    tasksCompleted: 2,
    totalPrompts: 5,
    workedPrompt: 'Bento grid spacing + glassmorphism tokens → clean initial scaffold',
    failedPrompt: 'Complex multi-view state transitions without explicit state map',
  },
];

function buildInitialTasks() {
  return [
    {
      id: 'task-1',
      title: 'Establish calm botanical garden & charcoal tokens',
      description: 'Pair soft morning meadow glass surfaces with crisp obsidian black CTAs.',
      type: 'feature',
      status: 'done',
      assignee: 'Gemini',
      dueDate: getOffsetDateIso(-1),
      createdDate: getOffsetDateIso(-4),
      promptsUsed: 1,
      context: `## Context\n**Background**\nSet up calm garden meadow surfaces and obsidian black primary buttons.\n\n**Constraints**\n- Keep palette serene and cohesive with the ladybug mascot\n\n**Tried so far**\n- Verified card contrast and badge legibility\n\n**Pick up**\nDesign tokens locked and verified.`,
      contextUpdatedAt: new Date(Date.now() - 86400000).toISOString(),
      handoffHistory: ['Gemini'],
      decisions: ['Used soft meadow sage surfaces with obsidian black CTAs for calm hierarchy.'],
    },
    {
      id: 'task-2',
      title: 'Implement Deliverable Anchor Board with live status dots',
      description: 'Pin Presentation, Demo, Case Study, and Repo URLs with instant readiness dots.',
      type: 'feature',
      status: 'done',
      assignee: 'Claude',
      dueDate: getOffsetDateIso(0),
      createdDate: getOffsetDateIso(-3),
      promptsUsed: 1,
      context: `## Context\n**Background**\nSubmission links often get buried in chat threads.\n\n**Constraints**\n- Persist URLs in localStorage and indicate readiness visually\n\n**Tried so far**\n- Added garden-green status dots and external launch buttons\n\n**Pick up**\nCompleted and verified.`,
      contextUpdatedAt: new Date(Date.now() - 43200000).toISOString(),
      handoffHistory: ['Claude'],
      decisions: ['Placed Anchor Board above the Kanban lanes for constant submission visibility.'],
    },
    {
      id: 'task-3',
      title: 'Build structured Markdown context & Copy handoff flow',
      description: 'Format task background, constraints, and decision log for one-click AI pasting.',
      type: 'feature',
      status: 'in-progress',
      assignee: 'Cursor',
      dueDate: getOffsetDateIso(0),
      createdDate: getOffsetDateIso(-2),
      promptsUsed: 2,
      context: `## Context\n**Background**\nSwitching between Cursor, Claude, and Gemini causes prompt context loss.\n\n**Constraints**\n- Format output as clean Markdown with zero manual editing required\n\n**Tried so far**\n- Built Context Readiness meter (3-segment bar) and one-click clipboard copy\n\n**Pick up**\nVerify Decision Log entries append cleanly to copied Markdown.`,
      contextUpdatedAt: new Date(Date.now() - 7200000).toISOString(),
      handoffHistory: ['Claude', 'Cursor'],
      decisions: ['Added 3-bar Context Readiness indicator to prevent incomplete AI handoffs.'],
    },
    {
      id: 'task-4',
      title: 'Add 7-Day Sprint Timeline dual-lens view',
      description: 'Allow switching between execution stages (Board) and chronological due dates.',
      type: 'feature',
      status: 'in-progress',
      assignee: 'Claude',
      dueDate: getOffsetDateIso(1),
      createdDate: getOffsetDateIso(-2),
      promptsUsed: 1,
      context: `## Context\n**Background**\nProduct teams need both status columns and deadline visibility.\n\n**Constraints**\n- Reuse single task state without duplicating data\n\n**Tried so far**\n- Built 7-day horizontal grid mapped by ISO due date\n\n**Pick up**\nTest clicking timeline cards to open the edit drawer.`,
      contextUpdatedAt: new Date(Date.now() - 3600000).toISOString(),
      handoffHistory: ['Claude'],
      decisions: ['Kept timeline scoped to 7 days rather than a cluttered 30-day grid.'],
    },
    {
      id: 'task-5',
      title: 'Refine Gemini-style push sidebar reflow',
      description: 'Ensure expanding/collapsing the sidebar smoothly adjusts main content without overlap.',
      type: 'bug',
      status: 'review',
      assignee: 'Gemini',
      dueDate: getOffsetDateIso(1),
      createdDate: getOffsetDateIso(-1),
      promptsUsed: 2,
      context: `## Context\n**Background**\nOverlay sidebars cover board cards when expanded.\n\n**Constraints**\n- Use flex container so main workspace smoothly adjusts width\n\n**Tried so far**\n- Replaced fixed positioning with flex-shrink-0 transition\n\n**Pick up**\nVerify smooth transition on desktop viewports.`,
      contextUpdatedAt: new Date(Date.now() - 1800000).toISOString(),
      handoffHistory: ['Claude', 'Gemini'],
      decisions: ['Adopted Gemini-style push sidebar layout to prevent content overlap.'],
    },
    {
      id: 'task-6',
      title: 'Prevent accidental task deletion with Undo recovery',
      description: 'Replace blocking browser confirm() alerts with a 4-second Undo toast.',
      type: 'bug',
      status: 'review',
      assignee: 'GitHub Copilot',
      dueDate: getOffsetDateIso(2),
      createdDate: getOffsetDateIso(-1),
      promptsUsed: 2,
      context: `## Context\n**Background**\nNative confirm dialogs interrupt flow and feel dated.\n\n**Constraints**\n- Restore full task object including handoff history if Undo is clicked\n\n**Tried so far**\n- Implemented state snapshot recovery in toast notification\n\n**Pick up**\nConfirm toast auto-dismisses cleanly after 4.2 seconds.`,
      contextUpdatedAt: new Date(Date.now() - 900000).toISOString(),
      handoffHistory: ['DeepSite', 'GitHub Copilot'],
      decisions: [],
    },
    {
      id: 'task-7',
      title: 'Prepare SAP Business Suite UX portfolio walkthrough',
      description: 'Structure 3-part UX rationale: user pain, trade-offs, and AI Leaderboard metrics.',
      type: 'feature',
      status: 'todo',
      assignee: 'ChatGPT',
      dueDate: getOffsetDateIso(3),
      createdDate: getOffsetDateIso(0),
      promptsUsed: 1,
      context: DEFAULT_CONTEXT_TEMPLATE,
      contextUpdatedAt: new Date().toISOString(),
      handoffHistory: ['ChatGPT'],
      decisions: [],
    },
    {
      id: 'task-8',
      title: 'Audit keyboard shortcuts & reduced-motion accessibility',
      description: 'Verify N, /, F, and Esc shortcuts plus prefers-reduced-motion compliance.',
      type: 'feature',
      status: 'todo',
      assignee: 'Cursor',
      dueDate: getOffsetDateIso(4),
      createdDate: getOffsetDateIso(0),
      promptsUsed: 1,
      context: `## Context\n**Background**\nEnterprise tools require full keyboard operability and motion sensitivity.\n\n**Constraints**\n- Disable shortcuts when typing inside inputs or textareas\n\n**Tried so far**\n- Added tag-name guard on global keydown listener\n\n**Pick up**\nTest all shortcuts across Chrome and Safari.`,
      contextUpdatedAt: new Date().toISOString(),
      handoffHistory: ['Cursor'],
      decisions: [],
    },
  ];
}

const TASKS_STORAGE_KEY = 'vibeflow_tasks_v9';
const ANCHORS_STORAGE_KEY = 'vibeflow_anchors_v9';
const AI_METRICS_STORAGE_KEY = 'vibeflow_ai_metrics_v4';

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

function getCoachTip(contextText = '', tool = 'your AI teammate') {
  const text = contextText.toLowerCase();
  const hasBg = text.includes('**background**') && !text.includes('what are we building or fixing');
  const hasConstraints = text.includes('**constraints**') && text.length > 140;
  const hasTried = text.includes('**tried so far**') && !text.includes('initial setup complete');
  const hasPickUp = text.includes('**pick up**') && !text.includes('next step for the ai teammate');

  if (!hasBg) return `Add 1 sentence under Background so ${tool} knows the goal.`;
  if (!hasConstraints) return `Good start — add 1 constraint so ${tool} avoids guesswork.`;
  if (!hasTried) return `Note what you already tried so ${tool} doesn't repeat steps.`;
  if (!hasPickUp) return `Finish with a clear 'Pick up' action for ${tool}.`;
  return `Prompt readiness 3/3 — ready to copy to ${tool}.`;
}

function recommendAiTeammate(title = '', description = '', aiMetrics = []) {
  const text = `${title} ${description}`.toLowerCase();
  let preferred = 'Claude';
  let reason = 'highest overall 1-shot ship rate on your board';

  if (text.includes('bug') || text.includes('fix') || text.includes('storage') || text.includes('css') || text.includes('debug') || text.includes('audit')) {
    preferred = 'Cursor';
    reason = 'strongest track record on state logic, debugging, and CSS';
  } else if (text.includes('ux') || text.includes('token') || text.includes('design') || text.includes('color') || text.includes('accessibility') || text.includes('layout')) {
    preferred = 'Gemini';
    reason = 'top performer for UX heuristics, tokens, and design systems';
  } else if (text.includes('portfolio') || text.includes('walkthrough') || text.includes('write') || text.includes('case study') || text.includes('copy')) {
    preferred = 'ChatGPT';
    reason = 'best fit for structuring narrative walkthroughs and UX copy';
  } else if (text.includes('component') || text.includes('react') || text.includes('ui') || text.includes('modal') || text.includes('view')) {
    preferred = 'Claude';
    reason = 'highest 1-shot accuracy for clean React UI components';
  }

  const stat = aiMetrics.find((m) => m.tool === preferred);
  const rate = stat ? Math.round((stat.tasksCompleted / Math.max(1, stat.totalPrompts)) * 100) : 75;
  return { tool: preferred, reason, rate };
}

function getDueState(task, isNight) {
  if (task.status === 'done') {
    return {
      label: 'Shipped',
      badgeClass: isNight
        ? 'bg-[#4A7C59]/25 text-[#9FD5B0] border-[#4A7C59]/40'
        : 'bg-[#DCECE1] text-[#23472F] border-[#BEDBC7]',
    };
  }
  if (!task.dueDate) {
    return {
      label: 'No deadline',
      badgeClass: isNight
        ? 'bg-white/10 text-gray-300 border-white/10'
        : 'bg-black/5 text-[#5A6B5E] border-black/10',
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
      badgeClass: isNight
        ? 'bg-amber-500/20 text-amber-200 border-amber-500/35'
        : 'bg-[#FEF3C7] text-[#85581A] border-[#FDE68A]',
    };
  }
  if (diffDays <= 1) {
    return {
      label: diffDays === 0 ? 'Due today' : 'Due tomorrow',
      badgeClass: isNight
        ? 'bg-white/12 text-gray-200 border-white/20'
        : 'bg-[#E9F0E6] text-[#26382B] border-[#CEDCC9]',
    };
  }
  return {
    label: task.dueDate,
    badgeClass: isNight
      ? 'bg-white/8 text-gray-400 border-white/10'
      : 'bg-[#F4F7F2] text-[#5C6E60] border-[#DCE5D8]',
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

// Unified Modern Curved Icon Library (1.75px rounded strokes)
function Icon({ name, className = 'w-4 h-4' }) {
  const props = {
    className,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: '1.75',
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
  };

  switch (name) {
    case 'menu':
      return (
        <svg {...props}>
          <path d="M4 7h16M4 12h16M4 17h10" />
        </svg>
      );
    case 'board':
      return (
        <svg {...props}>
          <rect x="3" y="4" width="5" height="16" rx="2" />
          <rect x="10" y="4" width="5" height="11" rx="2" />
          <rect x="17" y="4" width="4" height="14" rx="2" />
        </svg>
      );
    case 'calendar':
      return (
        <svg {...props}>
          <rect x="3" y="5" width="18" height="16" rx="3.5" />
          <path d="M16 3v4M8 3v4M3 10h18" />
        </svg>
      );
    case 'trophy':
      return (
        <svg {...props}>
          <path d="M7 4h10v6a5 5 0 01-10 0V4z" />
          <path d="M7 6H4a1 1 0 00-1 1v1a3 3 0 003 3h1M17 6h3a1 1 0 011 1v1a3 3 0 01-3 3h-1M12 15v5M8 20h8" />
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
    case 'feather':
      return (
        <svg {...props}>
          <path d="M20.24 12.24a6 6 0 00-8.49-8.49L5 10.5V19h8.5z" />
          <path d="M16 8L2 22M17.5 15H9" />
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
          <rect x="9" y="9" width="11" height="11" rx="3" />
          <path d="M5 15H4a1.5 1.5 0 01-1.5-1.5v-9A1.5 1.5 0 014 3h9a1.5 1.5 0 011.5 1.5v1" />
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
    case 'message':
      return (
        <svg {...props}>
          <path d="M21 11.5a8.5 8.5 0 01-8.5 8.5 8.4 8.4 0 01-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 01-.9-3.8 8.5 8.5 0 018.5-8.5h.5a8.5 8.5 0 018 8v.5z" />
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

// Cute 3D Side-Profile Ladybug Mascot with Large Expressive Eyes (NO leaf)
function CuteLadybugMascot({ className = 'w-11 h-11', flying = false }) {
  const uid = useRef(`ladybug-${Math.random().toString(36).slice(2, 7)}`).current;
  return (
    <svg className={className} viewBox="0 0 86 68" fill="none">
      <defs>
        <radialGradient id={`${uid}-dome`} cx="38%" cy="24%" r="72%">
          <stop offset="0%" stopColor="#FF928C" />
          <stop offset="52%" stopColor="#F26A63" />
          <stop offset="100%" stopColor="#D64C45" />
        </radialGradient>
        <radialGradient id={`${uid}-head`} cx="35%" cy="28%" r="70%">
          <stop offset="0%" stopColor="#4A4E58" />
          <stop offset="100%" stopColor="#23262C" />
        </radialGradient>
      </defs>

      <ellipse cx="42" cy="61" rx="22" ry="4" fill="#161917" opacity="0.12" />

      <rect x="20" y="45" width="7" height="11" rx="3.5" transform="rotate(14 20 45)" fill="#2B2D34" stroke="#161917" strokeWidth="2.4" />
      <rect x="33" y="47" width="7" height="11" rx="3.5" transform="rotate(6 33 47)" fill="#2B2D34" stroke="#161917" strokeWidth="2.4" />
      <rect x="46" y="46" width="7" height="11" rx="3.5" transform="rotate(-10 46 46)" fill="#2B2D34" stroke="#161917" strokeWidth="2.4" />
      <rect x="59" y="42" width="7" height="10" rx="3.5" transform="rotate(-24 59 42)" fill="#2B2D34" stroke="#161917" strokeWidth="2.4" />

      {flying && (
        <g className="animate-bug-wing">
          <ellipse cx="32" cy="15" rx="15" ry="7" transform="rotate(-22 32 15)" fill="#FFFFFF" fillOpacity="0.9" stroke="#CBD5E1" strokeWidth="1.6" />
          <ellipse cx="42" cy="13" rx="13" ry="6" transform="rotate(-12 42 13)" fill="#F8FAFC" fillOpacity="0.82" stroke="#CBD5E1" strokeWidth="1.4" />
        </g>
      )}

      <path
        d="M14 43C14 24 27 12 44 12C56 12 65 20 67 32C68 41 61 50 45 50C25 50 14 48 14 43Z"
        fill={`url(#${uid}-dome)`}
        stroke="#161917"
        strokeWidth="2.8"
        strokeLinecap="round"
      />

      <path
        d="M31 15C41 16 49 20 55 26"
        stroke="#161917"
        strokeWidth="2.4"
        strokeLinecap="round"
      />

      <circle cx="23" cy="27" r="4.6" fill="#1E2025" />
      <circle cx="20" cy="39" r="4.2" fill="#1E2025" />
      <circle cx="32" cy="34" r="4.8" fill="#1E2025" />
      <circle cx="38" cy="43" r="4.2" fill="#1E2025" />
      <circle cx="43" cy="24" r="4.5" fill="#1E2025" />
      <ellipse cx="44" cy="14.2" rx="4.2" ry="2" fill="#1E2025" />

      <path
        d="M23 20C27 17 31 16 35 16"
        stroke="#FFD2CE"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <circle cx="39" cy="16.5" r="1.6" fill="#FFD2CE" />

      <path d="M54 24C54 18 56 15 59 14" stroke="#161917" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="60" cy="13.5" r="2.6" fill="#2B2D34" stroke="#161917" strokeWidth="2" />
      <path d="M63 26C64 21 67 18 70 18" stroke="#161917" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="71" cy="17.5" r="2.6" fill="#2B2D34" stroke="#161917" strokeWidth="2" />

      <ellipse
        cx="62"
        cy="36"
        rx="14.5"
        ry="13.2"
        fill={`url(#${uid}-head)`}
        stroke="#161917"
        strokeWidth="2.8"
      />

      {/* Big Expressive Eyes (White Sclera + Large Black Pupil + Bright Catchlights) */}
      <circle cx="57" cy="33.5" r="4.3" fill="#FFFFFF" stroke="#111215" strokeWidth="1.2" />
      <circle cx="57.7" cy="33.5" r="3.1" fill="#111215" />
      <circle cx="58.7" cy="32.2" r="1.45" fill="#FFFFFF" />
      <circle cx="56.5" cy="34.8" r="0.65" fill="#FFFFFF" />

      <circle cx="69.5" cy="33.5" r="4.3" fill="#FFFFFF" stroke="#111215" strokeWidth="1.2" />
      <circle cx="68.8" cy="33.5" r="3.1" fill="#111215" />
      <circle cx="69.8" cy="32.2" r="1.45" fill="#FFFFFF" />
      <circle cx="67.6" cy="34.8" r="0.65" fill="#FFFFFF" />

      <ellipse cx="55.2" cy="40.2" rx="2.8" ry="1.6" fill="#F27A74" />
      <ellipse cx="71.5" cy="39.5" rx="2.8" ry="1.6" fill="#F27A74" />

      <path
        d="M61.5 39C62.8 41.2 65.5 41.2 66.8 38.8"
        stroke="#111215"
        strokeWidth="2.3"
        strokeLinecap="round"
      />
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
            ? 'bg-amber-500/15 text-amber-200 border-amber-500/30'
            : 'bg-[#FEF3C7] text-[#85581A] border-[#FDE68A]'
          : isNight
          ? 'bg-white/10 text-gray-200 border-white/15'
          : 'bg-[#EEF3EB] text-[#2F4435] border-[#D8E3D2]'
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

  const [aiMetrics, setAiMetrics] = useState(() => {
    try {
      const saved = localStorage.getItem(AI_METRICS_STORAGE_KEY);
      return saved ? JSON.parse(saved) : INITIAL_AI_METRICS;
    } catch {
      return INITIAL_AI_METRICS;
    }
  });

  const [sidebarExpanded, setSidebarExpanded] = useState(true);
  const [viewMode, setViewMode] = useState('board'); // 'board' | 'timeline' | 'scoreboard'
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

  const [aiReplyPaste, setAiReplyPaste] = useState('');
  const [aiReplyOutcome, setAiReplyOutcome] = useState('worked');

  // Ladybug Flight State: { key: number, mode: 'glide' | 'celebrate' }
  const [bugFlight, setBugFlight] = useState(null);

  const [soundMode, setSoundMode] = useState('flutter');
  const audioCtxRef = useRef(null);
  const searchInputRef = useRef(null);

  const isNight = atmosphere === 'twilight';

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    type: 'feature',
    status: 'todo',
    assignee: AI_TEAMMATES[0],
    dueDate: '',
    promptsUsed: 1,
    context: DEFAULT_CONTEXT_TEMPLATE,
    contextUpdatedAt: null,
    handoffHistory: [AI_TEAMMATES[0]],
    decisions: [],
  });

  useEffect(() => {
    try {
      localStorage.setItem(TASKS_STORAGE_KEY, JSON.stringify(tasks));
    } catch {}
  }, [tasks]);

  useEffect(() => {
    try {
      localStorage.setItem(ANCHORS_STORAGE_KEY, JSON.stringify(anchors));
    } catch {}
  }, [anchors]);

  useEffect(() => {
    try {
      localStorage.setItem(AI_METRICS_STORAGE_KEY, JSON.stringify(aiMetrics));
    } catch {}
  }, [aiMetrics]);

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

  // Soft Organic Wing-Flutter Sound
  const playWingFlutterSound = (durationSec = 1.1) => {
    if (soundMode === 'off') return;
    const ctx = ensureAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const sampleRate = ctx.sampleRate;
    const bufferSize = Math.floor(sampleRate * durationSec);
    const buffer = ctx.createBuffer(1, bufferSize, sampleRate);
    const data = buffer.getChannelData(0);

    for (let i = 0; i < bufferSize; i++) {
      const t = i / sampleRate;
      const envelope = Math.sin((Math.PI * t) / durationSec);
      const wingbeat = 0.55 + 0.45 * Math.sin(2 * Math.PI * 26 * t);
      const white = Math.random() * 2 - 1;
      data[i] = white * envelope * wingbeat * 0.22;
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(320, now);
    filter.Q.setValueAtTime(1.8, now);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.35, now);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    noise.start(now);
  };

  // Smooth Stable Glide ('glide') or Celebratory Confetti Hover ('celebrate')
  const triggerLadybugFlight = (mode = 'glide', duration = 1.25) => {
    const flightKey = Date.now();
    setBugFlight({ key: flightKey, mode });
    playWingFlutterSound(duration);
    setTimeout(() => {
      setBugFlight((curr) => (curr?.key === flightKey ? null : curr));
    }, mode === 'celebrate' ? 3450 : 3250);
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
    setAiMetrics(INITIAL_AI_METRICS);
    setFilterAssignee('ALL');
    setFilterType('ALL');
    setSearchQuery('');
    setFocusMode(false);
    triggerLadybugFlight('glide', 1.1);
    showToast('Garden workspace restored.');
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
      `- **AI Teammate:** ${taskObj.assignee}`,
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

      if (taskObj.id) {
        setTasks((prev) =>
          prev.map((t) =>
            t.id === taskObj.id ? { ...t, promptsUsed: (t.promptsUsed || 1) + 1 } : t
          )
        );
      }
      if (taskObj.assignee) {
        setAiMetrics((prev) =>
          prev.map((m) =>
            m.tool === taskObj.assignee ? { ...m, totalPrompts: m.totalPrompts + 1 } : m
          )
        );
      }

      triggerLadybugFlight('glide', 1.2);
      showToast(`Context copied for ${taskObj.assignee} (+1 prompt tracked).`);
    } catch {
      showToast('Clipboard blocked by browser.');
    }
  };

  const openCreateModal = (defaultStage = 'todo') => {
    setEditingTaskId(null);
    setNewDecision('');
    setAiReplyPaste('');
    setAiReplyOutcome('worked');
    setFormData({
      title: '',
      description: '',
      type: 'feature',
      status: defaultStage,
      assignee: AI_TEAMMATES[0],
      dueDate: getOffsetDateIso(1),
      promptsUsed: 1,
      context: DEFAULT_CONTEXT_TEMPLATE,
      contextUpdatedAt: new Date().toISOString(),
      handoffHistory: [AI_TEAMMATES[0]],
      decisions: [],
    });
    setIsModalOpen(true);
  };

  const openEditModal = (task) => {
    setEditingTaskId(task.id);
    setNewDecision('');
    setAiReplyPaste('');
    setAiReplyOutcome('worked');
    setFormData({
      title: task.title,
      description: task.description || '',
      type: task.type || 'feature',
      status: task.status || 'todo',
      assignee: task.assignee || AI_TEAMMATES[0],
      dueDate: task.dueDate || '',
      promptsUsed: task.promptsUsed || 1,
      context: task.context ?? DEFAULT_CONTEXT_TEMPLATE,
      contextUpdatedAt: task.contextUpdatedAt || null,
      handoffHistory: task.handoffHistory || [task.assignee || AI_TEAMMATES[0]],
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

  const handleAutoLogAiReply = () => {
    if (!aiReplyPaste.trim()) return;
    const firstSentence = aiReplyPaste.trim().split(/[\n.!?]/)[0].slice(0, 110);
    const summaryLine =
      aiReplyOutcome === 'worked'
        ? `${formData.assignee} shipped: "${firstSentence}"`
        : `${formData.assignee} retry needed: "${firstSentence}"`;

    setFormData((prev) => ({
      ...prev,
      decisions: [...(prev.decisions || []), summaryLine],
      context: prev.context.includes('**Tried so far**')
        ? prev.context.replace('**Tried so far**', `**Tried so far**\n- ${summaryLine}`)
        : `${prev.context}\n\n- ${summaryLine}`,
      contextUpdatedAt: new Date().toISOString(),
    }));

    setAiMetrics((prev) =>
      prev.map((m) => {
        if (m.tool !== formData.assignee) return m;
        return {
          ...m,
          totalPrompts: m.totalPrompts + 1,
          tasksCompleted: aiReplyOutcome === 'worked' ? m.tasksCompleted + 1 : m.tasksCompleted,
          workedPrompt: aiReplyOutcome === 'worked' ? firstSentence : m.workedPrompt,
          failedPrompt: aiReplyOutcome === 'retry' ? firstSentence : m.failedPrompt,
        };
      })
    );

    setAiReplyPaste('');
    playWingFlutterSound(0.55);
    showToast(`Auto-logged ${formData.assignee}'s outcome & updated Leaderboard.`);
  };

  const handleSaveTask = (e) => {
    e.preventDefault();
    if (!formData.title.trim()) return;
    const nowIso = new Date().toISOString();

    if (editingTaskId) {
      const existing = tasks.find((t) => t.id === editingTaskId);
      const justShipped = existing && existing.status !== 'done' && formData.status === 'done';

      setTasks((prev) =>
        prev.map((t) => {
          if (t.id !== editingTaskId) return t;
          const contextChanged = (t.context || '') !== formData.context;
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
            promptsUsed: Number(formData.promptsUsed) || 1,
            context: formData.context,
            contextUpdatedAt: contextChanged ? nowIso : t.contextUpdatedAt || nowIso,
            handoffHistory: updatedTrail,
            decisions: formData.decisions || [],
          };
        })
      );

      if (justShipped) {
        setAiMetrics((prev) =>
          prev.map((m) =>
            m.tool === formData.assignee ? { ...m, tasksCompleted: m.tasksCompleted + 1 } : m
          )
        );
        setCelebrateTaskId(editingTaskId);
        setTimeout(() => setCelebrateTaskId(null), 850);
        triggerLadybugFlight('celebrate', 1.45);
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
        promptsUsed: Number(formData.promptsUsed) || 1,
        context: formData.context,
        contextUpdatedAt: nowIso,
        handoffHistory: [formData.assignee],
        decisions: formData.decisions || [],
      };
      setTasks((prev) => [newTask, ...prev]);
      triggerLadybugFlight('glide', 1.15);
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
    triggerLadybugFlight('glide', 1.15);
    showToast(`Baton passed to ${newAssignee}`);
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
      const movedTask = tasks.find((t) => t.id === draggedTaskId);
      const alreadyDone = movedTask?.status === 'done';

      setTasks((prev) =>
        prev.map((t) => (t.id === draggedTaskId ? { ...t, status: targetStageId } : t))
      );

      if (targetStageId === 'done') {
        if (!alreadyDone && movedTask?.assignee) {
          setAiMetrics((prev) =>
            prev.map((m) =>
              m.tool === movedTask.assignee ? { ...m, tasksCompleted: m.tasksCompleted + 1 } : m
            )
          );
        }
        setCelebrateTaskId(draggedTaskId);
        setTimeout(() => setCelebrateTaskId(null), 850);
        const msg = WIN_MESSAGES[Math.floor(Math.random() * WIN_MESSAGES.length)];
        triggerLadybugFlight('celebrate', 1.45);
        showToast(msg);
      } else {
        const label = STAGES.find((s) => s.id === targetStageId)?.label || targetStageId;
        playWingFlutterSound(0.5);
        showToast(`Moved to ${label}`);
      }
    }
    setDraggedTaskId(null);
    setDragOverStage(null);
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
  const reviewCount = tasks.filter((t) => t.status === 'review').length;
  const inProgressCount = tasks.filter((t) => t.status === 'in-progress').length;

  const weightedPoints = tasks.reduce((acc, t) => {
    if (t.status === 'done') return acc + 1;
    if (t.status === 'review') return acc + 0.7;
    if (t.status === 'in-progress') return acc + 0.4;
    return acc;
  }, 0);
  const momentumPct = tasks.length ? Math.round((weightedPoints / tasks.length) * 100) : 0;

  const rankedAiTools = [...aiMetrics].sort(
    (a, b) => b.tasksCompleted / b.totalPrompts - a.tasksCompleted / a.totalPrompts
  );

  const topAi = rankedAiTools[0];
  const topAiRate = topAi ? Math.round((topAi.tasksCompleted / Math.max(1, topAi.totalPrompts)) * 100) : 0;
  const standupLine =
    reviewCount > 0
      ? `${reviewCount} task${reviewCount > 1 ? 's' : ''} in Review awaiting your sign-off · ${topAi?.tool} leads your AI team with a ${topAiRate}% 1-shot rate.`
      : inProgressCount > 0
      ? `${inProgressCount} active task${inProgressCount > 1 ? 's' : ''} running with your AI teammates · ${topAi?.tool} is #1 on your Leaderboard.`
      : `All caught up! ${completedCount} tasks shipped with ${topAi?.tool} leading efficiency.`;

  const matchmaker = recommendAiTeammate(formData.title, formData.description, aiMetrics);

  const next7Days = getNext7Days();
  const glassClass = isNight ? 'glass-surface-night' : 'glass-surface-day';
  const cardClass = isNight ? 'task-card-night' : 'task-card-day';
  const mutedText = isNight ? 'text-gray-400' : 'text-[#5A6B5E]';
  const primaryText = isNight ? 'text-gray-100' : 'text-[#161917]';

  const featureCount = tasks.filter((t) => t.type === 'feature').length;
  const bugCount = tasks.filter((t) => t.type === 'bug').length;

  return (
    <div className={`${isNight ? 'theme-twilight' : 'theme-daylight'} min-h-screen font-body transition-colors duration-300 flex flex-col lg:flex-row`}>
      {/* SMOOTH STABLE 3D LADYBUG FLIGHT + CONFETTI BURST ON DONE */}
      {bugFlight && (
        <div
          key={bugFlight.key}
          aria-hidden="true"
          className={bugFlight.mode === 'celebrate' ? 'animate-bug-celebrate' : 'animate-bug-glide'}
        >
          <div className="relative flex items-center justify-center">
            {bugFlight.mode === 'celebrate' &&
              CONFETTI_PETALS.map((petal, idx) => (
                <span
                  key={idx}
                  className={`confetti-piece ${petal.shape}`}
                  style={{
                    backgroundColor: petal.color,
                    '--tx': petal.tx,
                    '--ty': petal.ty,
                    '--rot': petal.rot,
                  }}
                />
              ))}
            <CuteLadybugMascot className="w-24 h-24 drop-shadow-xl" flying={true} />
          </div>
        </div>
      )}

      {/* Toast Notification */}
      {toast && (
        <div className="animate-toast fixed bottom-6 right-6 z-50 flex items-center gap-3 px-4 py-2.5 rounded-full bg-[#161917] text-white text-xs font-medium shadow-xl border border-white/15">
          <span>{toast.message}</span>
          {toast.undoTask && (
            <button
              type="button"
              onClick={handleUndoDelete}
              className="px-2.5 py-0.5 rounded-full bg-white text-[#161917] font-bold hover:opacity-90 cursor-pointer"
            >
              Undo
            </button>
          )}
        </div>
      )}

      {/* GEMINI-STYLE PUSH EXPANDABLE SIDEBAR */}
      <aside
        className={`${glassClass} shrink-0 lg:sticky lg:top-0 lg:h-screen flex flex-col justify-between p-3.5 border-b lg:border-b-0 lg:border-r transition-all duration-300 ease-out ${
          isNight ? 'border-white/10' : 'border-black/6'
        } ${sidebarExpanded ? 'w-full lg:w-64' : 'w-full lg:w-[74px]'}`}
      >
        <div className="space-y-5">
          {/* Top Hamburger Toggle + Brand + Pure Flight Ladybug */}
          <div className={`flex items-center ${sidebarExpanded ? 'justify-between px-1' : 'flex-col gap-3'} pt-1`}>
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => setSidebarExpanded((prev) => !prev)}
                title={sidebarExpanded ? 'Collapse menu' : 'Expand menu'}
                aria-label="Toggle sidebar"
                className={`w-9 h-9 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
                  isNight ? 'hover:bg-white/10 text-gray-200' : 'hover:bg-black/5 text-[#161917]'
                }`}
              >
                <Icon name="menu" className="w-4 h-4" />
              </button>

              {sidebarExpanded && (
                <span className={`text-lg font-bold font-heading tracking-tight ${primaryText}`}>
                  VibeFlow
                </span>
              )}
            </div>

            <button
              type="button"
              onClick={() => triggerLadybugFlight('glide', 1.25)}
              title="Click Ladybug to glide smoothly across the garden!"
              className={`p-1 rounded-full transition-transform hover:scale-110 active:scale-95 cursor-pointer ${
                isNight ? 'hover:bg-white/10' : 'hover:bg-black/5'
              }`}
            >
              <CuteLadybugMascot className="w-10 h-10 animate-bug-idle" />
            </button>
          </div>

          {/* Primary Black CTA */}
          <div>
            <button
              type="button"
              onClick={() => openCreateModal('todo')}
              title="New Task (N)"
              className={`w-full py-2.5 rounded-full bg-[#161917] text-white text-xs font-semibold shadow-sm hover:bg-[#2A2F2C] transition-all cursor-pointer flex items-center justify-center gap-2 ${
                sidebarExpanded ? 'px-4' : 'px-0'
              }`}
            >
              <Icon name="plus" className="w-4 h-4 shrink-0" />
              {sidebarExpanded && <span>New Task</span>}
            </button>
          </div>

          {/* Section 1: Views */}
          <div>
            {sidebarExpanded && (
              <div className={`px-3 mb-1.5 text-[10px] font-bold uppercase tracking-wider ${mutedText}`}>
                Views
              </div>
            )}
            <nav className="space-y-1">
              {[
                { id: 'board', label: 'Kanban Board', icon: 'board', meta: tasks.length },
                { id: 'timeline', label: '7-Day Timeline', icon: 'calendar', meta: 'Week' },
                { id: 'scoreboard', label: 'AI Leaderboard', icon: 'trophy', meta: `#1 ${rankedAiTools[0]?.tool}` },
              ].map((nav) => {
                const active = viewMode === nav.id;
                return (
                  <button
                    key={nav.id}
                    type="button"
                    onClick={() => setViewMode(nav.id)}
                    title={nav.label}
                    className={`w-full flex items-center ${
                      sidebarExpanded ? 'justify-between px-3' : 'justify-center px-0'
                    } py-2.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#161917] text-white'
                        : `${primaryText} ${isNight ? 'hover:bg-white/8' : 'hover:bg-black/5'}`
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <Icon name={nav.icon} className="w-4 h-4 shrink-0" />
                      {sidebarExpanded && <span>{nav.label}</span>}
                    </span>
                    {sidebarExpanded && <span className="text-[11px] opacity-75">{nav.meta}</span>}
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Section 2: Filter */}
          <div>
            {sidebarExpanded && (
              <div className={`px-3 mb-1.5 text-[10px] font-bold uppercase tracking-wider ${mutedText}`}>
                Filter
              </div>
            )}
            <div className="space-y-1">
              {[
                { id: 'ALL', label: 'All Tasks', icon: 'layers', count: tasks.length },
                { id: 'feature', label: 'Features', icon: 'sparkles', count: featureCount },
                { id: 'bug', label: 'Bugs', icon: 'bug', count: bugCount },
              ].map((item) => {
                const active = filterType === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setFilterType(item.id)}
                    title={item.label}
                    className={`w-full flex items-center ${
                      sidebarExpanded ? 'justify-between px-3' : 'justify-center px-0'
                    } py-2 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#161917] text-white'
                        : `${primaryText} ${isNight ? 'hover:bg-white/8' : 'hover:bg-black/5'}`
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <Icon name={item.icon} className="w-4 h-4 shrink-0" />
                      {sidebarExpanded && <span>{item.label}</span>}
                    </span>
                    {sidebarExpanded && <span className="text-[11px] opacity-75">{item.count}</span>}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Section 3: Workspace */}
          <div>
            {sidebarExpanded && (
              <div className={`px-3 mb-1.5 text-[10px] font-bold uppercase tracking-wider ${mutedText}`}>
                Workspace
              </div>
            )}
            <div className="space-y-1">
              <button
                type="button"
                onClick={() => setFocusMode((f) => !f)}
                title="Focus Mode (Shortcut: F)"
                className={`w-full flex items-center ${
                  sidebarExpanded ? 'justify-between px-3' : 'justify-center px-0'
                } py-2 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                  focusMode
                    ? 'bg-[#161917] text-white'
                    : `${primaryText} ${isNight ? 'hover:bg-white/8' : 'hover:bg-black/5'}`
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <Icon name="focus" className="w-4 h-4 shrink-0" />
                  {sidebarExpanded && <span>Focus Mode</span>}
                </span>
                {sidebarExpanded && <span className="text-[10px] opacity-75">{focusMode ? 'ON' : 'F'}</span>}
              </button>

              <button
                type="button"
                onClick={() => {
                  const next = soundMode === 'flutter' ? 'off' : 'flutter';
                  setSoundMode(next);
                  if (next === 'flutter') setTimeout(() => playWingFlutterSound(0.55), 50);
                }}
                title="Toggle Wing-Flutter Audio"
                className={`w-full flex items-center ${
                  sidebarExpanded ? 'justify-between px-3' : 'justify-center px-0'
                } py-2 rounded-full text-xs font-semibold transition-colors cursor-pointer ${primaryText} ${
                  isNight ? 'hover:bg-white/8' : 'hover:bg-black/5'
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <Icon name={soundMode === 'flutter' ? 'feather' : 'mute'} className="w-4 h-4 shrink-0" />
                  {sidebarExpanded && <span>Wing Flutter</span>}
                </span>
                {sidebarExpanded && (
                  <span className="text-[11px] opacity-75">{soundMode === 'flutter' ? 'On' : 'Off'}</span>
                )}
              </button>

              <button
                type="button"
                onClick={() => setAtmosphere(isNight ? 'daylight' : 'twilight')}
                title="Switch Morning Meadow / Evening Garden"
                className={`w-full flex items-center ${
                  sidebarExpanded ? 'justify-between px-3' : 'justify-center px-0'
                } py-2 rounded-full text-xs font-semibold transition-colors cursor-pointer ${primaryText} ${
                  isNight ? 'hover:bg-white/8' : 'hover:bg-black/5'
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <Icon name={isNight ? 'sun' : 'moon'} className="w-4 h-4 shrink-0" />
                  {sidebarExpanded && <span>Garden Light</span>}
                </span>
                {sidebarExpanded && (
                  <span className="text-[11px] opacity-75">{isNight ? 'Evening' : 'Meadow'}</span>
                )}
              </button>
            </div>
          </div>
        </div>

        {sidebarExpanded && (
          <div className="pt-3 border-t border-black/6">
            <button
              type="button"
              onClick={handleResetDemoData}
              className={`w-full py-1.5 px-3 rounded-full text-[11px] font-medium hover:underline cursor-pointer ${mutedText}`}
            >
              Reset Demo Data
            </button>
          </div>
        )}
      </aside>

      {/* MAIN CONTENT AREA */}
      <div className="flex-1 min-w-0 p-4 sm:p-6 md:p-8">
        <div className="max-w-[1380px] mx-auto">
          {/* Header with Morning Garden Standup Companion */}
          <header className={`${glassClass} rounded-[26px] p-5 sm:p-6 mb-6`}>
            <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
              <div>
                <h1 className={`text-2xl sm:text-3xl font-bold font-heading tracking-tight ${primaryText}`}>
                  Ready to build, Rutuja?
                </h1>
                <div className="flex items-center gap-2 mt-1.5">
                  <CuteLadybugMascot className="w-6 h-6 shrink-0" />
                  <p className={`text-xs sm:text-sm ${mutedText}`}>
                    {standupLine}
                  </p>
                </div>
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
                        : 'bg-white border border-black/10 text-[#161917] placeholder:text-[#849488] focus:border-[#161917]'
                    }`}
                  />
                </div>

                <button
                  type="button"
                  onClick={() => openCreateModal('todo')}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#161917] text-white text-xs font-semibold shadow-sm hover:bg-[#2A2F2C] cursor-pointer"
                >
                  <Icon name="plus" className="w-3.5 h-3.5" />
                  <span>New Task</span>
                </button>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between text-[11px] font-medium mb-1.5">
                <span className={mutedText}>
                  Sprint Momentum ({completedCount} of {tasks.length} shipped)
                </span>
                <span className={`font-bold ${primaryText}`}>{momentumPct}%</span>
              </div>
              <div className={`w-full h-2.5 rounded-full overflow-hidden ${isNight ? 'bg-white/10' : 'bg-black/8'}`}>
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#8EB69B] via-[#4A7C59] to-[#161917] transition-all duration-500 ease-out"
                  style={{ width: `${momentumPct}%` }}
                />
              </div>
            </div>
          </header>

          {/* Deliverable Anchor Board */}
          {viewMode !== 'scoreboard' && (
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
                            isLinked ? 'bg-[#4A7C59] ring-4 ring-[#4A7C59]/20' : 'border border-gray-400'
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
                              : 'bg-[#F4F7F2] border border-black/8 text-[#161917] focus:bg-white focus:border-[#161917]'
                          }`}
                        />
                        {isLinked && (
                          <a
                            href={anchor.url}
                            target="_blank"
                            rel="noreferrer"
                            className={`p-1.5 rounded-lg flex items-center justify-center ${
                              isNight ? 'bg-white/10 text-white hover:bg-white/20' : 'bg-[#F4F7F2] text-[#161917] hover:bg-[#161917] hover:text-white'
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
          )}

          {/* Unified AI Teammates Filter Strip */}
          {viewMode !== 'scoreboard' && (
            <section className="flex flex-wrap items-center justify-between gap-3 mb-5 px-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className={`text-xs font-semibold mr-1 ${mutedText}`}>AI Teammates:</span>
                <button
                  type="button"
                  onClick={() => setFilterAssignee('ALL')}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold cursor-pointer transition-colors ${
                    filterAssignee === 'ALL'
                      ? 'bg-[#161917] text-white'
                      : isNight
                      ? 'bg-white/10 text-gray-300 hover:bg-white/15'
                      : 'bg-white/85 text-[#4A5A4E] hover:text-[#161917]'
                  }`}
                >
                  All ({tasks.length})
                </button>
                {AI_TEAMMATES.map((ai) => {
                  const activeCount = tasks.filter(
                    (t) => t.assignee === ai && t.status !== 'done'
                  ).length;
                  const isSelected = filterAssignee === ai;
                  return (
                    <button
                      key={ai}
                      type="button"
                      onClick={() => setFilterAssignee(isSelected ? 'ALL' : ai)}
                      className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs cursor-pointer transition-colors ${
                        isSelected
                          ? 'bg-[#161917] text-white'
                          : isNight
                          ? 'bg-white/10 text-gray-200 hover:bg-white/15'
                          : 'bg-white/85 text-[#161917] hover:bg-white'
                      }`}
                    >
                      <span
                        className={`w-5 h-5 rounded-full text-[10px] font-bold flex items-center justify-center ${
                          isSelected ? 'bg-white/20 text-white' : 'bg-[#E5ECE1] text-[#161917]'
                        }`}
                      >
                        {getInitials(ai)}
                      </span>
                      <span className="font-semibold">{ai}</span>
                      <span className="text-[11px] opacity-75">({activeCount})</span>
                    </button>
                  );
                })}
              </div>
            </section>
          )}

          {/* VIEW 1: 4-COLUMN KANBAN BOARD */}
          {viewMode === 'board' && (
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
                      isDropTarget ? 'ring-2 ring-[#161917] scale-[1.01]' : ''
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
                            ? 'bg-white/10 text-gray-200 hover:bg-white hover:text-[#161917]'
                            : 'bg-white text-[#161917] hover:bg-[#161917] hover:text-white'
                        }`}
                      >
                        <Icon name="plus" className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="flex flex-col gap-3 flex-1">
                      {columnTasks.length === 0 ? (
                        <div className={`flex-1 flex items-center justify-center rounded-2xl border border-dashed p-4 text-center text-xs ${
                          isNight ? 'border-white/15 text-gray-400' : 'border-black/15 bg-white/35 text-[#5A6B5E]'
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
                              } ${isCelebrating ? 'animate-celebrate ring-2 ring-[#4A7C59]' : ''}`}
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
                                      ? 'bg-[#161917] text-white font-semibold'
                                      : isNight
                                      ? 'bg-white/10 text-gray-200 hover:bg-white hover:text-[#161917]'
                                      : 'bg-[#F2F6F0] text-[#161917] hover:bg-[#161917] hover:text-white'
                                  }`}
                                >
                                  <Icon name={isCopied ? 'check' : 'copy'} className="w-3 h-3" />
                                  <span>{isCopied ? 'Copied' : 'Copy Context'}</span>
                                </button>

                                <div
                                  title={`Prompt readiness: ${contextScore}/3 sections filled · ${task.promptsUsed || 1} prompt(s)`}
                                  className="flex items-center gap-1"
                                >
                                  {[1, 2, 3].map((bar) => (
                                    <span
                                      key={bar}
                                      className={`w-3 h-1.5 rounded-full transition-colors ${
                                        bar <= contextScore
                                          ? 'bg-[#4A7C59]'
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
                                  <span className="w-6 h-6 shrink-0 rounded-full bg-[#161917] text-white text-[10px] font-bold flex items-center justify-center">
                                    {getInitials(task.assignee)}
                                  </span>
                                  <span className={`text-xs font-medium truncate ${primaryText}`}>
                                    {task.assignee}
                                  </span>
                                </div>

                                <select
                                  aria-label="Hand off to AI teammate"
                                  value={task.assignee}
                                  onChange={(e) => handleQuickHandoff(e, task.id, e.target.value)}
                                  className={`text-[11px] rounded-full px-2 py-1 focus:outline-none cursor-pointer ${
                                    isNight
                                      ? 'bg-white/10 text-gray-300 hover:text-white'
                                      : 'bg-[#F2F6F0] text-[#4A5A4E] hover:text-[#161917]'
                                  }`}
                                >
                                  {AI_TEAMMATES.map((ai) => (
                                    <option key={ai} value={ai}>
                                      → {ai.split(' ')[0]}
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
          )}

          {/* VIEW 2: 7-DAY SPRINT TIMELINE */}
          {viewMode === 'timeline' && (
            <main className={`${glassClass} rounded-[26px] p-5 overflow-x-auto`}>
              <div className="min-w-[880px]">
                <div className={`grid grid-cols-7 gap-3 pb-3 mb-4 border-b ${isNight ? 'border-white/10' : 'border-black/10'}`}>
                  {next7Days.map((day) => (
                    <div
                      key={day.iso}
                      className={`px-3 py-2 rounded-xl text-xs font-bold font-heading ${
                        day.isToday
                          ? 'bg-[#161917] text-white'
                          : isNight
                          ? 'bg-white/10 text-gray-200'
                          : 'bg-white/80 text-[#161917]'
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
                          isNight ? 'bg-white/5' : 'bg-white/45'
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

          {/* VIEW 3: AUTOMATED TRADITIONAL AI LEADERBOARD TABLE */}
          {viewMode === 'scoreboard' && (
            <main>
              <section className={`${glassClass} rounded-[26px] overflow-hidden`}>
                <div className={`px-6 py-5 border-b flex flex-wrap items-center justify-between gap-4 ${isNight ? 'border-white/10' : 'border-black/8'}`}>
                  <div className="flex items-center gap-3.5">
                    <CuteLadybugMascot className="w-12 h-12 shrink-0 animate-bug-idle" />
                    <div>
                      <h2 className={`text-lg font-bold font-heading ${primaryText}`}>
                        AI Teammate Leaderboard
                      </h2>
                      <p className={`text-xs mt-0.5 ${mutedText}`}>
                        Automatically updated whenever you copy prompt context or ship tasks to Done.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className={`text-[11px] font-bold uppercase tracking-wider border-b ${isNight ? 'border-white/10 text-gray-400 bg-white/5' : 'border-black/8 text-[#5A6B5E] bg-[#F6F9F4]'}`}>
                        <th className="py-3.5 px-6">Rank</th>
                        <th className="py-3.5 px-4">AI Teammate</th>
                        <th className="py-3.5 px-4 text-center">Tasks Shipped</th>
                        <th className="py-3.5 px-4 text-center">Prompts Used</th>
                        <th className="py-3.5 px-4 text-center">1-Shot Rate</th>
                        <th className="py-3.5 px-4">Prompt Pattern That Worked</th>
                        <th className="py-3.5 px-6">What Needed Rework</th>
                      </tr>
                    </thead>
                    <tbody className={`divide-y text-xs ${isNight ? 'divide-white/8' : 'divide-black/6'}`}>
                      {rankedAiTools.map((ai, index) => {
                        const rate = Math.round((ai.tasksCompleted / Math.max(1, ai.totalPrompts)) * 100);
                        const isTop = index === 0;
                        return (
                          <tr
                            key={ai.tool}
                            className={`transition-colors ${
                              isNight ? 'hover:bg-white/5' : 'hover:bg-[#F8FAF6]'
                            }`}
                          >
                            <td className="py-4 px-6 font-bold">
                              <span
                                className={`inline-flex items-center justify-center w-7 h-7 rounded-full text-xs ${
                                  isTop
                                    ? 'bg-[#161917] text-white'
                                    : isNight
                                    ? 'bg-white/10 text-gray-300'
                                    : 'bg-[#E9F0E6] text-[#161917]'
                                }`}
                              >
                                {index + 1}
                              </span>
                            </td>
                            <td className="py-4 px-4">
                              <div className={`font-bold font-heading text-sm ${primaryText}`}>
                                {ai.tool}
                              </div>
                              <div className={`text-[11px] ${mutedText}`}>{ai.specialty}</div>
                            </td>
                            <td className={`py-4 px-4 text-center font-semibold ${primaryText}`}>
                              {ai.tasksCompleted}
                            </td>
                            <td className={`py-4 px-4 text-center ${mutedText}`}>
                              {ai.totalPrompts}
                            </td>
                            <td className="py-4 px-4 text-center">
                              <span className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${
                                isTop
                                  ? 'bg-[#DCECE1] text-[#23472F]'
                                  : isNight
                                  ? 'bg-white/10 text-gray-200'
                                  : 'bg-[#F2F6F0] text-[#161917]'
                              }`}>
                                {rate}%
                              </span>
                            </td>
                            <td className={`py-4 px-4 max-w-xs leading-relaxed ${primaryText}`}>
                              {ai.workedPrompt}
                            </td>
                            <td className={`py-4 px-6 max-w-xs leading-relaxed ${mutedText}`}>
                              {ai.failedPrompt}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </section>
            </main>
          )}
        </div>
      </div>

      {/* Edit / Create Task Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 backdrop-blur-xs p-4 overflow-y-auto">
          <div className={`w-full max-w-2xl rounded-[26px] border shadow-2xl p-6 my-8 ${
            isNight ? 'bg-[#1B231E] border-white/15 text-gray-100' : 'bg-white border-black/10 text-[#161917]'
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
                  isNight ? 'bg-white/10 text-gray-300 hover:text-white' : 'bg-[#F2F6F0] text-[#4A5A4E] hover:text-[#161917]'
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
                  placeholder="e.g., Fix mobile navigation alignment"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className={`w-full rounded-xl px-3 py-2 text-sm focus:outline-none ${
                    isNight ? 'bg-white/10 border border-white/10 text-white' : 'bg-[#F4F7F2] border border-black/10 text-[#161917] focus:bg-white'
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
                    isNight ? 'bg-white/10 border border-white/10 text-white' : 'bg-[#F4F7F2] border border-black/10 text-[#161917] focus:bg-white'
                  }`}
                />
              </div>

              {/* Smart AI Matchmaker Suggestion Pill */}
              {formData.title.trim().length > 2 && formData.assignee !== matchmaker.tool && (
                <div className={`flex flex-wrap items-center justify-between gap-2 px-3.5 py-2.5 rounded-2xl text-xs border ${
                  isNight
                    ? 'bg-white/8 border-white/15 text-gray-200'
                    : 'bg-[#F2F6F0] border-[#D3E0CE] text-[#161917]'
                }`}>
                  <div className="flex items-center gap-2.5">
                    <CuteLadybugMascot className="w-7 h-7 shrink-0" />
                    <span>
                      <strong>Matchmaker:</strong> {matchmaker.tool} ({matchmaker.rate}% 1-shot rate) is {matchmaker.reason}.
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, assignee: matchmaker.tool })}
                    className="px-3 py-1 rounded-full bg-[#161917] text-white text-[11px] font-semibold hover:bg-[#2A2F2C] cursor-pointer"
                  >
                    Assign {matchmaker.tool}
                  </button>
                </div>
              )}

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div>
                  <label className="block text-xs font-semibold mb-1">Type</label>
                  <select
                    value={formData.type}
                    onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                    className={`w-full rounded-xl px-2.5 py-2 text-xs ${
                      isNight ? 'bg-white/10 border border-white/10 text-white' : 'bg-[#F4F7F2] border border-black/10 text-[#161917]'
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
                      isNight ? 'bg-white/10 border border-white/10 text-white' : 'bg-[#F4F7F2] border border-black/10 text-[#161917]'
                    }`}
                  >
                    {STAGES.map((s) => (
                      <option key={s.id} value={s.id}>{s.label}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold mb-1">AI Teammate</label>
                  <select
                    value={formData.assignee}
                    onChange={(e) => setFormData({ ...formData, assignee: e.target.value })}
                    className={`w-full rounded-xl px-2.5 py-2 text-xs ${
                      isNight ? 'bg-white/10 border border-white/10 text-white' : 'bg-[#F4F7F2] border border-black/10 text-[#161917]'
                    }`}
                  >
                    {AI_TEAMMATES.map((ai) => (
                      <option key={ai} value={ai}>{ai}</option>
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
                      isNight ? 'bg-white/10 border border-white/10 text-white' : 'bg-[#F4F7F2] border border-black/10 text-[#161917]'
                    }`}
                  />
                </div>
              </div>

              {/* Paste AI Reply & Auto-Log */}
              <div className={`pt-3 border-t ${isNight ? 'border-white/10' : 'border-black/10'}`}>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-xs font-semibold flex items-center gap-1.5">
                    <Icon name="message" className="w-3.5 h-3.5" />
                    <span>Paste {formData.assignee}&apos;s Reply / Outcome (Auto-Logs &amp; Scores)</span>
                  </label>
                </div>
                <div className="flex flex-wrap gap-2">
                  <input
                    type="text"
                    placeholder={`Paste what ${formData.assignee} delivered or where it got stuck...`}
                    value={aiReplyPaste}
                    onChange={(e) => setAiReplyPaste(e.target.value)}
                    className={`flex-1 min-w-[200px] rounded-xl px-3 py-1.5 text-xs focus:outline-none ${
                      isNight ? 'bg-white/10 border border-white/10 text-white' : 'bg-[#F4F7F2] border border-black/10 text-[#161917] focus:bg-white'
                    }`}
                  />
                  <select
                    value={aiReplyOutcome}
                    onChange={(e) => setAiReplyOutcome(e.target.value)}
                    className={`rounded-xl px-2.5 py-1.5 text-xs font-semibold ${
                      isNight ? 'bg-white/10 border border-white/10 text-white' : 'bg-[#F4F7F2] border border-black/10 text-[#161917]'
                    }`}
                  >
                    <option value="worked">Worked ✓</option>
                    <option value="retry">Needed Retry</option>
                  </select>
                  <button
                    type="button"
                    onClick={handleAutoLogAiReply}
                    className="px-3 py-1.5 rounded-xl bg-[#161917] text-white text-xs font-semibold hover:bg-[#2A2F2C] cursor-pointer"
                  >
                    Auto-Log
                  </button>
                </div>
              </div>

              {/* Decision Log */}
              <div className={`pt-2 border-t ${isNight ? 'border-white/10' : 'border-black/10'}`}>
                <label className="block text-xs font-semibold mb-1.5">
                  Decision Log
                </label>
                <div className="flex gap-2 mb-2">
                  <input
                    type="text"
                    placeholder="Add a manual design trade-off or pivot note..."
                    value={newDecision}
                    onChange={(e) => setNewDecision(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        handleAddDecision();
                      }
                    }}
                    className={`flex-1 rounded-xl px-3 py-1.5 text-xs focus:outline-none ${
                      isNight ? 'bg-white/10 border border-white/10 text-white' : 'bg-[#F4F7F2] border border-black/10 text-[#161917] focus:bg-white'
                    }`}
                  />
                  <button
                    type="button"
                    onClick={handleAddDecision}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold cursor-pointer ${
                      isNight ? 'bg-white/15 text-white hover:bg-white/25' : 'bg-[#F2F6F0] text-[#161917] hover:bg-[#161917] hover:text-white'
                    }`}
                  >
                    + Log
                  </button>
                </div>
                {formData.decisions && formData.decisions.length > 0 && (
                  <ul className={`space-y-1 text-xs rounded-xl p-2.5 ${isNight ? 'bg-white/5 text-gray-300' : 'bg-[#F6F9F4] text-[#4A5A4E]'}`}>
                    {formData.decisions.map((item, idx) => (
                      <li key={idx}>• {item}</li>
                    ))}
                  </ul>
                )}
              </div>

              {/* Prompt Context */}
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
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#161917] text-white text-xs font-semibold cursor-pointer"
                  >
                    <Icon name={copiedId === 'modal' ? 'check' : 'copy'} className="w-3.5 h-3.5" />
                    <span>{copiedId === 'modal' ? 'Copied' : 'Copy Context'}</span>
                  </button>
                </div>

                <div className={`mb-2 flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs border ${
                  isNight
                    ? 'bg-white/8 border-white/15 text-gray-200'
                    : 'bg-[#F4F7F2] border-black/8 text-[#161917]'
                }`}>
                  <CuteLadybugMascot className="w-7 h-7 shrink-0" />
                  <span>{getCoachTip(formData.context, formData.assignee)}</span>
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
                    isNight ? 'bg-white/10 border border-white/10 text-white' : 'bg-[#F4F7F2] border border-black/10 text-[#161917] focus:bg-white'
                  }`}
                />
              </div>

              <div className={`pt-4 border-t flex items-center justify-between ${isNight ? 'border-white/10' : 'border-black/10'}`}>
                {editingTaskId ? (
                  <button
                    type="button"
                    onClick={handleDeleteTask}
                    className="px-3.5 py-2 rounded-full text-xs font-semibold text-[#5A6B5E] hover:bg-black/5 cursor-pointer"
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
                      isNight ? 'bg-white/10 text-gray-200' : 'bg-[#F2F6F0] text-[#161917]'
                    }`}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-full bg-[#161917] text-white text-xs font-semibold hover:bg-[#2A2F2C] cursor-pointer"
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