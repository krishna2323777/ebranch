import React, { useEffect, useState } from 'react';
/**
 * @STATUS: ACTIVE_PRODUCTION
 * @USAGE: Quick navigation overlay (complementary to existing navigation)
 * @ROUTE_USAGE: Accessible via keyboard shortcut (Cmd/Ctrl + K)
 * @IMPORT_COUNT: Optional overlay component
 * @LAST_MODIFIED: 2024-02-20
 *
 * @USER_JOURNEY: QUICK_ACCESS
 * @JOURNEY_STEP: 0 - Rapid Navigation
 * @USER_VALUE: Fast access to any platform feature
 * @PROCESS_SEQUENCE: Shortcut → Search → Navigate
 * @UX_ENHANCEMENT: Keyboard-first navigation
 * @COMPETITIVE_ADVANTAGE: Efficient Platform Navigation
 *
 * @PARENT_COMPONENT: AppLayout.tsx (as overlay)
 * @CHILD_COMPONENTS:
 * - SearchResults: Displays matching routes
 * - KeyboardShortcuts: Shows available shortcuts
 *
 * @DATA_PROVIDERS:
 * - NavigationContext: Access existing routes
 * - SearchContext: Manages search state
 *
 * @DATA_CONSUMERS:
 * - Analytics: Tracks quick navigation usage
 * - RouterManager: Handles navigation
 */

import { useNavigate } from 'react-router-dom';
import { Command } from 'lucide-react';
interface QuickNavProps {
  onClose: () => void;
}
export function QuickNav({
  onClose
}: QuickNavProps) {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsOpen(true);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);
  if (!isOpen) return null;
  return <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="min-h-screen px-4 text-center">
        <div className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity" />
        <div className="inline-block w-full max-w-md my-8 p-6 overflow-hidden text-left align-middle transition-all transform bg-white shadow-xl rounded-2xl">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center">
              <Command className="h-5 w-5 text-gray-400 mr-2" />
              <span className="text-sm text-gray-500">Quick Navigation</span>
            </div>
            <kbd className="px-2 py-1 text-xs font-semibold text-gray-800 bg-gray-100 border border-gray-200 rounded-lg">
              ESC to close
            </kbd>
          </div>
          {/* Keep existing navigation structure, just provide quick access */}
          <input type="text" className="w-full px-4 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Type to search..." autoFocus />
        </div>
      </div>
    </div>;
}