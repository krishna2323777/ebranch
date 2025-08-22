import React from 'react';
export function StackedChannelsVisual() {
  return <svg width="1200" height="800" viewBox="0 0 1200 800" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Background */}
      <rect width="1200" height="800" rx="12" fill="#1B1537" />
      {/* Decorative elements */}
      <circle cx="600" cy="400" r="300" fill="#2D2755" fillOpacity="0.4" />
      <circle cx="600" cy="400" r="200" fill="#4A2D80" fillOpacity="0.3" />
      {/* Stacked Channels Visualization */}
      <g transform="translate(300, 200)">
        {/* Channel 1 - Tax Authority */}
        <rect x="0" y="0" width="600" height="80" rx="8" fill="#EA3A70" fillOpacity="0.9" />
        <text x="20" y="45" fontFamily="Arial" fontSize="20" fontWeight="600" fill="white">
          Tax Authority Communications
        </text>
        <circle cx="560" cy="40" r="12" fill="white" fillOpacity="0.9" />
        <text x="560" y="45" fontFamily="Arial" fontSize="16" fontWeight="bold" fill="#EA3A70" textAnchor="middle">
          3
        </text>
        {/* Channel 2 - Client Onboarding */}
        <rect x="0" y="100" width="600" height="80" rx="8" fill="#6B46C1" fillOpacity="0.9" />
        <text x="20" y="145" fontFamily="Arial" fontSize="20" fontWeight="600" fill="white">
          Client Onboarding Process
        </text>
        <circle cx="560" cy="140" r="12" fill="white" fillOpacity="0.9" />
        <text x="560" y="145" fontFamily="Arial" fontSize="16" fontWeight="bold" fill="#6B46C1" textAnchor="middle">
          2
        </text>
        {/* Channel 3 - Entity Management */}
        <rect x="0" y="200" width="600" height="80" rx="8" fill="#0EA5E9" fillOpacity="0.9" />
        <text x="20" y="245" fontFamily="Arial" fontSize="20" fontWeight="600" fill="white">
          Entity Management Updates
        </text>
        <circle cx="560" cy="240" r="12" fill="white" fillOpacity="0.9" />
        <text x="560" y="245" fontFamily="Arial" fontSize="16" fontWeight="bold" fill="#0EA5E9" textAnchor="middle">
          5
        </text>
        {/* Channel 4 - Financial Reporting */}
        <rect x="0" y="300" width="600" height="80" rx="8" fill="#10B981" fillOpacity="0.9" />
        <text x="20" y="345" fontFamily="Arial" fontSize="20" fontWeight="600" fill="white">
          Financial Reporting
        </text>
        <circle cx="560" cy="340" r="12" fill="white" fillOpacity="0.9" />
        <text x="560" y="345" fontFamily="Arial" fontSize="16" fontWeight="bold" fill="#10B981" textAnchor="middle">
          1
        </text>
        {/* Connecting Lines */}
        <path d="M300 80 L300 100" stroke="white" strokeWidth="2" strokeDasharray="4 4" />
        <path d="M300 180 L300 200" stroke="white" strokeWidth="2" strokeDasharray="4 4" />
        <path d="M300 280 L300 300" stroke="white" strokeWidth="2" strokeDasharray="4 4" />
        {/* Context Icons */}
        <circle cx="530" cy="40" r="16" fill="#FFFFFF" fillOpacity="0.2" />
        <path d="M530 34 L530 46 M524 40 L536 40" stroke="white" strokeWidth="2" />
        <circle cx="530" cy="140" r="16" fill="#FFFFFF" fillOpacity="0.2" />
        <path d="M524 140 L536 140 M530 134 L530 146" stroke="white" strokeWidth="2" />
        <circle cx="530" cy="240" r="16" fill="#FFFFFF" fillOpacity="0.2" />
        <path d="M524 236 L536 244 M524 244 L536 236" stroke="white" strokeWidth="2" />
        <circle cx="530" cy="340" r="16" fill="#FFFFFF" fillOpacity="0.2" />
        <path d="M524 340 L536 340 M530 334 L530 346" stroke="white" strokeWidth="2" />
      </g>
      {/* Title */}
      <text x="600" y="120" fontFamily="Arial" fontSize="28" fontWeight="bold" fill="white" textAnchor="middle">
        Intelligent Inbox: Stacked Channels
      </text>
      <text x="600" y="160" fontFamily="Arial" fontSize="18" fill="#B794F4" textAnchor="middle">
        Multi-layered communication channels organized by business context
      </text>
      {/* Legend */}
      <rect x="400" y="650" width="400" height="80" rx="8" fill="#2D2755" fillOpacity="0.7" />
      <circle cx="430" cy="670" r="8" fill="#EA3A70" />
      <text x="450" y="675" fontFamily="Arial" fontSize="14" fill="white">
        High Priority
      </text>
      <circle cx="430" cy="700" r="8" fill="#6B46C1" />
      <text x="450" y="705" fontFamily="Arial" fontSize="14" fill="white">
        Medium Priority
      </text>
      <circle cx="430" cy="730" r="8" fill="#0EA5E9" />
      <text x="450" y="735" fontFamily="Arial" fontSize="14" fill="white">
        Standard Communications
      </text>
      <circle cx="600" cy="670" r="8" fill="#10B981" />
      <text x="620" y="675" fontFamily="Arial" fontSize="14" fill="white">
        Informational
      </text>
      <circle cx="600" cy="700" r="8" fill="white" fillOpacity="0.2" />
      <text x="620" y="705" fontFamily="Arial" fontSize="14" fill="white">
        Context Link
      </text>
      <circle cx="600" cy="730" r="12" fill="white" />
      <text x="600" cy="735" fontFamily="Arial" fontSize="14" fontWeight="bold" fill="#1B1537" textAnchor="middle">
        3
      </text>
      <text x="620" y="735" fontFamily="Arial" fontSize="14" fill="white">
        Unread Count
      </text>
    </svg>;
}