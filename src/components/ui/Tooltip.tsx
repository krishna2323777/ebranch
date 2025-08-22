import React, { useState } from 'react';
import { InfoIcon } from 'lucide-react';
/**
 * Props for the Tooltip component
 */
interface TooltipProps {
  /** Content to display in the tooltip */
  content: string;
  /** Optional element to trigger the tooltip (defaults to info icon) */
  children?: React.ReactNode;
  /** Position of the tooltip */
  position?: 'top' | 'right' | 'bottom' | 'left';
}
/**
 * A reusable tooltip component
 */
export const Tooltip = ({
  content,
  children,
  position = 'top'
}: TooltipProps) => {
  const [isVisible, setIsVisible] = useState(false);
  // Position styles for different tooltip placements
  const positionStyles = {
    top: {
      tooltip: '-top-2 left-1/2 transform -translate-x-1/2 -translate-y-full mb-2',
      arrow: 'bottom-0 left-1/2 transform -translate-x-1/2 translate-y-1/2 rotate-45'
    },
    right: {
      tooltip: 'top-0 left-full ml-2',
      arrow: 'absolute w-2 h-2 bg-indigo-900 transform rotate-45 -left-1 top-3'
    },
    bottom: {
      tooltip: 'top-full left-1/2 transform -translate-x-1/2 mt-2',
      arrow: 'top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 rotate-45'
    },
    left: {
      tooltip: 'top-0 right-full mr-2',
      arrow: 'absolute w-2 h-2 bg-indigo-900 transform rotate-45 -right-1 top-3'
    }
  };
  return <div className="relative inline-block">
      <div onMouseEnter={() => setIsVisible(true)} onMouseLeave={() => setIsVisible(false)} onClick={() => setIsVisible(!isVisible)}>
        {children || <button type="button" className="text-indigo-300 hover:text-indigo-100 focus:outline-none" aria-label="Show information">
            <InfoIcon size={16} />
          </button>}
      </div>
      {isVisible && <div className={`absolute z-10 w-64 p-3 text-sm text-indigo-200 bg-indigo-900 border border-indigo-500/30 rounded-lg shadow-lg ${positionStyles[position].tooltip}`} role="tooltip">
          {content}
          <div className={positionStyles[position].arrow}></div>
        </div>}
    </div>;
};