import React from 'react';
export function MultiEntityInboxVisual() {
  return <svg width="1200" height="800" viewBox="0 0 1200 800" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Background */}
      <rect width="1200" height="800" rx="12" fill="#1B1537" />
      {/* Decorative elements */}
      <circle cx="600" cy="400" r="350" fill="#2D2755" fillOpacity="0.3" />
      <circle cx="600" cy="400" r="250" fill="#4A2D80" fillOpacity="0.2" />
      {/* Title */}
      <text x="600" y="100" fontFamily="Arial" fontSize="28" fontWeight="bold" fill="white" textAnchor="middle">
        Multi-Entity Unified Inbox
      </text>
      <text x="600" y="140" fontFamily="Arial" fontSize="18" fill="#B794F4" textAnchor="middle">
        Consolidated view across all business entities and jurisdictions
      </text>
      {/* Main Visualization */}
      <g transform="translate(150, 200)">
        {/* Entity Circles */}
        <circle cx="150" cy="150" r="100" fill="#EA3A70" fillOpacity="0.8" />
        <text x="150" y="145" fontFamily="Arial" fontSize="16" fontWeight="bold" fill="white" textAnchor="middle">
          TechVision B.V.
        </text>
        <text x="150" y="170" fontFamily="Arial" fontSize="14" fill="white" textAnchor="middle">
          Netherlands
        </text>
        <circle cx="150" cy="120" r="15" fill="white" fillOpacity="0.9" />
        <text x="150" y="125" fontFamily="Arial" fontSize="14" fontWeight="bold" fill="#EA3A70" textAnchor="middle">
          8
        </text>
        <circle cx="450" cy="150" r="100" fill="#6B46C1" fillOpacity="0.8" />
        <text x="450" y="145" fontFamily="Arial" fontSize="16" fontWeight="bold" fill="white" textAnchor="middle">
          TechVision Ltd.
        </text>
        <text x="450" y="170" fontFamily="Arial" fontSize="14" fill="white" textAnchor="middle">
          United Kingdom
        </text>
        <circle cx="450" cy="120" r="15" fill="white" fillOpacity="0.9" />
        <text x="450" y="125" fontFamily="Arial" fontSize="14" fontWeight="bold" fill="#6B46C1" textAnchor="middle">
          5
        </text>
        <circle cx="750" cy="150" r="100" fill="#0EA5E9" fillOpacity="0.8" />
        <text x="750" y="145" fontFamily="Arial" fontSize="16" fontWeight="bold" fill="white" textAnchor="middle">
          TechVision GmbH
        </text>
        <text x="750" y="170" fontFamily="Arial" fontSize="14" fill="white" textAnchor="middle">
          Germany
        </text>
        <circle cx="750" cy="120" r="15" fill="white" fillOpacity="0.9" />
        <text x="750" y="125" fontFamily="Arial" fontSize="14" fontWeight="bold" fill="#0EA5E9" textAnchor="middle">
          3
        </text>
        <circle cx="300" cy="350" r="100" fill="#10B981" fillOpacity="0.8" />
        <text x="300" y="345" fontFamily="Arial" fontSize="16" fontWeight="bold" fill="white" textAnchor="middle">
          TechVision Inc.
        </text>
        <text x="300" y="370" fontFamily="Arial" fontSize="14" fill="white" textAnchor="middle">
          United States
        </text>
        <circle cx="300" cy="320" r="15" fill="white" fillOpacity="0.9" />
        <text x="300" y="325" fontFamily="Arial" fontSize="14" fontWeight="bold" fill="#10B981" textAnchor="middle">
          6
        </text>
        <circle cx="600" cy="350" r="100" fill="#F59E0B" fillOpacity="0.8" />
        <text x="600" y="345" fontFamily="Arial" fontSize="16" fontWeight="bold" fill="white" textAnchor="middle">
          TechVision Pte.
        </text>
        <text x="600" y="370" fontFamily="Arial" fontSize="14" fill="white" textAnchor="middle">
          Singapore
        </text>
        <circle cx="600" cy="320" r="15" fill="white" fillOpacity="0.9" />
        <text x="600" y="325" fontFamily="Arial" fontSize="14" fontWeight="bold" fill="#F59E0B" textAnchor="middle">
          4
        </text>
        {/* Connecting Lines */}
        <path d="M240 190 L360 190" stroke="white" strokeWidth="2" strokeDasharray="4 4" />
        <path d="M540 190 L660 190" stroke="white" strokeWidth="2" strokeDasharray="4 4" />
        <path d="M200 230 L250 300" stroke="white" strokeWidth="2" strokeDasharray="4 4" />
        <path d="M700 230 L650 300" stroke="white" strokeWidth="2" strokeDasharray="4 4" />
        <path d="M380 320 L520 320" stroke="white" strokeWidth="2" strokeDasharray="4 4" />
      </g>
      {/* Unified Inbox Panel */}
      <rect x="200" y="500" width="800" height="200" rx="8" fill="#2D2755" />
      <text x="600" y="540" fontFamily="Arial" fontSize="22" fontWeight="bold" fill="white" textAnchor="middle">
        Unified Inbox View
      </text>
      {/* Inbox Items */}
      <rect x="240" y="560" width="720" height="30" rx="4" fill="#EA3A70" fillOpacity="0.7" />
      <circle cx="260" cy="575" r="8" fill="#EA3A70" />
      <text x="280" y="578" fontFamily="Arial" fontSize="14" fill="white">
        Tax Authority Notice - TechVision B.V.
      </text>
      <text x="900" y="578" fontFamily="Arial" fontSize="14" fill="white" textAnchor="end">
        30m ago
      </text>
      <rect x="240" y="600" width="720" height="30" rx="4" fill="#6B46C1" fillOpacity="0.7" />
      <circle cx="260" cy="615" r="8" fill="#6B46C1" />
      <text x="280" y="618" fontFamily="Arial" fontSize="14" fill="white">
        Brexit Update - TechVision Ltd.
      </text>
      <text x="900" y="618" fontFamily="Arial" fontSize="14" fill="white" textAnchor="end">
        1h ago
      </text>
      <rect x="240" y="640" width="720" height="30" rx="4" fill="#10B981" fillOpacity="0.7" />
      <circle cx="260" cy="655" r="8" fill="#10B981" />
      <text x="280" y="658" fontFamily="Arial" fontSize="14" fill="white">
        IRS Filing Confirmation - TechVision Inc.
      </text>
      <text x="900" y="658" fontFamily="Arial" fontSize="14" fill="white" textAnchor="end">
        2h ago
      </text>
      {/* Legend */}
      <rect x="400" y="720" width="400" height="40" rx="8" fill="#4A2D80" fillOpacity="0.7" />
      <text x="600" y="745" fontFamily="Arial" fontSize="14" fill="#B794F4" textAnchor="middle">
        All communications from multiple entities in a single view
      </text>
    </svg>;
}