# prompt2production

Claude Code plugin for the Prompt2Production AI-driven development methodology.

Transform project ideas into production-ready code with structured planning, design systems, and automated feature building.

## Installation

```bash
/plugin install prompt2production
```

## Quick Start

```bash
# 1. Initialize P2P in your project
/p2p:init

# 2. Define your project
Project: A recipe management app for home cooks

# 3. Set up your design system
Design system: clean, modern, warm colors for a cooking app

# 4. Plan your features
Plan features:

# 5. Build your first feature
Plan feature: recipe-crud
```

## Workflow

Prompt2Production follows a structured workflow:

```
Project Brief → Design System → Feature Roadmap → Feature Planning → Build
     ↓              ↓                ↓                  ↓            ↓
  Context        Visual          Prioritized        Detailed      Automated
  Setting        Language        Features           Stories       Building
```

## Skills

### `/p2p:init`

Initialize Prompt2Production in your project.

Creates:
- `p2p.config.json` - Project configuration
- `DESIGN_SYSTEM.md` - Design system template
- `LEARNINGS.md` - Accumulated wisdom file
- `features/` - Feature planning directory

### `Project: [description]`

Define your project context.

```
Project: A recipe management app for home cooks. Users can save recipes,
organize by category, and find what to cook for dinner.
```

Creates:
- Updates `p2p.config.json` with project details
- Creates `PROJECT_BRIEF.md` with formal requirements

### `Design system: [preferences]`

Generate a comprehensive design system.

```
Design system: clean, modern dashboard with dark sidebar. Blues and grays.
```

Or attach an inspiration image.

Creates/Updates:
- `DESIGN_SYSTEM.md` - Full specifications
- CSS variables in your framework's style file
- Optional `/design` page for reference

### `Plan features:`

Create a prioritized feature roadmap.

```
Plan features:
```

Creates:
- `FEATURES.md` - Grouped, prioritized feature list with checkboxes

### `Plan feature: [description]`

Plan a single feature with detailed stories.

```
Plan feature: user authentication with email/password login
```

Creates:
- `features/[feature-name]/PRD.md` - Requirements
- `features/[feature-name]/prd.json` - Machine-readable stories
- `features/[feature-name]/progress.txt` - Build log

Outputs ready-to-use Ralph loop command.

### `/p2p:build`

Generate the Ralph loop command for the current feature.

Reads `p2p.config.json` for the current feature and outputs the complete command.

### `/p2p:status`

Show progress status in the terminal.

Displays:
- Overall progress percentage
- Feature-by-feature breakdown
- Current story being worked on
- Timing information

### `Feature complete: [name]`

Mark a feature as complete.

```
Feature complete: user-auth
```

Updates:
- `FEATURES.md` - Changes `[ ]` to `[x]`
- `p2p.config.json` - Clears current feature
- Identifies next feature in roadmap

## File Structure

After initialization, your project will have:

```
project/
├── p2p.config.json       # Configuration
├── PROJECT_BRIEF.md      # Project context (after Project: command)
├── DESIGN_SYSTEM.md      # Visual specifications
├── LEARNINGS.md          # Accumulated wisdom
├── FEATURES.md           # Feature roadmap (after Plan features:)
└── features/
    └── [feature-name]/
        ├── PRD.md        # Human-readable requirements
        ├── prd.json      # Machine-readable stories
        └── progress.txt  # Build progress log
```

## Configuration

`p2p.config.json` structure:

```json
{
  "projectName": "My App",
  "description": "Brief description",
  "testCommand": "npm run test",
  "e2eCommand": "npx playwright test",
  "buildCommand": "npm run build",
  "framework": "nextjs",
  "currentFeature": "user-auth",
  "featuresPlanned": true
}
```

## Progress Monitoring

Use the companion [p2p-monitor](https://npmjs.com/package/p2p-monitor) package:

```bash
# Install globally
npm install -g p2p-monitor

# Add your project
p2p-monitor add .

# Watch progress
p2p-monitor watch

# Or start web dashboard
p2p-monitor serve
```

## Story Format

Stories in `prd.json` follow this format:

```json
{
  "id": "AUTH-001",
  "title": "Create user model",
  "description": "Set up Prisma schema for User entity",
  "acceptance_criteria": [
    "prisma/schema.prisma has User model",
    "User has id, email, password, createdAt, updatedAt fields",
    "npx prisma validate passes"
  ],
  "passes": false
}
```

Stories should be:
- **Atomic** - Completable in 2-5 minutes
- **Verifiable** - Clear acceptance criteria
- **Sequenced** - Infrastructure → API → Components → Pages → Tests

## Ralph Loop Integration

This plugin works with the [ralph-loop](https://github.com/your-username/ralph-loop) plugin for automated building.

The `/p2p:build` command generates a complete Ralph prompt that:
1. Reads project context
2. Finds the next incomplete story
3. Implements it following acceptance criteria
4. Runs tests to verify
5. Updates progress tracking
6. Commits changes
7. Moves to next story

## Example Session

```bash
# Initialize
/p2p:init

# Set project context
> Project: Task management app for small teams. Users create tasks,
> assign them to team members, and track progress.

# Define design
> Design system: minimal like Linear, dark mode default, purple accents

# Plan features
> Plan features:

# Start building
> Plan feature: task-crud

# Copy the Ralph command and run it
claude --dangerously-skip-permissions
/ralph-loop:ralph-loop "..."

# Monitor in another terminal
p2p-monitor watch
```

## Framework Support

The plugin adapts to your framework:

| Framework | CSS Location | Design Page |
|-----------|--------------|-------------|
| Next.js | `src/app/globals.css` | `src/app/design/page.tsx` |
| React + Vite | `src/index.css` | `src/pages/Design.tsx` |
| Vue | `src/assets/main.css` | `src/views/DesignView.vue` |
| Svelte | `src/app.css` | `src/routes/design/+page.svelte` |

## License

MIT

## Links

- [Prompt2Production Methodology](https://prompt2production.com)
- [p2p-monitor Package](https://npmjs.com/package/p2p-monitor)
- [Ralph Loop Plugin](https://github.com/your-username/ralph-loop)
