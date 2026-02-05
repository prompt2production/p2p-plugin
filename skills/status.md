# p2p:status - Show Progress Status

Manually triggered with `/p2p:status`.

## What This Skill Does

Displays progress status in the terminal:
1. Reads all feature folders
2. Parses prd.json for story counts
3. Shows formatted progress summary

## Instructions

### 1. Scan Features Directory

Read `features/` directory and find all feature folders containing prd.json.

### 2. For Each Feature

Parse prd.json and calculate:
- Total stories
- Completed stories (where `passes: true`)
- Percentage complete
- Current story (first with `passes: false`)

Also check progress.txt for timing information if available.

### 3. Display Progress

Output a formatted summary:

```
📊 Prompt2Production Progress
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Overall Progress
████████████░░░░░░░░░░░░░░░░░░ 40%
12/30 stories complete

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

✅ recipe-crud                    COMPLETE
   features/recipe-crud
   ██████████████████████████████ 100% (8/8)
   ⏱ 23m total

🔄 user-auth                      IN PROGRESS
   features/user-auth
   ████████████░░░░░░░░░░░░░░░░░░ 40% (4/10)
   ⏱ 15m elapsed

   ✅ AUTH-001: Create user model
   ✅ AUTH-002: Add Zod validation
   ✅ AUTH-003: Create auth API routes
   ✅ AUTH-004: Create login form component
   🔄 AUTH-005: Create registration page       ← CURRENT
   ⬜ AUTH-006: Add session management
   ⬜ AUTH-007: Create protected route wrapper
   ⬜ AUTH-008: Add logout functionality
   ⬜ AUTH-009: Create user profile page
   ⬜ AUTH-010: Write e2e tests

⬜ search-filters                  PENDING
   features/search-filters
   ░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░ 0% (0/12)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Last updated: [timestamp]
```

### 4. Handle Edge Cases

**No features found:**
```
📊 Prompt2Production Progress
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

No features found.

Start planning with: Plan feature: [description]
```

**No stories in feature:**
```
⚠️ [feature-name] has no stories defined in prd.json
```

### 5. Current Feature Highlight

If p2p.config.json has `currentFeature` set, highlight that feature:

```
📍 Currently building: [feature-name]
   Story: [STORY-ID] - [title]
```

### Progress Bar Characters

Use Unicode block characters for visual progress:
- Filled: █
- Empty: ░
- Calculate filled blocks: `Math.round((percentage / 100) * 30)`
