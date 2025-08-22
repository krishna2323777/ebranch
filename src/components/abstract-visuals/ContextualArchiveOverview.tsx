import React from 'react';
export function ContextualArchiveOverview() {
  return <svg width="1200" height="800" viewBox="0 0 1200 800" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Background */}
      <rect width="1200" height="800" rx="12" fill="#F8F9FC" />
      {/* Header */}
      <rect width="1200" height="70" rx="12" fill="#1B1537" />
      <circle cx="45" cy="35" r="20" fill="#EA3A70" />
      <path d="M38 35H52M45 28V42" stroke="white" strokeWidth="2" strokeLinecap="round" />
      <text x="75" y="42" fontFamily="Arial" fontSize="18" fontWeight="600" fill="white">
        Contextual Archive
      </text>
      <circle cx="1150" cy="35" r="6" fill="#4ADE80" />
      <text x="1110" y="40" fontFamily="Arial" fontSize="14" fill="white" opacity="0.8">
        Active
      </text>
      {/* Search Bar */}
      <rect x="40" y="100" width="1000" height="50" rx="8" fill="white" stroke="#E2E8F0" strokeWidth="1" />
      <circle cx="70" cy="125" r="15" fill="white" />
      <path d="M70 118C73.3137 118 76 120.686 76 124C76 127.314 73.3137 130 70 130C66.6863 130 64 127.314 64 124C64 120.686 66.6863 118 70 118ZM80 128L76 124" stroke="#94A3B8" strokeWidth="1.5" strokeLinecap="round" />
      <text x="100" y="130" fontFamily="Arial" fontSize="14" fill="#94A3B8">
        Search by context, content, or metadata...
      </text>
      {/* Filter Button */}
      <rect x="1060" y="100" width="50" height="50" rx="8" fill="#1B1537" />
      <path d="M1075 125H1095M1080 120V130M1090 120V130" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
      {/* Document Relationship Visualization */}
      <rect x="40" y="180" width="350" height="580" rx="8" fill="white" stroke="#E2E8F0" strokeWidth="1" />
      <text x="60" y="210" fontFamily="Arial" fontSize="16" fontWeight="600" fill="#1B1537">
        Document Relationships
      </text>
      {/* Document Nodes and Connections */}
      <circle cx="120" cy="300" r="30" fill="#FECDD3" />
      <circle cx="220" cy="250" r="25" fill="#E0E7FF" />
      <circle cx="300" cy="350" r="20" fill="#D1FAE5" />
      <circle cx="180" cy="400" r="25" fill="#FEF3C7" />
      <circle cx="260" cy="480" r="20" fill="#FECDD3" />
      <circle cx="120" cy="500" r="25" fill="#E0E7FF" />
      <circle cx="240" cy="600" r="30" fill="#D1FAE5" />
      {/* Connection Lines */}
      <line x1="120" y1="300" x2="220" y2="250" stroke="#94A3B8" strokeWidth="1.5" />
      <line x1="220" y1="250" x2="300" y2="350" stroke="#94A3B8" strokeWidth="1.5" />
      <line x1="120" y1="300" x2="180" y2="400" stroke="#94A3B8" strokeWidth="1.5" />
      <line x1="180" y1="400" x2="260" y2="480" stroke="#94A3B8" strokeWidth="1.5" />
      <line x1="180" y1="400" x2="120" y2="500" stroke="#94A3B8" strokeWidth="1.5" />
      <line x1="120" y1="500" x2="240" y2="600" stroke="#94A3B8" strokeWidth="1.5" />
      <line x1="260" y1="480" x2="240" y2="600" stroke="#94A3B8" strokeWidth="1.5" />
      {/* Document List */}
      <rect x="410" y="180" width="750" height="140" rx="8" fill="white" stroke="#E2E8F0" strokeWidth="1" />
      <rect x="410" y="180" width="6" height="140" rx="3" fill="#EA3A70" />
      <circle cx="445" cy="230" r="20" fill="#FECDD3" />
      <path d="M445 220V240M435 230H455" stroke="#EA3A70" strokeWidth="2" strokeLinecap="round" />
      <text x="480" y="210" fontFamily="Arial" fontSize="16" fontWeight="600" fill="#1B1537">
        Formation Documents
      </text>
      <rect x="680" y="190" width="80" height="24" rx="12" fill="#EEF2FF" />
      <text x="720" y="206" fontFamily="Arial" fontSize="12" fontWeight="500" fill="#4F46E5" textAnchor="middle">
        Corporate
      </text>
      <text x="480" y="240" fontFamily="Arial" fontSize="14" fill="#64748B">
        Articles, registration forms, and shareholder agreements.
      </text>
      <text x="480" y="270" fontFamily="Arial" fontSize="12" fill="#94A3B8">
        Last updated: 12 Mar 2023
      </text>
      <text x="1140" y="270" fontFamily="Arial" fontSize="12" fill="#EA3A70" textAnchor="end">
        +2 more
      </text>
      {/* Document 2 */}
      <rect x="410" y="340" width="750" height="140" rx="8" fill="white" stroke="#E2E8F0" strokeWidth="1" />
      <rect x="410" y="340" width="6" height="140" rx="3" fill="#10B981" />
      <circle cx="445" cy="390" r="20" fill="#D1FAE5" />
      <path d="M445 380V400M435 390H455" stroke="#10B981" strokeWidth="2" strokeLinecap="round" />
      <text x="480" y="370" fontFamily="Arial" fontSize="16" fontWeight="600" fill="#1B1537">
        VAT Returns 2023
      </text>
      <rect x="680" y="350" width="80" height="24" rx="12" fill="#ECFDF5" />
      <text x="720" y="366" fontFamily="Arial" fontSize="12" fontWeight="500" fill="#059669" textAnchor="middle">
        Tax
      </text>
      <text x="480" y="400" fontFamily="Arial" fontSize="14" fill="#64748B">
        Quarterly returns with supporting documentation.
      </text>
      <text x="480" y="430" fontFamily="Arial" fontSize="12" fill="#94A3B8">
        Last updated: 05 Apr 2023
      </text>
      <text x="1140" y="430" fontFamily="Arial" fontSize="12" fill="#EA3A70" textAnchor="end">
        +4 more
      </text>
      {/* Document 3 */}
      <rect x="410" y="500" width="750" height="140" rx="8" fill="white" stroke="#E2E8F0" strokeWidth="1" />
      <rect x="410" y="500" width="6" height="140" rx="3" fill="#6366F1" />
      <circle cx="445" cy="550" r="20" fill="#E0E7FF" />
      <path d="M435 550C435 545 440 540 445 540C450 540 455 545 455 550C455 555 450 560 445 560C440 560 435 555 435 550Z" stroke="#6366F1" strokeWidth="2" strokeLinecap="round" />
      <text x="480" y="530" fontFamily="Arial" fontSize="16" fontWeight="600" fill="#1B1537">
        Director Changes
      </text>
      <rect x="680" y="510" width="80" height="24" rx="12" fill="#EEF2FF" />
      <text x="720" y="526" fontFamily="Arial" fontSize="12" fontWeight="500" fill="#4F46E5" textAnchor="middle">
        Compliance
      </text>
      <text x="480" y="560" fontFamily="Arial" fontSize="14" fill="#64748B">
        Appointment documentation and regulatory filings.
      </text>
      <text x="480" y="590" fontFamily="Arial" fontSize="12" fill="#94A3B8">
        Last updated: 28 Feb 2023
      </text>
      <text x="1140" y="590" fontFamily="Arial" fontSize="12" fill="#EA3A70" textAnchor="end">
        +3 more
      </text>
      {/* Pagination indicators */}
      <circle cx="580" cy="670" r="6" fill="#EA3A70" />
      <circle cx="600" cy="670" r="5" fill="#E2E8F0" />
      <circle cx="620" cy="670" r="5" fill="#E2E8F0" />
    </svg>;
}