# Modal Navigation Patterns
This document describes modal navigation patterns used in the application WITHOUT modifying any existing components.
## Modal Navigation Overview
The application uses modals for focused workflows that temporarily overlay the main navigation. This pattern preserves context while guiding users through specific tasks.
## Existing Modal Patterns (PRESERVED AS IS)
### 1. Market Selection Modal
- **Component:** `AddTargetMarketModal.tsx`
- **Navigation Pattern:** Selection → Confirmation → Return
- **Trigger Points:** "Add Market" button in Company Profile
- **Exit Points:** Close button, market selection
### 2. Upgrade Modal
- **Component:** `UpgradeModal.tsx`
- **Navigation Pattern:** Option Selection → Registration Flow → Confirmation
- **Trigger Points:** Upgrade buttons in various locations
- **Exit Points:** Close button, completion of registration
### 3. Workflow Modals
- **Component:** `DutchBVRegistration.tsx` (and others)
- **Navigation Pattern:** Multi-step wizard with progress tracking
- **Trigger Points:** From option selection modals
- **Exit Points:** Close button, completion, cancellation
## Modal Navigation Best Practices
1. **Preserve Context**
   - Modals maintain underlying page context
   - Background content remains visible but inactive
   - Return path is always clear and consistent
2. **Clear Exit Points**
   - Every modal has explicit exit mechanisms
   - Close buttons are consistently positioned
   - Escape key provides keyboard exit option
3. **Progressive Disclosure**
   - Information is revealed progressively
   - Complex flows are broken into logical steps
   - Previous steps remain accessible when appropriate
4. **State Preservation**
   - Form data is preserved between steps
   - Accidental navigation triggers confirmation
   - Completed steps are visually indicated
## Modal-to-Page Transitions
Some modals can transition to full pages for complex workflows:
1. **Initial Context:** Modal overlay for quick actions
2. **Expanded Context:** Transition to full page for detailed workflows
3. **Return Context:** Clear path back to original location
## Accessibility Considerations
- Focus is trapped within active modal
- Screen readers announce modal content appropriately
- Keyboard navigation follows logical tab order
- High contrast visual indicators for active elements
## Example Modal Navigation Flow