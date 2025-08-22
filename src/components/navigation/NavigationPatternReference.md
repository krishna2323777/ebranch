# Navigation Pattern Reference
This document provides a reference of existing navigation patterns WITHOUT modifying any components.
## Primary Navigation Patterns
### 1. Sidebar Navigation
- Location: Left sidebar
- Purpose: Primary application navigation
- Behavior: Persistent across all pages
- Sections: Core, Management, Services, Communication
### 2. Section Navigation
- Location: Below header
- Purpose: Navigate within a section
- Behavior: Context-sensitive to current section
- Example: Corporate section tabs (Overview, Documents, Directors, Mailbox)
### 3. Breadcrumb Navigation
- Location: Below header
- Purpose: Hierarchical location indicator
- Behavior: Shows path from home to current page
- Example: Home > Corporate > Documents
### 4. Tab Navigation
- Location: Within content areas
- Purpose: Switch between related content views
- Behavior: Preserves content context while changing view
- Example: Base Location / Target Market tabs
## Modal Navigation Patterns
### 1. Full-Screen Modals
- Purpose: Focused workflows
- Behavior: Overlay main content, require completion or dismissal
- Example: Add Target Market, Upgrade Modal
### 2. Slide-In Panels
- Purpose: Contextual information or actions
- Behavior: Slide in from edge, can be dismissed
- Example: Notification panel, quick actions
### 3. Multi-Step Wizards
- Purpose: Guide through complex processes
- Behavior: Sequential steps with progress tracking
- Example: Registration workflows, onboarding
## Interaction Patterns
### 1. Direct Navigation
- Trigger: Click on navigation item
- Behavior: Immediate navigation to destination
- Example: Sidebar menu items
### 2. Progressive Disclosure
- Trigger: Click on item to reveal more details
- Behavior: Expands in place or navigates to detail view
- Example: List item to detail view
### 3. Contextual Actions
- Trigger: Selection or hover state
- Behavior: Reveals actions relevant to current item
- Example: Document row actions
### 4. Search Navigation
- Trigger: Enter query in search field
- Behavior: Displays matching results for navigation
- Example: Global search in header
## Navigation State Indicators
### 1. Active State
- Visual: Highlighted background, different text color
- Purpose: Indicate current location
- Example: Active sidebar item
### 2. Progress Indicators
- Visual: Steps, progress bar, or breadcrumbs
- Purpose: Show location in multi-step process
- Example: Registration wizard steps
### 3. Status Indicators
- Visual: Badges, icons, or labels
- Purpose: Show item status affecting navigation
- Example: Completed, pending, or warning states
## Responsive Navigation Patterns
### 1. Collapsible Sidebar
- Behavior: Collapses to icons on smaller screens
- Purpose: Preserve navigation while saving space
- Trigger: Screen size breakpoint or toggle button
### 2. Priority Navigation
- Behavior: Less important items move to overflow menu
- Purpose: Focus on key navigation items on small screens
- Example: Tab overflow to dropdown
### 3. Bottom Navigation
- Behavior: Key actions move to bottom bar on mobile
- Purpose: Thumb-friendly navigation on mobile
- Example: Mobile action bar
This reference documents existing patterns without modifying any components.