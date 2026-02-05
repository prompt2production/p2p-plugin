# p2p:build - Start Ralph Loop

Manually triggered with `/p2p:build`.

## What This Skill Does

Generates and prepares the Ralph loop command for the current feature:
1. Reads p2p.config.json for current feature
2. Validates feature folder exists with prd.json
3. Outputs ready-to-use Ralph command

## Instructions

### 1. Read Configuration

Load p2p.config.json and get:
- `currentFeature` - The feature folder name
- `testCommand` - Command to run tests
- `e2eCommand` - Command to run e2e tests

### 2. Validate Feature

Check that `features/[currentFeature]/` exists and contains:
- prd.json with stories array
- progress.txt (create if missing)

If no current feature is set:
```
⚠️ No current feature set.

Either:
1. Set a feature: Plan feature: [description]
2. Or update p2p.config.json manually
```

### 3. Analyze Progress

Read prd.json and show current status:
- Total stories
- Completed stories
- Next story to work on

### 4. Output Ralph Command

Generate the full command:

```
📊 Current Feature: [Feature Name]
   Progress: [X]/[Y] stories complete

Starting from story: [STORY-ID] - [title]

Run Ralph with:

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
   - [testCommand] (for unit tests)
   - [e2eCommand] (only for e2e stories)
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

### 5. If Feature is Complete

If all stories in prd.json have `passes: true`:

```
✅ Feature [feature-name] is already complete!

To mark it officially complete: Feature complete: [feature-name]

Or start the next feature: Plan feature: [next-feature-name]
```
