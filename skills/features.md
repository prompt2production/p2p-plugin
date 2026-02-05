# p2p:features - Feature Roadmap Creation

Triggered when user message starts with "Plan features:" (plural).

## What This Skill Does

Creates a prioritized feature roadmap by:
1. Reading project context from p2p.config.json and PROJECT_BRIEF.md
2. Generating FEATURES.md with grouped, prioritized features
3. Using checkbox format for progress tracking

## Instructions

### 1. Read Project Context

Load and understand:
- p2p.config.json for project metadata
- PROJECT_BRIEF.md for requirements and goals
- DESIGN_SYSTEM.md to understand UI scope

### 2. Analyze and Decompose

Break the project into logical features:
- Start with foundation (data models, basic CRUD)
- Then core functionality (main user flows)
- Then enhancements (secondary features)
- Finally polish (nice-to-haves)

### 3. Generate FEATURES.md

Create the roadmap file:

```markdown
# Feature Roadmap

Prioritized features for [Project Name], ordered by build sequence.

## Phase 1: Foundation

Core data models and basic operations.

- [ ] **[feature-name]** — [Brief description of what this feature does]
- [ ] **[feature-name]** — [Brief description]

## Phase 2: Core Functionality

Main user-facing features.

- [ ] **[feature-name]** — [Brief description]
- [ ] **[feature-name]** — [Brief description]
- [ ] **[feature-name]** — [Brief description]

## Phase 3: Enhancement

Additional features that improve the experience.

- [ ] **[feature-name]** — [Brief description]
- [ ] **[feature-name]** — [Brief description]

## Phase 4: Polish

Nice-to-have features for a complete product.

- [ ] **[feature-name]** — [Brief description]

---

## Progress

**Total Features:** [N]
**Completed:** 0

## Next Step

Start building with:
```
Plan feature: [first-feature-name]
```

---

*Roadmap generated on [date]*
```

### Feature Naming Guidelines

- Use kebab-case: `recipe-crud`, `user-auth`, `search-filters`
- Be specific but concise
- Avoid generic names like "setup" or "misc"

### Feature Sizing Guidelines

- **Small** (5-10 stories): Single model CRUD, simple form
- **Medium** (10-20 stories): Multi-page flow, complex validation
- **Large** (20-30 stories): Authentication, integrations, complex features

### Phase Assignment

**Phase 1 (Foundation):**
- Database models and migrations
- Basic CRUD for core entities
- Authentication (if needed)

**Phase 2 (Core):**
- Main user workflows
- Key business logic
- Essential UI components

**Phase 3 (Enhancement):**
- Search and filtering
- Sorting and pagination
- Notifications
- Settings and preferences

**Phase 4 (Polish):**
- Analytics
- Export/import
- Advanced features
- Performance optimization

### 4. Update p2p.config.json

Add a reference to indicate features have been planned:

```json
{
  "featuresPlanned": true
}
```

### 5. Output

```
✅ Feature roadmap created!

FEATURES.md contains [N] features across [M] phases:

Phase 1 (Foundation): [list]
Phase 2 (Core): [list]
Phase 3 (Enhancement): [list]
Phase 4 (Polish): [list]

Start building with:
  Plan feature: [first-feature-name]
```

## Feature Iteration

Handle user requests to modify the roadmap:
- "Add a feature for [X]" → Add to appropriate phase
- "Remove [feature-name]" → Remove from list
- "Move [feature] to Phase 1" → Reorder
- "Split [feature] into two" → Create two separate entries
- "Rename [feature] to [new-name]" → Update the name

When user approves ("looks good", "let's start"):

```
✅ Feature roadmap finalized!

Start building with:
  Plan feature: [first-feature-name]
```
