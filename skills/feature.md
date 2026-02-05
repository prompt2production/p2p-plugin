# p2p:feature - Single Feature Planning

Triggered when user message starts with "Plan feature:" followed by a description.

## What This Skill Does

Creates a complete feature planning folder with:
1. PRD.md - Human-readable requirements
2. prd.json - Machine-readable stories for automation
3. progress.txt - Empty file for build logs
4. Updates p2p.config.json with currentFeature

## Instructions

### 1. Determine Feature Name

Convert the description to kebab-case folder name:
- "user authentication" → `user-auth`
- "Contact form with validation" → `contact-form`
- "Recipe CRUD operations" → `recipe-crud`

### 2. Create Feature Folder

Create `features/[feature-name]/` directory.

### 3. Generate PRD.md

Create detailed requirements:

```markdown
# [Feature Name]

## Overview

[2-3 paragraph description of what this feature does, why it's needed, and how it fits into the project]

## User Stories

As a [user type], I want to [action] so that [benefit].

- As a user, I want to [specific action 1]
- As a user, I want to [specific action 2]
- As an admin, I want to [specific action 3]

## Requirements

### Data Model

```prisma
model [Entity] {
  id        String   @id @default(cuid())
  // fields...
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}
```

### Validation Rules

| Field | Type | Rules |
|-------|------|-------|
| name | string | Required, 1-100 chars |
| email | string | Required, valid email format |
| ... | ... | ... |

### API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/[resource] | List all |
| GET | /api/[resource]/[id] | Get one |
| POST | /api/[resource] | Create |
| PUT | /api/[resource]/[id] | Update |
| DELETE | /api/[resource]/[id] | Delete |

### UI Components

- **[Component Name]** - [Description, where it's used]
- **[Component Name]** - [Description]

### Pages

- **/[route]** - [Page description]
- **/[route]/[id]** - [Page description]

## Edge Cases

- What happens when [edge case 1]?
- What happens when [edge case 2]?

## Out of Scope

- [Thing explicitly not included]
- [Another thing not included]

## Dependencies

- Requires: [Other features or setup needed first]
- Blocks: [Features that depend on this one]

## Design Reference

See DESIGN_SYSTEM.md for:
- Form styling
- Button variants
- Card layouts
- Table patterns

---

*PRD generated on [date]*
```

### 4. Generate prd.json

Create machine-readable stories:

```json
{
  "feature": "[Feature Name]",
  "stories": [
    {
      "id": "[FEATURE]-001",
      "title": "Short imperative title",
      "description": "What this story accomplishes",
      "acceptance_criteria": [
        "Specific, verifiable criterion 1",
        "Specific, verifiable criterion 2",
        "File path exists: src/components/[component].tsx"
      ],
      "passes": false
    }
  ]
}
```

### Story Sequencing

Order stories by dependency:

1. **Infrastructure** - Schema, migrations, types
2. **Validation** - Zod schemas, shared utilities
3. **API** - Route handlers, database operations
4. **Components** - UI components (forms, lists, etc.)
5. **Pages** - Full page implementations
6. **Integration** - Wiring components to pages
7. **E2E Tests** - End-to-end test coverage

### Story Guidelines

- Each story completable in 2-5 minutes
- Include specific file paths in acceptance criteria
- Make criteria verifiable (test passes, file exists, etc.)
- Aim for 5-10 stories for simple features, 10-20 for medium, 20-30 for complex

### Story ID Format

Use feature prefix + sequential number:
- RECIPE-001, RECIPE-002, etc.
- AUTH-001, AUTH-002, etc.
- CONTACT-001, CONTACT-002, etc.

### 5. Create progress.txt

Create an empty file. Ralph will append iteration logs here.

### 6. Update p2p.config.json

Set the current feature:

```json
{
  "currentFeature": "[feature-name]"
}
```

### 7. Output Ralph Command

**CRITICAL**: Always output the complete Ralph command ready to copy-paste.

```
✅ Created features/[feature-name]/
   - PRD.md (requirements)
   - prd.json ([N] stories)
   - progress.txt (empty, ready for logs)

Review the files, then run Ralph:

claude --dangerously-skip-permissions

/ralph-loop:ralph-loop "You are working on this project.

BEFORE EACH ITERATION:
1. Read p2p.config.json for project context
2. Read DESIGN_SYSTEM.md for UI patterns
3. Read LEARNINGS.md for lessons from previous work
4. Read features/[feature-name]/prd.json and find the first story with passes: false

YOUR TASK:
1. Implement the story following all acceptance criteria
2. Run tests to verify:
   - npm run test (for unit tests)
   - npx playwright test (only for e2e stories)
3. Fix any failures before proceeding

AFTER PRISMA SCHEMA CHANGES:
If you modified prisma/schema.prisma, run:
1. npx prisma migrate dev --name [descriptive-name]
2. npx prisma generate
Note: Any running dev server will need restarting to pick up schema changes.

WHEN STORY COMPLETE:
1. Update features/[feature-name]/prd.json - set passes: true
2. Append to features/[feature-name]/progress.txt with format:
   ---
   Story: [ID] [Title]
   Completed: [ISO 8601 timestamp, e.g. 2025-01-14T10:30:00Z]
   Files changed: [list]
   Notes: [any observations specific to this story]
   ---
3. If you discovered a reusable lesson (gotcha, pattern, best practice), add it to LEARNINGS.md under the appropriate category
4. Commit: git add -A && git commit -m 'feat([ID]): [title]'

WHEN ALL STORIES COMPLETE:
1. Update FEATURES.md (if it exists):
   - Find the line with this feature name ([feature-name])
   - Change '- [ ]' to '- [x]' to mark it complete
2. Update p2p.config.json:
   - Set currentFeature to null
3. Check FEATURES.md for the next feature:
   - Find the first line that still has '- [ ]'
   - If found, output: 'Next feature: [feature-name] - To continue, run: Plan feature: [feature-name]'
   - If all features are complete, output: 'All planned features complete!'
4. Output <promise>COMPLETE</promise>

If stuck after 3 attempts, document blockers and move to next story." --max-iterations 50 --completion-promise "COMPLETE"

Monitor progress with: p2p-monitor status
```

Replace ALL instances of `[feature-name]` with the actual feature folder name. The command must be copy-paste ready.
