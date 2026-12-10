# Vibecoding Project Tracker — Design

**Status:** Completed design system · ready for `design-done`.

**Why this file exists.** This tracker is your tool. It should look like *your* tool — not a generic Kanban with default Tailwind blue. Twenty minutes of design decisions here will be visible on every screen for as long as you use this tracker.

**Who owns this.** Rutuja Deshpande (`rutu6404-ctrl`).

---

## 1. Mood / vibe

One sentence that captures the feeling the tracker should leave you with.

Calm, tactile, and editorial — like a quiet architectural studio desk that keeps your AI prompts organized without visual noise.

Two or three references that capture the vibe (links to dribbble shots, screenshots of apps you admire, Pinterest boards — anything visual):

- Linear (minimalist issue tracking, whisper-quiet borders, generous negative space)
- Notion / Craft Docs (warm off-white canvas, soft semantic tints, clean typographic hierarchy)
- Teenage Engineering / Dieter Rams digital tools (functional clarity, monospace metadata, muted color accents)

Anti-references — what we are explicitly **not** trying to look like:

- Default bright Tailwind blue/purple AI dashboards, heavy drop shadows, or cluttered Jira boards with loud primary colors.

## 2. Color palette

These are the colors the build milestones will reference. Once chosen, paste the hex values into `tailwind.config.js` so you and your AI teammates can use Tailwind utility classes (e.g. `bg-brand-primary`, `border-due-warning`).

### Brand

| Token | Hex | Where it shows up |
|---|---|---|
| `brand-primary` | `#2C3333` | Header, "+" button, focus rings (deep warm charcoal) |
| `brand-accent` | `#5C7A72` | Highlights, hover states, links (muted eucalyptus sage) |
| `surface-page` | `#F8F7F4` | Page background (warm alabaster stone) |
| `surface-card` | `#FFFFFF` | Card background (crisp pure white) |
| `text-primary` | `#1F2424` | Body text (soft ink black) |
| `text-muted` | `#737A78` | Captions, dates, counts (warm slate gray) |

### Task type (M6 `tag-style`)

| Token | Hex | When used |
|---|---|---|
| `type-feature` | `#4F7CAC` | Cards tagged `feature` (soft dusty slate-blue) |
| `type-bug` | `#C86D51` | Cards tagged `bug` (muted warm terracotta) |

### Due-date states (M8 `due-tint`)

| Token | Hex | When used |
|---|---|---|
| `due-safe` | `#6B8F71` | More than 2 days out (soft botanical sage) |
| `due-warning` | `#D4A359` | Less than 24 hours (warm muted ochre) |
| `due-overdue` | `#C25959` | Past due (soft dusty rose-red) |
| `due-neutral` | `#A3A8A6` | Done (overrides date — calm pebble gray) |

## 3. Typography

| Role | Font | Why |
|---|---|---|
| Heading | `Plus Jakarta Sans`, sans-serif | Clean geometric warmth that feels modern and editorial without being rigid. |
| Body | `Inter`, sans-serif | Crisp, effortless readability at 14px for task descriptions and prompt blocks. |
| Monospace (tags, badges, code) | `JetBrains Mono`, monospace | Gives task IDs, timestamps, and AI tool badges a precise technical feel. |

Suggested sizes (override only if the design demands it):

- Page title: 24 px / semibold
- Section header: 16 px / semibold uppercase
- Card title: 14 px / medium
- Body: 14 px / regular
- Caption: 12 px / regular muted

## 4. Component principles

One short sentence per element. These set the tone for the build phase. The modal and the anchor board should both feel like they came from this doc, whichever AI teammate generated them.

- **Cards:** Crisp white surfaces with a 1px `#E6E4DF` hairline border, 12px rounded corners, and a subtle lift on hover instead of heavy drop shadows.
- **Buttons:** Solid matte fill in `#2C3333` with soft off-white text, no gradients, generous padding, and `rounded-lg` corners.
- **Modal:** Centered, `max-w-lg`, warm white surface with a soft `#1F2424` backdrop at 35% opacity and backdrop blur.
- **Empty states:** Subtle 1px dashed `#D5D2CA` border on `#F3F1EC` tint with calm, encouraging microcopy.
- **Drag affordance (if used):** Clean card grip cursor with smooth drag-and-drop between columns plus a status dropdown inside the modal.

## 5. Voice / microcopy

Three lines of microcopy that capture the tone of the product. Keep it short — these are the words a stressed user reads at 11pm.

| Where | Text |
|---|---|
| "+" button label | `+ New Task` |
| Empty column placeholder | `Clear lane — ready when you are.` |
| Toast after "Copy as Prompt Context" | `Context copied. Paste it straight into your AI.` |
| Confirm-delete message | `Remove this task permanently?` |
| Handoff toast (M7 `task-owner`) | `Handed off to {name}.` |

## 6. Logo / wordmark

The tracker probably doesn't need a logo, but it does need a name and a wordmark style.

- **Product name:** VibeFlow Tracker
- **Wordmark style:** `VibeFlow` in semibold `Plus Jakarta Sans` (`#2C3333`) paired with a subtle monospace `TRACKER` pill badge in `#5C7A72`.

## 7. Out of scope (this hackathon)

To keep design tight, the following are explicitly not part of `design-done`:

- A dark mode toggle. Pick one mode and ship it.
- Multiple themes. One brand, applied consistently.
- Animations beyond a 200 ms fade on toast notifications.
- A custom icon set. Use [Lucide icons](https://lucide.dev) via Tailwind classes if you need any.

---

*DESIGN.md version: hackathon-starter v1*