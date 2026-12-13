import React, { useState, useEffect, useRef } from 'react';

const TEAM = ['Rutuja Deshpande', 'Gemini', 'GitHub Copilot', 'DeepSite'];
const AI_TOOLS = ['Claude', 'Cursor', 'Gemini', 'ChatGPT', 'Lovable', 'Replit'];

const STAGES = [
  { id: 'todo', label: 'To Do', dot: 'bg-[#94A3B8]', badge: 'bg-black/5 text-[#475569]' },
  { id: 'in-progress', label: 'In Progress', dot: 'bg-[#18191C]', badge: 'bg-[#18191C]/10 text-[#18191C]' },
  { id: 'review', label: 'Review', dot: 'bg-[#D97706]', badge: 'bg-[#FEF3C7] text-[#92400E]' },
  { id: 'done', label: 'Done', dot: 'bg-[#4D7C6F]', badge: 'bg-[#E2EFEA] text-[#284B41]' },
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

const INITIAL_AI_METRICS = [
  {
    tool: 'Claude',
    tasksCompleted: 6,
    totalPrompts: 8,
    workedPrompt: 'Structured Markdown context with explicit Background + Constraints produced clean React components on the first pass.',
    failedPrompt: 'Asking "make it look modern" without layout constraints required two follow-up layout fixes.',
  },
  {
    tool: 'Cursor',
    tasksCompleted: 5,
    totalPrompts: 8,
    workedPrompt: 'Pasting exact CSS keyframe coordinates and component state shape led to zero-bug localStorage integration.',
    failedPrompt: 'Multi-file refactor without specifying target filenames caused duplicate helper definitions.',
  },
  {
    tool: 'Gemini',
    tasksCompleted: 4,
    totalPrompts: 7,
    workedPrompt: 'Providing UX heuristic criteria (Fiori clarity, WCAG contrast) yielded well-structured design tokens.',
    failedPrompt: 'Open-ended icon brainstorming without stroke-width rules mixed inconsistent icon styles.',
  },
  {
    tool: 'ChatGPT',
    tasksCompleted: 3,
    totalPrompts: 7,
    workedPrompt: 'Using "Tried so far" bullet points prevented repetitive debugging loops on state persistence.',
    failedPrompt: 'Long conversational prompts without Markdown headers buried key acceptance criteria.',
  },
];

const INITIAL_MASCOT_NOTES = [
  'Keep primary buttons pure charcoal black so the workspace stays calm.',
  'Always fill Background + Constraints before hitting Copy Context (aim for 3/3 bars).',
  'Demo the AI Scoreboard in the interview to show measurable prompt efficiency.',
];

function buildInitialTasks() {
  return [
    {
      id: 'task-1',
      title: 'Establish calm monochrome & glass design tokens',
      description: 'Use soft alabaster surfaces, charcoal CTAs, and high-contrast typography.',
      type: 'feature',
      status: 'done',
      assignee: 'Rutuja Deshpande',
      dueDate: getOffsetDateIso(-1),
      createdDate: getOffsetDateIso(-4),
      promptsUsed: 1,
      context: `## Context\n**Background**\nSet up calm alabaster surfaces and obsidian charcoal primary buttons.\n\n**Constraints**\n- Keep color palette restrained and easy on the eyes\n\n**Tried so far**\n- Verified card contrast and badge legibility\n\n**Pick up**\nDesign tokens locked and verified.`,
      contextTool: 'Gemini',
      contextUpdatedAt: new Date(Date.now() - 86400000).toISOString(),
      handoffHistory: ['Rutuja Deshpande', 'Gemini'],
      decisions: ['Switched primary CTAs to obsidian charcoal for calm enterprise hierarchy.'],
    },
    {
      id: 'task-2',
      title: 'Implement Deliverable Anchor Board with live status dots',
      description: 'Pin Presentation, Demo, Case Study, and Repo URLs with instant readiness dots.',
      type: 'feature',
      status: 'done',
      assignee: 'Gemini',
      dueDate: getOffsetDateIso(0),
      createdDate: getOffsetDateIso(-3),
      promptsUsed: 1,
      context: `## Context\n**Background**\nSubmission links often get buried in chat threads.\n\n**Constraints**\n- Persist URLs in localStorage and indicate readiness visually\n\n**Tried so far**\n- Added sage-green status dots and external launch buttons\n\n**Pick up**\nCompleted and verified.`,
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
      promptsUsed: 2,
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
      promptsUsed: 1,
      context: `## Context\n**Background**\nProduct teams need both status columns and deadline visibility.\n\n**Constraints**\n- Reuse single task state without duplicating data\n\n**Tried so far**\n- Built 7-day horizontal grid mapped by ISO due date\n\n**Pick up**\nTest clicking timeline cards to open the edit drawer.`,
      contextTool: 'Claude',
      contextUpdatedAt: new Date(Date.now() - 3600000).toISOString(),
      handoffHistory: ['Rutuja Deshpande'],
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
      contextTool: 'Claude',
      contextUpdatedAt: new Date(Date.now() - 1800000).toISOString(),
      handoffHistory: ['Rutuja Deshpande', 'Gemini'],
      decisions: ['Adopted Gemini-style push sidebar layout to prevent content overlap.'],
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
      promptsUsed: 2,
      context: `## Context\n**Background**\nNative confirm dialogs interrupt flow and feel dated.\n\n**Constraints**\n- Restore full task object including handoff history if Undo is clicked\n\n**Tried so far**\n- Implemented state snapshot recovery in toast notification\n\n**Pick up**\nConfirm toast auto-dismisses cleanly after 4.2 seconds.`,
      contextTool: 'ChatGPT',
      contextUpdatedAt: new Date(Date.now() - 900000).toISOString(),
      handoffHistory: ['DeepSite', 'Rutuja Deshpande'],
      decisions: [],
    },
    {
      id: 'task-7',
      title: 'Prepare SAP Business Suite UX portfolio walkthrough',
      description: 'Structure 3-part UX rationale: user pain, trade-offs, and AI Scoreboard metrics.',
      type: 'feature',
      status: 'todo',
      assignee: 'Rutuja Deshpande',
      dueDate: getOffsetDateIso(3),
      createdDate: getOffsetDateIso(0),
      promptsUsed: 1,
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
      promptsUsed: 1,
      context: `## Context\n**Background**\nEnterprise tools require full keyboard operability and motion sensitivity.\n\n**Constraints**\n- Disable shortcuts when typing inside inputs or textareas\n\n**Tried so far**\n- Added tag-name guard on global keydown listener\n\n**Pick up**\nTest all shortcuts across Chrome and Safari.`,
      contextTool: 'Cursor',
      contextUpdatedAt: new Date().toISOString(),
      handoffHistory: ['GitHub Copilot'],
      decisions: [],
    },
  ];
}

const TASKS_STORAGE_KEY = 'vibeflow_tasks_v6';
const ANCHORS_STORAGE_KEY = 'vibeflow_anchors_v6';
const NOTES_STORAGE_KEY = 'vibeflow_mascot_notes_v1';
const AI_METRICS_STORAGE_KEY = 'vibeflow_ai_metrics_v1';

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
        ? 'bg-[#4D7C6F]/25 text-[#99D5C3] border-[#4D7C6F]/40'
        : 'bg-[#E2EFEA] text-[#284B41] border-[#C5DFD5]',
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
      badgeClass: isNight
        ? 'bg-amber-500/20 text-amber-200 border-amber-500/35'
        : 'bg-[#FEF3C7] text-[#92400E] border-[#FDE68A]',
    };
  }
  if (diffDays <= 1) {
    return {
      label: diffDays === 0 ? 'Due today' : 'Due tomorrow',
      badgeClass: isNight
        ? 'bg-white/12 text-gray-200 border-white/20'
        : 'bg-[#F1F5F9] text-[#1E293B] border-[#CBD5E1]',
    };
  }
  return {
    label: task.dueDate,
    badgeClass: isNight
      ? 'bg-white/8 text-gray-400 border-white/10'
      : 'bg-[#F8FAFC] text-[#64748B] border-[#E2E8F0]',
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

// Unified Modern Curved Icon Library (1.75px rounded strokes, consistent geometry)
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
    case 'note':
      return (
        <svg {...props}>
          <path d="M14 3H7a2 2 0 00-2 2v14a2 2 0 002 2h10a2 2 0 002-2V8l-5-5z" />
          <path d="M14 3v5h5M9 13h6M9 17h4" />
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

// Exact Cute 3D Side-Profile Ladybug Mascot (Matches user's reference image, NO leaf)
function CuteLadybugMascot({ className = 'w-11 h-11', flying = false }) {
  const uid = useRef(`ladybug-${Math.random().toString(36).slice(2, 7)}`).current;
  return (
    <svg className={className} viewBox="0 0 84 68" fill="none">
      <defs>
        <radialGradient id={`${uid}-dome`} cx="38%" cy="24%" r="72%">
          <stop offset="0%" stopColor="#FF8E88" />
          <stop offset="52%" stopColor="#F26A63" />
          <stop offset="100%" stopColor="#D64C45" />
        </radialGradient>
        <radialGradient id={`${uid}-head`} cx="35%" cy="28%" r="70%">
          <stop offset="0%" stopColor="#464952" />
          <stop offset="100%" stopColor="#23252B" />
        </radialGradient>
      </defs>

      {/* Soft 3D Ground Shadow */}
      <ellipse cx="42" cy="61" rx="22" ry="4" fill="#18191C" opacity="0.12" />

      {/* Four Stubby Rounded Legs (Matching reference pose) */}
      <rect x="20" y="45" width="7" height="11" rx="3.5" transform="rotate(14 20 45)" fill="#2B2D34" stroke="#18191C" strokeWidth="2.4" />
      <rect x="33" y="47" width="7" height="11" rx="3.5" transform="rotate(6 33 47)" fill="#2B2D34" stroke="#18191C" strokeWidth="2.4" />
      <rect x="46" y="46" width="7" height="11" rx="3.5" transform="rotate(-10 46 46)" fill="#2B2D34" stroke="#18191C" strokeWidth="2.4" />
      <rect x="59" y="42" width="7" height="10" rx="3.5" transform="rotate(-24 59 42)" fill="#2B2D34" stroke="#18191C" strokeWidth="2.4" />

      {/* Fluttering Translucent Wings (When in flight) */}
      {flying && (
        <g className="animate-bug-wing">
          <ellipse cx="32" cy="16" rx="15" ry="7" transform="rotate(-22 32 16)" fill="#FFFFFF" fillOpacity="0.88" stroke="#CBD5E1" strokeWidth="1.6" />
          <ellipse cx="42" cy="14" rx="13" ry="6" transform="rotate(-12 42 14)" fill="#F8FAFC" fillOpacity="0.8" stroke="#CBD5E1" strokeWidth="1.4" />
        </g>
      )}

      {/* 3D Coral-Red Dome Shell */}
      <path
        d="M14 43C14 24 27 12 44 12C56 12 65 20 67 32C68 41 61 50 45 50C25 50 14 48 14 43Z"
        fill={`url(#${uid}-dome)`}
        stroke="#18191C"
        strokeWidth="2.8"
        strokeLinecap="round"
      />

      {/* Top Shell Wing Seam Curve */}
      <path
        d="M31 15C41 16 49 20 55 26"
        stroke="#18191C"
        strokeWidth="2.4"
        strokeLinecap="round"
      />

      {/* Classic Round Dark Spots on Shell */}
      <circle cx="23" cy="27" r="4.6" fill="#1E2025" />
      <circle cx="20" cy="39" r="4.2" fill="#1E2025" />
      <circle cx="32" cy="34" r="4.8" fill="#1E2025" />
      <circle cx="38" cy="43" r="4.2" fill="#1E2025" />
      <circle cx="43" cy="24" r="4.5" fill="#1E2025" />
      <ellipse cx="44" cy="14.2" rx="4.2" ry="2" fill="#1E2025" />

      {/* 3D Glossy Specular Highlight Arcs on Shell */}
      <path
        d="M23 20C27 17 31 16 35 16"
        stroke="#FFD2CE"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <circle cx="39" cy="16.5" r="1.6" fill="#FFD2CE" />

      {/* Cute Curved Antennae with Round Tips */}
      <path d="M54 25C54 19 56 16 59 15" stroke="#18191C" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="60" cy="14.5" r="2.6" fill="#2B2D34" stroke="#18191C" strokeWidth="2" />
      <path d="M62 27C63 22 66 19 69 19" stroke="#18191C" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="70" cy="18.5" r="2.6" fill="#2B2D34" stroke="#18191C" strokeWidth="2" />

      {/* Cute Rounded Charcoal Head */}
      <ellipse
        cx="61"
        cy="36"
        rx="13.5"
        ry="12.5"
        fill={`url(#${uid}-head)`}
        stroke="#18191C"
        strokeWidth="2.8"
      />

      {/* Big Cute Glossy Eyes */}
      <circle cx="57.5" cy="34.5" r="3" fill="#111215" />
      <circle cx="58.4" cy="33.5" r="1.2" fill="#FFFFFF" />
      <circle cx="68.5" cy="33.5" r="3" fill="#111215" />
      <circle cx="69.4" cy="32.5" r="1.2" fill="#FFFFFF" />

      {/* Rosy Coral-Pink Cheeks */}
      <ellipse cx="55.5" cy="39.5" rx="2.7" ry="1.6" fill="#F27A74" />
      <ellipse cx="70.5" cy="38.5" rx="2.7" ry="1.6" fill="#F27A74" />

      {/* Cute Little Smile */}
      <path
        d="M61.5 37.5C62.5 39.5 65 39.5 66 37.3"
        stroke="#111215"
        strokeWidth="2.2"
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
            : 'bg-[#FEF3C7] text-[#92400E] border-[#FDE68A]'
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

  const [mascotNotes, setMascotNotes] = useState(() => {
    try {
      const saved = localStorage.getItem(NOTES_STORAGE_KEY);
      return saved ? JSON.parse(saved) : INITIAL_MASCOT_NOTES;
    } catch {
      return INITIAL_MASCOT_NOTES;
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

  // Mascot Notes Drawer & Loop-de-Loop Flight State
  const [mascotOpen, setMascotOpen] = useState(false);
  const [newMascotNote, setNewMascotNote] = useState('');
  const [bugFlight, setBugFlight] = useState(null);

  // New Prompt Outcome Form on AI Scoreboard
  const [newLogTool, setNewLogTool] = useState('Claude');
  const [newLogOutcome, setNewLogOutcome] = useState('worked'); // 'worked' | 'failed'
  const [newLogText, setNewLogText] = useState('');

  // Soft Wing-Flutter Sound ('flutter' | 'off')
  const [soundMode, setSoundMode] = useState('flutter');
  const audioCtxRef = useRef(null);
  const searchInputRef = useRef(null);

  const isNight = atmosphere === 'twilight';

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    type: 'feature',
    status: 'todo',
    assignee: TEAM[0],
    dueDate: '',
    promptsUsed: 1,
    context: DEFAULT_CONTEXT_TEMPLATE,
    contextTool: 'Claude',
    contextUpdatedAt: null,
    handoffHistory: [TEAM[0]],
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
      localStorage.setItem(NOTES_STORAGE_KEY, JSON.stringify(mascotNotes));
    } catch {}
  }, [mascotNotes]);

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

  // Soft, Organic Wing-Flutter Sound (No high whistle)
  const playWingFlutterSound = (durationSec = 0.85) => {
    if (soundMode === 'off') return;
    const ctx = ensureAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const sampleRate = ctx.sampleRate;
    const bufferSize = Math.floor(sampleRate * durationSec);
    const buffer = ctx.createBuffer(1, bufferSize, sampleRate);
    const data = buffer.getChannelData(0);

    // Amplitude-modulated soft filtered noise at ~28Hz wingbeat rate
    for (let i = 0; i < bufferSize; i++) {
      const t = i / sampleRate;
      const envelope = Math.sin((Math.PI * t) / durationSec);
      const wingbeat = 0.55 + 0.45 * Math.sin(2 * Math.PI * 28 * t);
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

  // Fly Ladybug along the Double-Loop Path (Large, 76px, no dotted line)
  const triggerLadybugDoubleLoop = (duration = 1.1) => {
    const flightKey = Date.now();
    setBugFlight({ key: flightKey });
    playWingFlutterSound(duration);
    setTimeout(() => {
      setBugFlight((curr) => (curr?.key === flightKey ? null : curr));
    }, 2450);
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      const tag = e.target.tagName.toLowerCase();
      const isTyping = tag === 'input' || tag === 'textarea' || tag === 'select';

      if (e.key === 'Escape') {
        if (isModalOpen) closeModal();
        if (mascotOpen) setMascotOpen(false);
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
  }, [isModalOpen, mascotOpen]);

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
    setMascotNotes(INITIAL_MASCOT_NOTES);
    setAiMetrics(INITIAL_AI_METRICS);
    setFilterAssignee('ALL');
    setFilterType('ALL');
    setSearchQuery('');
    setFocusMode(false);
    triggerLadybugDoubleLoop(0.95);
    showToast('Demo workspace restored.');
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
      triggerLadybugDoubleLoop(1.0);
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
      promptsUsed: 1,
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
      promptsUsed: task.promptsUsed || 1,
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

  const handleAddMascotNote = (e) => {
    e.preventDefault();
    if (!newMascotNote.trim()) return;
    setMascotNotes((prev) => [newMascotNote.trim(), ...prev]);
    setNewMascotNote('');
    playWingFlutterSound(0.45);
  };

  const handleDeleteMascotNote = (index) => {
    setMascotNotes((prev) => prev.filter((_, i) => i !== index));
  };

  const handleAddAiPromptLog = (e) => {
    e.preventDefault();
    if (!newLogText.trim()) return;
    setAiMetrics((prev) =>
      prev.map((item) => {
        if (item.tool !== newLogTool) return item;
        return {
          ...item,
          totalPrompts: item.totalPrompts + 1,
          tasksCompleted: newLogOutcome === 'worked' ? item.tasksCompleted + 1 : item.tasksCompleted,
          workedPrompt: newLogOutcome === 'worked' ? newLogText.trim() : item.workedPrompt,
          failedPrompt: newLogOutcome === 'failed' ? newLogText.trim() : item.failedPrompt,
        };
      })
    );
    setNewLogText('');
    triggerLadybugDoubleLoop(0.9);
    showToast(`Logged ${newLogOutcome} prompt insight for ${newLogTool}.`);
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
            promptsUsed: Number(formData.promptsUsed) || 1,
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
        triggerLadybugDoubleLoop(1.3);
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
        contextTool: formData.contextTool || null,
        contextUpdatedAt: nowIso,
        handoffHistory: [formData.assignee],
        decisions: formData.decisions || [],
      };
      setTasks((prev) => [newTask, ...prev]);
      triggerLadybugDoubleLoop(0.95);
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
    triggerLadybugDoubleLoop(0.9);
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
        triggerLadybugDoubleLoop(1.3);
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
  const weightedPoints = tasks.reduce((acc, t) => {
    if (t.status === 'done') return acc + 1;
    if (t.status === 'review') return acc + 0.7;
    if (t.status === 'in-progress') return acc + 0.4;
    return acc;
  }, 0);
  const momentumPct = tasks.length ? Math.round((weightedPoints / tasks.length) * 100) : 0;

  // Sort AI tools by efficiency (Tasks Completed / Total Prompts)
  const rankedAiTools = [...aiMetrics].sort(
    (a, b) => b.tasksCompleted / b.totalPrompts - a.tasksCompleted / a.totalPrompts
  );

  // Dynamic Mascot Companion Explanation
  const lowContextCount = tasks.filter((t) => t.status !== 'done' && getContextScore(t.context) < 2).length;
  const mascotSummary =
    lowContextCount > 0
      ? `I spotted ${lowContextCount} active card${lowContextCount > 1 ? 's' : ''} missing prompt constraints. Filling all 3 readiness bars cuts AI back-and-forth in half!`
      : `${rankedAiTools[0]?.tool} is leading your AI Scoreboard with ${rankedAiTools[0]?.tasksCompleted} tasks shipped in just ${rankedAiTools[0]?.totalPrompts} prompts.`;

  const next7Days = getNext7Days();
  const glassClass = isNight ? 'glass-surface-night' : 'glass-surface-day';
  const cardClass = isNight ? 'task-card-night' : 'task-card-day';
  const mutedText = isNight ? 'text-gray-400' : 'text-[#64748B]';
  const primaryText = isNight ? 'text-gray-100' : 'text-[#18191C]';

  const featureCount = tasks.filter((t) => t.type === 'feature').length;
  const bugCount = tasks.filter((t) => t.type === 'bug').length;

  return (
    <div className={`${isNight ? 'theme-twilight' : 'theme-daylight'} min-h-screen font-body transition-colors duration-300 flex flex-col lg:flex-row`}>
      {/* LARGE CUTE 3D LADYBUG FLYING THE DOUBLE-LOOP WAVE PATH (No dotted line) */}
      {bugFlight && (
        <div key={bugFlight.key} aria-hidden="true" className="animate-bug-loop-path">
          <CuteLadybugMascot className="w-20 h-20 drop-shadow-xl" flying={true} />
        </div>
      )}

      {/* Toast Notification (Charcoal Black CTA) */}
      {toast && (
        <div className="animate-toast fixed bottom-6 right-6 z-50 flex items-center gap-3 px-4 py-2.5 rounded-full bg-[#18191C] text-white text-xs font-medium shadow-xl border border-white/15">
          <span>{toast.message}</span>
          {toast.undoTask && (
            <button
              type="button"
              onClick={handleUndoDelete}
              className="px-2.5 py-0.5 rounded-full bg-white text-[#18191C] font-bold hover:opacity-90 cursor-pointer"
            >
              Undo
            </button>
          )}
        </div>
      )}

      {/* GEMINI-STYLE PUSH EXPANDABLE SIDEBAR (Smoothly adjusts main content width without clashing) */}
      <aside
        className={`${glassClass} shrink-0 lg:sticky lg:top-0 lg:h-screen flex flex-col justify-between p-3.5 border-b lg:border-b-0 lg:border-r transition-all duration-300 ease-out ${
          isNight ? 'border-white/10' : 'border-black/6'
        } ${sidebarExpanded ? 'w-full lg:w-64' : 'w-full lg:w-[74px]'}`}
      >
        <div className="space-y-5">
          {/* Top Gemini-Style Hamburger Toggle + Brand + Ladybug Mascot */}
          <div className={`flex items-center ${sidebarExpanded ? 'justify-between px-1' : 'flex-col gap-3'} pt-1`}>
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => setSidebarExpanded((prev) => !prev)}
                title={sidebarExpanded ? 'Collapse menu' : 'Expand menu'}
                aria-label="Toggle sidebar"
                className={`w-9 h-9 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
                  isNight ? 'hover:bg-white/10 text-gray-200' : 'hover:bg-black/5 text-[#18191C]'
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
              onClick={() => {
                setMascotOpen((prev) => !prev);
                triggerLadybugDoubleLoop(0.95);
              }}
              title="Open Ladybug Companion & Scratchpad Notes"
              className={`p-1 rounded-full transition-transform hover:scale-110 active:scale-95 cursor-pointer ${
                isNight ? 'hover:bg-white/10' : 'hover:bg-black/5'
              }`}
            >
              <CuteLadybugMascot className="w-9 h-9 animate-bug-idle" />
            </button>
          </div>

          {/* Primary Black CTA */}
          <div>
            <button
              type="button"
              onClick={() => openCreateModal('todo')}
              title="New Task (N)"
              className={`w-full py-2.5 rounded-full bg-[#18191C] text-white text-xs font-semibold shadow-sm hover:bg-[#2C2E33] transition-all cursor-pointer flex items-center justify-center gap-2 ${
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
                { id: 'scoreboard', label: 'AI Scoreboard', icon: 'trophy', meta: rankedAiTools.length },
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
                        ? 'bg-[#18191C] text-white'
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
                        ? 'bg-[#18191C] text-white'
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

          {/* Section 3: Workspace Controls */}
          <div>
            {sidebarExpanded && (
              <div className={`px-3 mb-1.5 text-[10px] font-bold uppercase tracking-wider ${mutedText}`}>
                Workspace
              </div>
            )}
            <div className="space-y-1">
              <button
                type="button"
                onClick={() => setMascotOpen((prev) => !prev)}
                title="Mascot Notes & Tips"
                className={`w-full flex items-center ${
                  sidebarExpanded ? 'justify-between px-3' : 'justify-center px-0'
                } py-2 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                  mascotOpen
                    ? 'bg-[#18191C] text-white'
                    : `${primaryText} ${isNight ? 'hover:bg-white/8' : 'hover:bg-black/5'}`
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <Icon name="note" className="w-4 h-4 shrink-0" />
                  {sidebarExpanded && <span>Mascot Notes</span>}
                </span>
                {sidebarExpanded && <span className="text-[11px] opacity-75">{mascotNotes.length}</span>}
              </button>

              <button
                type="button"
                onClick={() => setFocusMode((f) => !f)}
                title="Focus Mode (Shortcut: F)"
                className={`w-full flex items-center ${
                  sidebarExpanded ? 'justify-between px-3' : 'justify-center px-0'
                } py-2 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                  focusMode
                    ? 'bg-[#18191C] text-white'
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
                title="Switch Daylight / Twilight"
                className={`w-full flex items-center ${
                  sidebarExpanded ? 'justify-between px-3' : 'justify-center px-0'
                } py-2 rounded-full text-xs font-semibold transition-colors cursor-pointer ${primaryText} ${
                  isNight ? 'hover:bg-white/8' : 'hover:bg-black/5'
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <Icon name={isNight ? 'sun' : 'moon'} className="w-4 h-4 shrink-0" />
                  {sidebarExpanded && <span>Theme</span>}
                </span>
                {sidebarExpanded && (
                  <span className="text-[11px] opacity-75">{isNight ? 'Twilight' : 'Daylight'}</span>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Reset Link */}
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

      {/* MAIN CONTENT AREA (Smoothly flexes beside sidebar with zero clashing) */}
      <div className="flex-1 min-w-0 p-4 sm:p-6 md:p-8">
        <div className="max-w-[1380px] mx-auto">
          {/* Mascot Companion Notes & Insights Drawer (Opens when clicking Ladybug or Mascot Notes) */}
          {mascotOpen && (
            <section className={`${glassClass} rounded-[26px] p-5 mb-6 border ${isNight ? 'border-white/15' : 'border-black/10'}`}>
              <div className="flex flex-wrap items-start justify-between gap-4 pb-4 mb-4 border-b border-black/8">
                <div className="flex items-center gap-3.5">
                  <CuteLadybugMascot className="w-12 h-12 shrink-0" />
                  <div>
                    <div className="flex items-center gap-2">
                      <h2 className={`text-sm font-bold font-heading ${primaryText}`}>
                        Ladybug Companion &amp; Scratchpad
                      </h2>
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-[#18191C] text-white">
                        Live Coach
                      </span>
                    </div>
                    <p className={`text-xs mt-1 ${mutedText}`}>{mascotSummary}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => triggerLadybugDoubleLoop(1.0)}
                    className="px-3 py-1.5 rounded-full bg-[#18191C] text-white text-xs font-semibold hover:bg-[#2C2E33] cursor-pointer"
                  >
                    Fly Loop
                  </button>
                  <button
                    type="button"
                    onClick={() => setMascotOpen(false)}
                    className={`px-3 py-1.5 rounded-full text-xs font-semibold cursor-pointer ${
                      isNight ? 'bg-white/10 text-gray-200' : 'bg-black/5 text-[#18191C]'
                    }`}
                  >
                    Close
                  </button>
                </div>
              </div>

              {/* Mascot Note-Taking Input & Saved Notes */}
              <form onSubmit={handleAddMascotNote} className="flex gap-2 mb-3">
                <input
                  type="text"
                  placeholder="Jot a quick note for the ladybug mascot to remember..."
                  value={newMascotNote}
                  onChange={(e) => setNewMascotNote(e.target.value)}
                  className={`flex-1 rounded-full px-4 py-2 text-xs focus:outline-none ${
                    isNight
                      ? 'bg-white/10 border border-white/10 text-white placeholder:text-gray-400'
                      : 'bg-white border border-black/10 text-[#18191C] placeholder:text-[#8A8E99]'
                  }`}
                />
                <button
                  type="submit"
                  className="px-4 py-2 rounded-full bg-[#18191C] text-white text-xs font-semibold hover:bg-[#2C2E33] cursor-pointer"
                >
                  Save Note
                </button>
              </form>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
                {mascotNotes.map((note, idx) => (
                  <div
                    key={idx}
                    className={`${cardClass} rounded-2xl p-3 flex items-start justify-between gap-2 text-xs`}
                  >
                    <span className={primaryText}>{note}</span>
                    <button
                      type="button"
                      onClick={() => handleDeleteMascotNote(idx)}
                      className={`text-[11px] hover:underline shrink-0 cursor-pointer ${mutedText}`}
                    >
                      ✕
                    </button>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Clean Calm Header with Charcoal Black Momentum Bar */}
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
                        : 'bg-white border border-black/10 text-[#18191C] placeholder:text-[#8A8E99] focus:border-[#18191C]'
                    }`}
                  />
                </div>

                <button
                  type="button"
                  onClick={() => openCreateModal('todo')}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#18191C] text-white text-xs font-semibold shadow-sm hover:bg-[#2C2E33] cursor-pointer"
                >
                  <Icon name="plus" className="w-3.5 h-3.5" />
                  <span>New Task</span>
                </button>
              </div>
            </div>

            {/* Calm Charcoal & Sage Momentum Bar (Zero prominent red) */}
            <div>
              <div className="flex items-center justify-between text-[11px] font-medium mb-1.5">
                <span className={mutedText}>Sprint Momentum</span>
                <span className={`font-bold ${primaryText}`}>{momentumPct}%</span>
              </div>
              <div className={`w-full h-2.5 rounded-full overflow-hidden ${isNight ? 'bg-white/10' : 'bg-black/8'}`}>
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#64748B] via-[#4D7C6F] to-[#18191C] transition-all duration-500 ease-out"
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
                            isLinked ? 'bg-[#4D7C6F] ring-4 ring-[#4D7C6F]/20' : 'border border-gray-400'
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
                              : 'bg-[#F4F5F8] border border-black/8 text-[#18191C] focus:bg-white focus:border-[#18191C]'
                          }`}
                        />
                        {isLinked && (
                          <a
                            href={anchor.url}
                            target="_blank"
                            rel="noreferrer"
                            className={`p-1.5 rounded-lg flex items-center justify-center ${
                              isNight ? 'bg-white/10 text-white hover:bg-white/20' : 'bg-[#F4F5F8] text-[#18191C] hover:bg-[#18191C] hover:text-white'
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

          {/* Driver Filter Strip (Hidden on AI Scoreboard) */}
          {viewMode !== 'scoreboard' && (
            <section className="flex flex-wrap items-center justify-between gap-3 mb-5 px-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className={`text-xs font-semibold mr-1 ${mutedText}`}>Drivers:</span>
                <button
                  type="button"
                  onClick={() => setFilterAssignee('ALL')}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold cursor-pointer transition-colors ${
                    filterAssignee === 'ALL'
                      ? 'bg-[#18191C] text-white'
                      : isNight
                      ? 'bg-white/10 text-gray-300 hover:bg-white/15'
                      : 'bg-white/85 text-[#475569] hover:text-[#18191C]'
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
                          ? 'bg-[#18191C] text-white'
                          : isNight
                          ? 'bg-white/10 text-gray-200 hover:bg-white/15'
                          : 'bg-white/85 text-[#18191C] hover:bg-white'
                      }`}
                    >
                      <span
                        className={`w-5 h-5 rounded-full text-[10px] font-bold flex items-center justify-center ${
                          isSelected ? 'bg-white/20 text-white' : 'bg-black/8 text-[#18191C]'
                        }`}
                      >
                        {getInitials(member)}
                      </span>
                      <span className="font-semibold">{member}</span>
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
                      isDropTarget ? 'ring-2 ring-[#18191C] scale-[1.01]' : ''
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
                            ? 'bg-white/10 text-gray-200 hover:bg-white hover:text-[#18191C]'
                            : 'bg-white text-[#18191C] hover:bg-[#18191C] hover:text-white'
                        }`}
                      >
                        <Icon name="plus" className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="flex flex-col gap-3 flex-1">
                      {columnTasks.length === 0 ? (
                        <div className={`flex-1 flex items-center justify-center rounded-2xl border border-dashed p-4 text-center text-xs ${
                          isNight ? 'border-white/15 text-gray-400' : 'border-black/15 bg-white/35 text-[#64748B]'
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
                              } ${isCelebrating ? 'animate-celebrate ring-2 ring-[#18191C]' : ''}`}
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
                                      ? 'bg-[#18191C] text-white font-semibold'
                                      : isNight
                                      ? 'bg-white/10 text-gray-200 hover:bg-white hover:text-[#18191C]'
                                      : 'bg-[#F3F4F6] text-[#18191C] hover:bg-[#18191C] hover:text-white'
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
                                          ? 'bg-[#4D7C6F]'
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
                                  <span className="w-6 h-6 shrink-0 rounded-full bg-[#18191C] text-white text-[10px] font-bold flex items-center justify-center">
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
                                      : 'bg-[#F3F4F6] text-[#475569] hover:text-[#18191C]'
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
                          ? 'bg-[#18191C] text-white'
                          : isNight
                          ? 'bg-white/10 text-gray-200'
                          : 'bg-white/80 text-[#18191C]'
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

          {/* VIEW 3: AI SCOREBOARD & MASCOT EXPLAINER */}
          {viewMode === 'scoreboard' && (
            <main className="space-y-6">
              {/* Mascot Explainer Banner */}
              <section className={`${glassClass} rounded-[26px] p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4`}>
                <div className="flex items-center gap-4">
                  <CuteLadybugMascot className="w-14 h-14 shrink-0 animate-bug-idle" />
                  <div>
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#18191C] text-white">
                      AI Efficiency Scoreboard
                    </span>
                    <h2 className={`text-lg font-bold font-heading mt-1 ${primaryText}`}>
                      {mascotSummary}
                    </h2>
                    <p className={`text-xs mt-0.5 ${mutedText}`}>
                      Ranked by tasks completed per prompt — helping you pick the sharpest AI teammate for each job.
                    </p>
                  </div>
                </div>
              </section>

              {/* Ranked AI Tool Cards */}
              <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {rankedAiTools.map((ai, index) => {
                  const efficiency = Math.round((ai.tasksCompleted / ai.totalPrompts) * 100);
                  const avgPrompts = (ai.totalPrompts / Math.max(1, ai.tasksCompleted)).toFixed(1);

                  return (
                    <article key={ai.tool} className={`${glassClass} rounded-[24px] p-5 flex flex-col justify-between gap-4`}>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <span className="w-8 h-8 rounded-full bg-[#18191C] text-white text-xs font-bold flex items-center justify-center">
                            #{index + 1}
                          </span>
                          <div>
                            <h3 className={`text-base font-bold font-heading ${primaryText}`}>
                              {ai.tool}
                            </h3>
                            <p className={`text-xs ${mutedText}`}>
                              {ai.tasksCompleted} tasks done · {ai.totalPrompts} total prompts ({avgPrompts} prompts/task)
                            </p>
                          </div>
                        </div>

                        <div className="text-right">
                          <div className={`text-lg font-bold font-heading ${primaryText}`}>
                            {efficiency}%
                          </div>
                          <div className={`text-[10px] uppercase tracking-wider ${mutedText}`}>
                            1-Shot Rate
                          </div>
                        </div>
                      </div>

                      <div className="space-y-2.5">
                        <div className={`${cardClass} rounded-2xl p-3`}>
                          <div className="text-[10px] font-bold uppercase tracking-wider text-[#4D7C6F] mb-1">
                            ✓ Prompt Pattern That Worked
                          </div>
                          <p className={`text-xs leading-relaxed ${primaryText}`}>
                            {ai.workedPrompt}
                          </p>
                        </div>

                        <div className={`${cardClass} rounded-2xl p-3`}>
                          <div className={`text-[10px] font-bold uppercase tracking-wider mb-1 ${mutedText}`}>
                            ✕ Prompt Pattern That Needed Rework
                          </div>
                          <p className={`text-xs leading-relaxed ${mutedText}`}>
                            {ai.failedPrompt}
                          </p>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </section>

              {/* Log New Prompt Result */}
              <section className={`${glassClass} rounded-[24px] p-5`}>
                <h3 className={`text-xs font-bold font-heading uppercase tracking-wider mb-3 ${mutedText}`}>
                  Log Prompt Outcome
                </h3>
                <form onSubmit={handleAddAiPromptLog} className="flex flex-wrap items-center gap-2.5">
                  <select
                    value={newLogTool}
                    onChange={(e) => setNewLogTool(e.target.value)}
                    className={`rounded-full px-3.5 py-2 text-xs font-semibold ${
                      isNight ? 'bg-white/10 text-white border border-white/10' : 'bg-white text-[#18191C] border border-black/10'
                    }`}
                  >
                    {aiMetrics.map((m) => (
                      <option key={m.tool} value={m.tool}>{m.tool}</option>
                    ))}
                  </select>

                  <select
                    value={newLogOutcome}
                    onChange={(e) => setNewLogOutcome(e.target.value)}
                    className={`rounded-full px-3.5 py-2 text-xs font-semibold ${
                      isNight ? 'bg-white/10 text-white border border-white/10' : 'bg-white text-[#18191C] border border-black/10'
                    }`}
                  >
                    <option value="worked">Prompt Worked (Shipped Task)</option>
                    <option value="failed">Prompt Didn&apos;t Work (Needed Retry)</option>
                  </select>

                  <input
                    type="text"
                    placeholder="Describe what worked or failed in that prompt..."
                    value={newLogText}
                    onChange={(e) => setNewLogText(e.target.value)}
                    className={`flex-1 min-w-[220px] rounded-full px-4 py-2 text-xs focus:outline-none ${
                      isNight ? 'bg-white/10 text-white border border-white/10' : 'bg-white text-[#18191C] border border-black/10'
                    }`}
                  />

                  <button
                    type="submit"
                    className="px-4 py-2 rounded-full bg-[#18191C] text-white text-xs font-semibold hover:bg-[#2C2E33] cursor-pointer"
                  >
                    Update Scoreboard
                  </button>
                </form>
              </section>
            </main>
          )}
        </div>
      </div>

      {/* Edit / Create Task Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 backdrop-blur-xs p-4 overflow-y-auto">
          <div className={`w-full max-w-2xl rounded-[26px] border shadow-2xl p-6 my-8 ${
            isNight ? 'bg-[#1F222A] border-white/15 text-gray-100' : 'bg-white border-black/10 text-[#18191C]'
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
                  isNight ? 'bg-white/10 text-gray-300 hover:text-white' : 'bg-[#F3F4F6] text-[#475569] hover:text-[#18191C]'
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
                    isNight ? 'bg-white/10 border border-white/10 text-white' : 'bg-[#F4F5F8] border border-black/10 text-[#18191C] focus:bg-white'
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
                    isNight ? 'bg-white/10 border border-white/10 text-white' : 'bg-[#F4F5F8] border border-black/10 text-[#18191C] focus:bg-white'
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
                      isNight ? 'bg-white/10 border border-white/10 text-white' : 'bg-[#F4F5F8] border border-black/10 text-[#18191C]'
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
                      isNight ? 'bg-white/10 border border-white/10 text-white' : 'bg-[#F4F5F8] border border-black/10 text-[#18191C]'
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
                      isNight ? 'bg-white/10 border border-white/10 text-white' : 'bg-[#F4F5F8] border border-black/10 text-[#18191C]'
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
                      isNight ? 'bg-white/10 border border-white/10 text-white' : 'bg-[#F4F5F8] border border-black/10 text-[#18191C]'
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
                    placeholder="e.g., Used Gemini-style flex sidebar so content reflows cleanly..."
                    value={newDecision}
                    onChange={(e) => setNewDecision(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        handleAddDecision();
                      }
                    }}
                    className={`flex-1 rounded-xl px-3 py-1.5 text-xs focus:outline-none ${
                      isNight ? 'bg-white/10 border border-white/10 text-white' : 'bg-[#F4F5F8] border border-black/10 text-[#18191C] focus:bg-white'
                    }`}
                  />
                  <button
                    type="button"
                    onClick={handleAddDecision}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold cursor-pointer ${
                      isNight ? 'bg-white/15 text-white hover:bg-white/25' : 'bg-[#F3F4F6] text-[#18191C] hover:bg-[#18191C] hover:text-white'
                    }`}
                  >
                    + Log
                  </button>
                </div>
                {formData.decisions && formData.decisions.length > 0 && (
                  <ul className={`space-y-1 text-xs rounded-xl p-2.5 ${isNight ? 'bg-white/5 text-gray-300' : 'bg-[#F8F9FB] text-[#475569]'}`}>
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
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#18191C] text-white text-xs font-semibold cursor-pointer"
                  >
                    <Icon name={copiedId === 'modal' ? 'check' : 'copy'} className="w-3.5 h-3.5" />
                    <span>{copiedId === 'modal' ? 'Copied' : 'Copy Context'}</span>
                  </button>
                </div>

                <div className={`mb-2 flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs border ${
                  isNight
                    ? 'bg-white/8 border-white/15 text-gray-200'
                    : 'bg-[#F8FAFC] border-black/8 text-[#18191C]'
                }`}>
                  <CuteLadybugMascot className="w-7 h-7 shrink-0" />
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
                    isNight ? 'bg-white/10 border border-white/10 text-white' : 'bg-[#F4F5F8] border border-black/10 text-[#18191C] focus:bg-white'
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
                      isNight ? 'bg-white/10 border border-white/10 text-white' : 'bg-[#F4F5F8] border border-black/10 text-[#18191C]'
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
                    className="px-3.5 py-2 rounded-full text-xs font-semibold text-[#64748B] hover:bg-black/5 cursor-pointer"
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
                      isNight ? 'bg-white/10 text-gray-200' : 'bg-[#F3F4F6] text-[#18191C]'
                    }`}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-full bg-[#18191C] text-white text-xs font-semibold hover:bg-[#2C2E33] cursor-pointer"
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