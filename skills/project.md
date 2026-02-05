# p2p:project - Project Brief

Triggered when user message starts with "Project:" followed by a description.

## What This Skill Does

Sets the project context that informs all subsequent phases:
1. Updates p2p.config.json with project details
2. Creates PROJECT_BRIEF.md with formal requirements
3. Prompts for next step (design system)

## Instructions

### 1. Parse the Project Description

Extract from the user's message:
- What they're building (the product/app type)
- Who it's for (target users/audience)
- Key problems it solves
- Any mentioned constraints or requirements

### 2. Update p2p.config.json

Read the existing config and update:
```json
{
  "projectName": "[Inferred or ask user]",
  "description": "[2-3 sentence summary]",
  "testCommand": "npm run test",
  "e2eCommand": "npx playwright test",
  "buildCommand": "npm run build",
  "framework": "[Detect from package.json or ask]",
  "currentFeature": null
}
```

### 3. Create PROJECT_BRIEF.md

Create a structured requirements document:

```markdown
# Project Brief: [Project Name]

## Overview

[2-3 paragraph description of what this project is and why it exists]

## Target Users

- Primary: [Who is the main user]
- Secondary: [Other users if any]

## Problems Solved

1. [Problem 1]
2. [Problem 2]
3. [Problem 3]

## Key Features (High Level)

- [Feature area 1]
- [Feature area 2]
- [Feature area 3]

## Constraints

- [Technical constraints]
- [Business constraints]
- [Timeline constraints]

## Success Metrics

- [How we measure success]

---

*Generated from project description on [date]*
```

### 4. Framework Detection

Try to detect the framework from package.json:
- Next.js: has "next" dependency
- React: has "react" without "next"
- Vue: has "vue" dependency
- Svelte/SvelteKit: has "svelte" dependency
- Astro: has "astro" dependency
- Remix: has "@remix-run" dependencies
- Node/Express: has "express" dependency

If unable to detect, ask the user.

### 5. Prompt for Next Step

After saving, output:

```
✅ Project context saved!

Project: [Name]
Framework: [Detected framework]

Next step: Define the look and feel with:
  Design system: [description of visual style, or attach an inspiration image]
```

## Error Handling

- If p2p.config.json doesn't exist, suggest running `/p2p:init` first
- If project name can't be inferred, ask the user
