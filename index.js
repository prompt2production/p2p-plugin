/**
 * Prompt2Production - Claude Code Plugin
 *
 * AI-driven development methodology with structured planning and progress tracking.
 *
 * Skills:
 * - p2p:init     - Initialize P2P in current project
 * - p2p:project  - Project brief workflow (triggered by "Project:")
 * - p2p:design   - Design system generation (triggered by "Design system:")
 * - p2p:features - Feature roadmap creation (triggered by "Plan features:")
 * - p2p:feature  - Single feature planning (triggered by "Plan feature:")
 * - p2p:build    - Start Ralph loop for current feature
 * - p2p:status   - Show progress in terminal
 * - p2p:complete - Mark feature done (triggered by "Feature complete:")
 */

export const name = 'prompt2production'
export const version = '1.0.0'

export function activate(context) {
  // Plugin activated - skills are loaded from markdown files
  console.log('Prompt2Production plugin activated')
}

export function deactivate() {
  // Cleanup if needed
}
