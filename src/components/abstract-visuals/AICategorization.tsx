import React from 'react';
export function AICategorization() {
  return <svg width="1200" height="800" viewBox="0 0 1200 800" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Background */}
      <rect width="1200" height="800" rx="12" fill="#1B1537" />
      {/* Decorative elements */}
      <circle cx="600" cy="400" r="350" fill="#2D2755" fillOpacity="0.3" />
      <circle cx="600" cy="400" r="250" fill="#4A2D80" fillOpacity="0.2" />
      {/* Title */}
      <text x="600" y="100" fontFamily="Arial" fontSize="28" fontWeight="bold" fill="white" textAnchor="middle">
        AI Document Categorization
      </text>
      <text x="600" y="140" fontFamily="Arial" fontSize="18" fill="#B794F4" textAnchor="middle">
        Automatic document classification and tagging using artificial
        intelligence
      </text>
      {/* Main Visualization */}
      {/* Document */}
      <g transform="translate(200, 220)">
        <rect x="0" y="0" width="250" height="350" rx="8" fill="white" />
        {/* Document Content */}
        <rect x="20" y="20" width="150" height="20" rx="4" fill="#E2E8F0" />
        <rect x="20" y="50" width="210" height="10" rx="4" fill="#E2E8F0" />
        <rect x="20" y="70" width="210" height="10" rx="4" fill="#E2E8F0" />
        <rect x="20" y="90" width="170" height="10" rx="4" fill="#E2E8F0" />
        <rect x="20" y="120" width="210" height="10" rx="4" fill="#E2E8F0" />
        <rect x="20" y="140" width="210" height="10" rx="4" fill="#E2E8F0" />
        <rect x="20" y="160" width="170" height="10" rx="4" fill="#E2E8F0" />
        <rect x="20" y="190" width="210" height="10" rx="4" fill="#E2E8F0" />
        <rect x="20" y="210" width="210" height="10" rx="4" fill="#E2E8F0" />
        <rect x="20" y="230" width="170" height="10" rx="4" fill="#E2E8F0" />
        <rect x="20" y="260" width="210" height="10" rx="4" fill="#E2E8F0" />
        <rect x="20" y="280" width="170" height="10" rx="4" fill="#E2E8F0" />
        <rect x="20" y="310" width="120" height="20" rx="4" fill="#E2E8F0" />
        {/* Highlight areas */}
        <rect x="20" y="20" width="150" height="20" rx="4" fill="#EA3A70" fillOpacity="0.3" stroke="#EA3A70" strokeWidth="1" />
        <rect x="20" y="120" width="210" height="30" rx="4" fill="#6B46C1" fillOpacity="0.3" stroke="#6B46C1" strokeWidth="1" />
        <rect x="20" y="310" width="120" height="20" rx="4" fill="#10B981" fillOpacity="0.3" stroke="#10B981" strokeWidth="1" />
      </g>
      {/* AI Processing */}
      <g transform="translate(500, 320)">
        <circle cx="100" cy="75" r="75" fill="#4A2D80" />
        <circle cx="100" cy="75" r="55" fill="#6B46C1" fillOpacity="0.7" />
        <circle cx="100" cy="75" r="35" fill="#EA3A70" fillOpacity="0.7" />
        <text x="100" y="65" fontFamily="Arial" fontSize="20" fontWeight="bold" fill="white" textAnchor="middle">
          AI
        </text>
        <text x="100" y="90" fontFamily="Arial" fontSize="14" fontWeight="bold" fill="white" textAnchor="middle">
          Analysis
        </text>
        {/* Neural network connections */}
        <path d="M40 40 L160 110" stroke="white" strokeWidth="1" strokeOpacity="0.5" />
        <path d="M40 110 L160 40" stroke="white" strokeWidth="1" strokeOpacity="0.5" />
        <path d="M70 30 L130 120" stroke="white" strokeWidth="1" strokeOpacity="0.5" />
        <path d="M70 120 L130 30" stroke="white" strokeWidth="1" strokeOpacity="0.5" />
        <path d="M40 75 L160 75" stroke="white" strokeWidth="1" strokeOpacity="0.5" />
        <path d="M100 20 L100 130" stroke="white" strokeWidth="1" strokeOpacity="0.5" />
        <circle cx="40" cy="40" r="5" fill="white" fillOpacity="0.7" />
        <circle cx="160" cy="110" r="5" fill="white" fillOpacity="0.7" />
        <circle cx="40" cy="110" r="5" fill="white" fillOpacity="0.7" />
        <circle cx="160" cy="40" r="5" fill="white" fillOpacity="0.7" />
        <circle cx="70" cy="30" r="5" fill="white" fillOpacity="0.7" />
        <circle cx="130" cy="120" r="5" fill="white" fillOpacity="0.7" />
        <circle cx="70" cy="120" r="5" fill="white" fillOpacity="0.7" />
        <circle cx="130" cy="30" r="5" fill="white" fillOpacity="0.7" />
        <circle cx="40" cy="75" r="5" fill="white" fillOpacity="0.7" />
        <circle cx="160" cy="75" r="5" fill="white" fillOpacity="0.7" />
        <circle cx="100" cy="20" r="5" fill="white" fillOpacity="0.7" />
        <circle cx="100" cy="130" r="5" fill="white" fillOpacity="0.7" />
      </g>
      {/* Categorized Results */}
      <g transform="translate(750, 220)">
        <rect x="0" y="0" width="250" height="350" rx="8" fill="#2D2755" />
        <text x="125" y="40" fontFamily="Arial" fontSize="18" fontWeight="bold" fill="white" textAnchor="middle">
          Categorized Document
        </text>
        {/* Document Type */}
        <rect x="20" y="70" width="210" height="40" rx="4" fill="#1B1537" />
        <text x="30" y="90" fontFamily="Arial" fontSize="12" fill="#B794F4">
          DOCUMENT TYPE
        </text>
        <text x="30" y="110" fontFamily="Arial" fontSize="16" fill="white">
          Tax Authority Notice
        </text>
        <circle cx="220" cy="90" r="10" fill="#EA3A70" />
        <path d="M215 90 L220 95 L225 85" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        {/* Content Category */}
        <rect x="20" y="130" width="210" height="40" rx="4" fill="#1B1537" />
        <text x="30" y="150" fontFamily="Arial" fontSize="12" fill="#B794F4">
          CONTENT CATEGORY
        </text>
        <text x="30" y="170" fontFamily="Arial" fontSize="16" fill="white">
          VAT Filing Reminder
        </text>
        <circle cx="220" cy="150" r="10" fill="#6B46C1" />
        <path d="M215 150 L220 155 L225 145" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        {/* Priority */}
        <rect x="20" y="190" width="210" height="40" rx="4" fill="#1B1537" />
        <text x="30" y="210" fontFamily="Arial" fontSize="12" fill="#B794F4">
          PRIORITY
        </text>
        <text x="30" y="230" fontFamily="Arial" fontSize="16" fill="white">
          High - Due in 7 days
        </text>
        <circle cx="220" cy="210" r="10" fill="#EA3A70" />
        <text x="220" y="214" fontFamily="Arial" fontSize="12" fontWeight="bold" fill="white" textAnchor="middle">
          !
        </text>
        {/* Auto Tags */}
        <rect x="20" y="250" width="210" height="80" rx="4" fill="#1B1537" />
        <text x="30" y="270" fontFamily="Arial" fontSize="12" fill="#B794F4">
          AUTO-GENERATED TAGS
        </text>
        <rect x="30" y="280" width="80" height="20" rx="10" fill="#EA3A70" fillOpacity="0.7" />
        <text x="70" y="294" fontFamily="Arial" fontSize="12" fill="white" textAnchor="middle">
          Tax
        </text>
        <rect x="120" y="280" width="80" height="20" rx="10" fill="#EA3A70" fillOpacity="0.7" />
        <text x="160" y="294" fontFamily="Arial" fontSize="12" fill="white" textAnchor="middle">
          VAT
        </text>
        <rect x="30" y="310" width="80" height="20" rx="10" fill="#6B46C1" fillOpacity="0.7" />
        <text x="70" y="324" fontFamily="Arial" fontSize="12" fill="white" textAnchor="middle">
          Filing
        </text>
        <rect x="120" y="310" width="80" height="20" rx="10" fill="#10B981" fillOpacity="0.7" />
        <text x="160" y="324" fontFamily="Arial" fontSize="12" fill="white" textAnchor="middle">
          Deadline
        </text>
      </g>
      {/* Connection Arrows */}
      <path d="M450 395 L500 395" stroke="white" strokeWidth="2" strokeDasharray="4 4" />
      <path d="M700 395 L750 395" stroke="white" strokeWidth="2" strokeDasharray="4 4" />
      <path d="M490 395 L500 395 L495 390" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M490 395 L500 395 L495 400" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M740 395 L750 395 L745 390" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M740 395 L750 395 L745 400" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      {/* Legend */}
      <rect x="200" y="650" width="800" height="100" rx="8" fill="#2D2755" fillOpacity="0.7" />
      <circle cx="240" cy="680" r="8" fill="#EA3A70" />
      <text x="260" y="685" fontFamily="Arial" fontSize="14" fill="white">
        Document Type Detection
      </text>
      <circle cx="240" cy="710" r="8" fill="#6B46C1" />
      <text x="260" y="715" fontFamily="Arial" fontSize="14" fill="white">
        Content Analysis
      </text>
      <circle cx="500" cy="680" r="8" fill="#10B981" />
      <text x="520" y="685" fontFamily="Arial" fontSize="14" fill="white">
        Metadata Extraction
      </text>
      <circle cx="500" cy="710" r="8" fill="#0EA5E9" />
      <text x="520" y="715" fontFamily="Arial" fontSize="14" fill="white">
        Automatic Tagging
      </text>
      <text x="600" y="740" fontFamily="Arial" fontSize="12" fill="#B794F4" textAnchor="middle">
        AI identifies document type, content, priority, and relevant tags for
        automatic routing
      </text>
    </svg>;
}