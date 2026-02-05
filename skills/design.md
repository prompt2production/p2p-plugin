# p2p:design - Design System Generation

Triggered when user message starts with "Design system:" followed by a description.

## What This Skill Does

Generates a comprehensive design system based on user preferences:
1. Reads project context from p2p.config.json
2. Generates DESIGN_SYSTEM.md with all visual specifications
3. Optionally creates CSS variables file
4. Optionally creates a design reference page

## Instructions

### 1. Read Project Context

Load p2p.config.json to understand:
- Project type (informs appropriate visual style)
- Framework (determines CSS approach)

### 2. Parse Design Preferences

From the user's message, identify:
- Color preferences (specific colors, moods like "dark", "minimal")
- Style references (like "Linear", "Notion", "Stripe")
- Layout preferences (sidebar, top nav)
- Any attached inspiration images

### 3. Generate DESIGN_SYSTEM.md

Create comprehensive design documentation:

```markdown
# Design System

Design language for [Project Name].

## Color Palette

### Primary Colors
- **Primary**: `#[hex]` - [usage description]
- **Primary Foreground**: `#[hex]` - text on primary
- **Primary Hover**: `#[hex]` - interactive states

### Secondary Colors
- **Secondary**: `#[hex]`
- **Secondary Foreground**: `#[hex]`

### Neutral Colors
- **Background**: `#[hex]`
- **Foreground**: `#[hex]`
- **Muted**: `#[hex]`
- **Muted Foreground**: `#[hex]`
- **Border**: `#[hex]`

### Semantic Colors
- **Success**: `#[hex]`
- **Warning**: `#[hex]`
- **Danger/Destructive**: `#[hex]`
- **Info**: `#[hex]`

## Typography

### Font Family
- **Sans**: [Font name] (headings, body)
- **Mono**: [Font name] (code)

### Font Sizes
- `xs`: 0.75rem (12px)
- `sm`: 0.875rem (14px)
- `base`: 1rem (16px)
- `lg`: 1.125rem (18px)
- `xl`: 1.25rem (20px)
- `2xl`: 1.5rem (24px)
- `3xl`: 1.875rem (30px)
- `4xl`: 2.25rem (36px)

### Font Weights
- Normal: 400
- Medium: 500
- Semibold: 600
- Bold: 700

## Spacing

Using a 4px base unit:
- `1`: 0.25rem (4px)
- `2`: 0.5rem (8px)
- `3`: 0.75rem (12px)
- `4`: 1rem (16px)
- `5`: 1.25rem (20px)
- `6`: 1.5rem (24px)
- `8`: 2rem (32px)
- `10`: 2.5rem (40px)
- `12`: 3rem (48px)

## Border Radius

- `sm`: 0.125rem (2px)
- `default`: 0.375rem (6px)
- `md`: 0.5rem (8px)
- `lg`: 0.75rem (12px)
- `xl`: 1rem (16px)
- `2xl`: 1.5rem (24px)
- `full`: 9999px

## Shadows

- `sm`: 0 1px 2px rgba(0,0,0,0.05)
- `default`: 0 1px 3px rgba(0,0,0,0.1), 0 1px 2px rgba(0,0,0,0.06)
- `md`: 0 4px 6px rgba(0,0,0,0.1)
- `lg`: 0 10px 15px rgba(0,0,0,0.1)
- `xl`: 0 20px 25px rgba(0,0,0,0.15)

## Layout

### Structure
- **Layout Type**: [Sidebar / Top Nav / Minimal]
- **Content Width**: [Full / Contained (max-w-7xl)]
- **Sidebar Width**: [If applicable, e.g., 256px]

### Responsive Breakpoints
- `sm`: 640px
- `md`: 768px
- `lg`: 1024px
- `xl`: 1280px
- `2xl`: 1536px

## Component Patterns

### Buttons
- Primary: Solid background, white text
- Secondary: Muted background
- Outline: Border only, transparent background
- Ghost: No background, text only
- Destructive: Red/danger color

### Cards
- Background: card color
- Border: subtle border
- Radius: lg
- Padding: 6 (24px)

### Forms
- Input height: 40px (h-10)
- Border: subtle, darker on focus
- Radius: md
- Error state: red border + message

### Tables
- Striped or hover rows
- Header: bold, muted background
- Cell padding: 3-4

### Modals/Dialogs
- Centered, overlay background
- Max width: sm-lg based on content
- Radius: lg-xl

---

*Design system generated for [Project Name]*
```

### 4. Update CSS Variables (Framework-Specific)

For Next.js/React with Tailwind, update `src/app/globals.css` or create `src/styles/design-tokens.css`:

```css
@theme inline {
  --color-primary: [hex];
  --color-primary-foreground: [hex];
  --color-secondary: [hex];
  --color-secondary-foreground: [hex];
  --color-background: [hex];
  --color-foreground: [hex];
  --color-muted: [hex];
  --color-muted-foreground: [hex];
  --color-border: [hex];
  --color-destructive: [hex];
  /* ... etc */
}
```

### 5. Create Design Reference Page (Optional)

If the framework supports it, offer to create a `/design` page that showcases:
- Color swatches
- Typography scale
- Button variants
- Form elements
- Cards
- Other components

### 6. Output

```
✅ Design system generated!

Created/Updated:
  - DESIGN_SYSTEM.md (full specifications)
  - src/app/globals.css (CSS variables)

View your design system at: /design (after starting dev server)

Next step: Plan your features with:
  Plan features:
  (or jump straight to a feature with "Plan feature: [name]")
```

## Design Iteration

If the user requests changes after initial generation (e.g., "make it darker", "try purple instead"):
1. Update the relevant sections in DESIGN_SYSTEM.md
2. Update CSS variables
3. Regenerate the /design page if it exists

When user indicates approval ("looks good", "let's move on"):
```
✅ Design system finalized!

Next step: Break down your project into features with:
  Plan features:
```
