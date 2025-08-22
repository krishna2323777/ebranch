import React from 'react';
export function IntelligentInboxOverview() {
  return <svg width="1200" height="800" viewBox="0 0 1200 800" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Background */}
      <rect width="1200" height="800" rx="12" fill="#F8F9FC" />
      {/* Header */}
      <rect width="1200" height="70" rx="12" fill="#1B1537" />
      <circle cx="45" cy="35" r="20" fill="#EA3A70" />
      <path d="M38 35H52M45 28V42" stroke="white" strokeWidth="2" strokeLinecap="round" />
      <text x="75" y="42" fontFamily="Arial" fontSize="18" fontWeight="600" fill="white">
        Intelligent Inbox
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
      {/* Document Card 1 - Corporate */}
      <rect x="40" y="180" width="1070" height="120" rx="8" fill="white" stroke="#E2E8F0" strokeWidth="1" />
      <rect x="40" y="180" width="6" height="120" rx="3" fill="#EA3A70" />
      <circle cx="75" cy="220" r="20" fill="#FECDD3" />
      <path d="M75 210V230M65 220H85" stroke="#EA3A70" strokeWidth="2" strokeLinecap="round" />
      <text x="110" y="205" fontFamily="Arial" fontSize="16" fontWeight="600" fill="#1B1537">
        TechVision B.V. - Formation Documents
      </text>
      <rect x="380" y="190" width="80" height="24" rx="12" fill="#EEF2FF" />
      <text x="420" y="206" fontFamily="Arial" fontSize="12" fontWeight="500" fill="#4F46E5" textAnchor="middle">
        Corporate
      </text>
      <text x="110" y="235" fontFamily="Arial" fontSize="14" fill="#64748B">
        Complete formation package including articles, registration forms, and
        shareholder agreements.
      </text>
      <text x="110" y="270" fontFamily="Arial" fontSize="12" fill="#94A3B8">
        Last updated: 12 Mar 2023
      </text>
      <text x="1080" y="270" fontFamily="Arial" fontSize="12" fill="#EA3A70" textAnchor="end">
        +2 more
      </text>
      {/* Document Card 2 - Tax */}
      <rect x="40" y="320" width="1070" height="120" rx="8" fill="white" stroke="#E2E8F0" strokeWidth="1" />
      <rect x="40" y="320" width="6" height="120" rx="3" fill="#10B981" />
      <circle cx="75" cy="360" r="20" fill="#D1FAE5" />
      <path d="M75 350V370M65 360H85" stroke="#10B981" strokeWidth="2" strokeLinecap="round" />
      <text x="110" y="345" fontFamily="Arial" fontSize="16" fontWeight="600" fill="#1B1537">
        Global Ventures Ltd. - VAT Returns 2023
      </text>
      <rect x="380" y="330" width="80" height="24" rx="12" fill="#ECFDF5" />
      <text x="420" y="346" fontFamily="Arial" fontSize="12" fontWeight="500" fill="#059669" textAnchor="middle">
        Tax
      </text>
      <text x="110" y="375" fontFamily="Arial" fontSize="14" fill="#64748B">
        Quarterly VAT returns with supporting documentation and payment
        confirmations.
      </text>
      <text x="110" y="410" fontFamily="Arial" fontSize="12" fill="#94A3B8">
        Last updated: 05 Apr 2023
      </text>
      <text x="1080" y="410" fontFamily="Arial" fontSize="12" fill="#EA3A70" textAnchor="end">
        +4 more
      </text>
      {/* Document Card 3 - Compliance */}
      <rect x="40" y="460" width="1070" height="120" rx="8" fill="white" stroke="#E2E8F0" strokeWidth="1" />
      <rect x="40" y="460" width="6" height="120" rx="3" fill="#6366F1" />
      <circle cx="75" cy="500" r="20" fill="#E0E7FF" />
      <path d="M65 500C65 495 70 490 75 490C80 490 85 495 85 500C85 505 80 510 75 510C70 510 65 505 65 500Z" stroke="#6366F1" strokeWidth="2" strokeLinecap="round" />
      <text x="110" y="485" fontFamily="Arial" fontSize="16" fontWeight="600" fill="#1B1537">
        InnoTech GmbH - Director Changes
      </text>
      <rect x="380" y="470" width="80" height="24" rx="12" fill="#EEF2FF" />
      <text x="420" y="486" fontFamily="Arial" fontSize="12" fontWeight="500" fill="#4F46E5" textAnchor="middle">
        Compliance
      </text>
      <text x="110" y="515" fontFamily="Arial" fontSize="14" fill="#64748B">
        Director appointment documentation, regulatory filings, and KYC
        verification.
      </text>
      <text x="110" y="550" fontFamily="Arial" fontSize="12" fill="#94A3B8">
        Last updated: 28 Feb 2023
      </text>
      <text x="1080" y="550" fontFamily="Arial" fontSize="12" fill="#EA3A70" textAnchor="end">
        +3 more
      </text>
      {/* Document Card 4 - Faded for visual effect */}
      <rect x="40" y="600" width="1070" height="120" rx="8" fill="white" stroke="#E2E8F0" strokeWidth="1" opacity="0.5" />
      <rect x="40" y="600" width="6" height="120" rx="3" fill="#F59E0B" opacity="0.5" />
      <circle cx="75" cy="640" r="20" fill="#FEF3C7" opacity="0.5" />
      <path d="M75 630V650M65 640H85" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round" opacity="0.5" />
      {/* Pagination indicators */}
      <circle cx="580" cy="750" r="6" fill="#EA3A70" />
      <circle cx="600" cy="750" r="5" fill="#E2E8F0" />
      <circle cx="620" cy="750" r="5" fill="#E2E8F0" />
    </svg>;
}