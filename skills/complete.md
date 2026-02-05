# p2p:complete - Mark Feature Complete

Triggered when user message starts with "Feature complete:" (optionally followed by feature name).

## What This Skill Does

Marks a feature as complete and updates all tracking files:
1. Updates FEATURES.md checkbox
2. Clears currentFeature in p2p.config.json
3. Identifies next feature in roadmap
4. Outputs prompt to continue

## Instructions

### 1. Determine Feature

If feature name is provided: use that
If not: use `currentFeature` from p2p.config.json
If neither: ask the user which feature to complete

### 2. Verify Completion

Check `features/[feature-name]/prd.json`:
- All stories should have `passes: true`
- If not all complete, warn user:

```
⚠️ Feature [feature-name] has incomplete stories:

  ⬜ [STORY-ID]: [title]
  ⬜ [STORY-ID]: [title]

Mark as complete anyway? This is unusual but sometimes necessary.
```

### 3. Update FEATURES.md

Find the line with this feature and change the checkbox:

Before:
```markdown
- [ ] **recipe-crud** — CRUD operations for recipes
```

After:
```markdown
- [x] **recipe-crud** — CRUD operations for recipes
```

### 4. Update p2p.config.json

Set `currentFeature` to null:

```json
{
  "currentFeature": null
}
```

### 5. Identify Next Feature

Read FEATURES.md and find the first unchecked feature:
- Look for lines matching `- [ ] **[feature-name]**`
- Extract the feature name

### 6. Output

**If next feature exists:**
```
✅ Feature complete: [feature-name]

Updated:
  - FEATURES.md (marked [x])
  - p2p.config.json (cleared currentFeature)

📊 Progress: [X]/[Y] features complete

Next feature: [next-feature-name]

Continue with:
  Plan feature: [next-feature-name]
```

**If all features complete:**
```
🎉 All features complete!

[Feature-name] was the final feature.

📊 Final Progress:
  - [N] features built
  - [M] stories implemented
  - [T] total build time

Congratulations on completing the roadmap!
```

### 7. Handle Missing Files

**No FEATURES.md:**
- Just update p2p.config.json
- Inform user FEATURES.md wasn't found

**No p2p.config.json:**
- Suggest running `/p2p:init` first
- Or create minimal config

### 8. Handle Feature Not Found

If the specified feature doesn't exist in FEATURES.md:

```
⚠️ Feature [feature-name] not found in FEATURES.md

Available features:
  - [ ] feature-a
  - [ ] feature-b
  - [x] feature-c (already complete)
```
