# p2p:init - Initialize Prompt2Production

Initialize the Prompt2Production methodology in the current project.

## What This Skill Does

Creates the following files in the project root:

1. **p2p.config.json** - Configuration file
2. **DESIGN_SYSTEM.md** - Design system template
3. **LEARNINGS.md** - Empty file for accumulated wisdom
4. **features/** - Directory for feature planning

## Instructions

1. Check if p2p.config.json already exists. If it does, inform the user and ask if they want to reinitialize.

2. Create p2p.config.json with this structure:
```json
{
  "projectName": "",
  "description": "",
  "testCommand": "npm run test",
  "e2eCommand": "npx playwright test",
  "buildCommand": "npm run build",
  "framework": "nextjs",
  "currentFeature": null
}
```

3. Create DESIGN_SYSTEM.md with a template structure:
```markdown
# Design System

This document defines the visual language for this project.

## Color Palette

(To be defined in Phase 1: Design System)

## Typography

(To be defined in Phase 1: Design System)

## Spacing

(To be defined in Phase 1: Design System)

## Components

(To be defined in Phase 1: Design System)
```

4. Create LEARNINGS.md with:
```markdown
# Learnings

This file captures lessons learned during development that should inform future work.

## Patterns

## Gotchas

## Best Practices
```

5. Create features/README.md with:
```markdown
# Features

This directory contains feature planning folders.

Each feature has:
- PRD.md - Product requirements
- prd.json - Machine-readable stories
- progress.txt - Build progress log

## Creating Features

Use "Plan feature: [description]" to create a new feature folder.
```

## After Initialization

Output a success message and prompt the user to define their project:

```
✅ Prompt2Production initialized!

Created:
  - p2p.config.json
  - DESIGN_SYSTEM.md
  - LEARNINGS.md
  - features/README.md

Next step: Define your project with:
  Project: [brief description of what you're building and who it's for]
```
