import React from 'react';
export function CorporateManagementOverview() {
  return <svg width="1200" height="800" viewBox="0 0 1200 800" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Background */}
      <rect width="1200" height="800" rx="12" fill="#F8F9FC" />
      {/* Header */}
      <rect width="1200" height="70" rx="12" fill="#1B1537" />
      <circle cx="45" cy="35" r="20" fill="#EA3A70" />
      <path d="M35 35H55M45 25V45" stroke="white" strokeWidth="2" strokeLinecap="round" />
      <text x="75" y="42" fontFamily="Arial" fontSize="18" fontWeight="600" fill="white">
        Corporate Management
      </text>
      <circle cx="1150" cy="35" r="6" fill="#4ADE80" />
      <text x="1110" y="40" fontFamily="Arial" fontSize="14" fill="white" opacity="0.8">
        Active
      </text>
      {/* Main Content */}
      <rect x="40" y="100" width="1120" height="660" rx="8" fill="white" stroke="#E2E8F0" strokeWidth="1" />
      {/* Left Column - Entity Structure */}
      <rect x="80" y="140" width="500" height="580" rx="8" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="1" />
      <text x="100" y="180" fontFamily="Arial" fontSize="18" fontWeight="600" fill="#1B1537">
        Entity Structure
      </text>
      {/* Entity Diagram */}
      <rect x="120" y="220" width="420" height="80" rx="6" fill="white" stroke="#E2E8F0" strokeWidth="1" />
      <text x="150" y="265" fontFamily="Arial" fontSize="16" fontWeight="600" fill="#1B1537">
        Holding Company B.V.
      </text>
      <text x="430" y="265" fontFamily="Arial" fontSize="14" fill="#64748B" textAnchor="end">
        Netherlands
      </text>
      <line x1="330" y1="300" x2="330" y2="330" stroke="#94A3B8" strokeWidth="1.5" />
      <line x1="170" y1="330" x2="490" y2="330" stroke="#94A3B8" strokeWidth="1.5" />
      <line x1="170" y1="330" x2="170" y2="360" stroke="#94A3B8" strokeWidth="1.5" />
      <line x1="330" y1="330" x2="330" y2="360" stroke="#94A3B8" strokeWidth="1.5" />
      <line x1="490" y1="330" x2="490" y2="360" stroke="#94A3B8" strokeWidth="1.5" />
      <rect x="120" y="360" width="100" height="80" rx="6" fill="white" stroke="#E2E8F0" strokeWidth="1" />
      <text x="170" y="400" fontFamily="Arial" fontSize="14" fontWeight="500" fill="#1B1537" textAnchor="middle">
        UK Ltd
      </text>
      <text x="170" y="420" fontFamily="Arial" fontSize="12" fill="#64748B" textAnchor="middle">
        100%
      </text>
      <rect x="280" y="360" width="100" height="80" rx="6" fill="white" stroke="#E2E8F0" strokeWidth="1" />
      <text x="330" y="400" fontFamily="Arial" fontSize="14" fontWeight="500" fill="#1B1537" textAnchor="middle">
        DE GmbH
      </text>
      <text x="330" y="420" fontFamily="Arial" fontSize="12" fill="#64748B" textAnchor="middle">
        100%
      </text>
      <rect x="440" y="360" width="100" height="80" rx="6" fill="white" stroke="#E2E8F0" strokeWidth="1" />
      <text x="490" y="400" fontFamily="Arial" fontSize="14" fontWeight="500" fill="#1B1537" textAnchor="middle">
        FR SAS
      </text>
      <text x="490" y="420" fontFamily="Arial" fontSize="12" fill="#64748B" textAnchor="middle">
        100%
      </text>
      <line x1="330" y1="440" x2="330" y2="470" stroke="#94A3B8" strokeWidth="1.5" />
      <line x1="250" y1="470" x2="410" y2="470" stroke="#94A3B8" strokeWidth="1.5" />
      <line x1="250" y1="470" x2="250" y2="500" stroke="#94A3B8" strokeWidth="1.5" />
      <line x1="410" y1="470" x2="410" y2="500" stroke="#94A3B8" strokeWidth="1.5" />
      <rect x="200" y="500" width="100" height="80" rx="6" fill="white" stroke="#E2E8F0" strokeWidth="1" />
      <text x="250" y="540" fontFamily="Arial" fontSize="14" fontWeight="500" fill="#1B1537" textAnchor="middle">
        ES SL
      </text>
      <text x="250" y="560" fontFamily="Arial" fontSize="12" fill="#64748B" textAnchor="middle">
        75%
      </text>
      <rect x="360" y="500" width="100" height="80" rx="6" fill="white" stroke="#E2E8F0" strokeWidth="1" />
      <text x="410" y="540" fontFamily="Arial" fontSize="14" fontWeight="500" fill="#1B1537" textAnchor="middle">
        IT SRL
      </text>
      <text x="410" y="560" fontFamily="Arial" fontSize="12" fill="#64748B" textAnchor="middle">
        80%
      </text>
      {/* Right Column - Director Management */}
      <rect x="620" y="140" width="500" height="580" rx="8" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="1" />
      <text x="640" y="180" fontFamily="Arial" fontSize="18" fontWeight="600" fill="#1B1537">
        Director Management
      </text>
      {/* Director Cards */}
      <rect x="660" y="220" width="420" height="100" rx="6" fill="white" stroke="#E2E8F0" strokeWidth="1" />
      <circle cx="700" cy="270" r="30" fill="#FECDD3" />
      <path d="M690 270C690 265 695 260 700 260C705 260 710 265 710 270C710 275 705 280 700 280C695 280 690 275 690 270Z" stroke="#EA3A70" strokeWidth="2" strokeLinecap="round" />
      <text x="750" y="250" fontFamily="Arial" fontSize="16" fontWeight="600" fill="#1B1537">
        John Smith
      </text>
      <text x="750" y="275" fontFamily="Arial" fontSize="14" fill="#64748B">
        Managing Director
      </text>
      <text x="750" y="300" fontFamily="Arial" fontSize="14" fill="#64748B">
        Holding Company B.V.
      </text>
      <rect x="960" y="250" width="100" height="30" rx="15" fill="#DCFCE7" />
      <text x="1010" y="270" fontFamily="Arial" fontSize="12" fontWeight="500" fill="#10B981" textAnchor="middle">
        Verified
      </text>
      <rect x="660" y="340" width="420" height="100" rx="6" fill="white" stroke="#E2E8F0" strokeWidth="1" />
      <circle cx="700" cy="390" r="30" fill="#FECDD3" />
      <path d="M690 390C690 385 695 380 700 380C705 380 710 385 710 390C710 395 705 400 700 400C695 400 690 395 690 390Z" stroke="#EA3A70" strokeWidth="2" strokeLinecap="round" />
      <text x="750" y="370" fontFamily="Arial" fontSize="16" fontWeight="600" fill="#1B1537">
        Sarah Johnson
      </text>
      <text x="750" y="395" fontFamily="Arial" fontSize="14" fill="#64748B">
        Finance Director
      </text>
      <text x="750" y="420" fontFamily="Arial" fontSize="14" fill="#64748B">
        Holding Company B.V.
      </text>
      <rect x="960" y="370" width="100" height="30" rx="15" fill="#DCFCE7" />
      <text x="1010" y="390" fontFamily="Arial" fontSize="12" fontWeight="500" fill="#10B981" textAnchor="middle">
        Verified
      </text>
      <rect x="660" y="460" width="420" height="100" rx="6" fill="white" stroke="#E2E8F0" strokeWidth="1" />
      <circle cx="700" cy="510" r="30" fill="#FECDD3" />
      <path d="M690 510C690 505 695 500 700 500C705 500 710 505 710 510C710 515 705 520 700 520C695 520 690 515 690 510Z" stroke="#EA3A70" strokeWidth="2" strokeLinecap="round" />
      <text x="750" y="490" fontFamily="Arial" fontSize="16" fontWeight="600" fill="#1B1537">
        Michael Chen
      </text>
      <text x="750" y="515" fontFamily="Arial" fontSize="14" fill="#64748B">
        Operations Director
      </text>
      <text x="750" y="540" fontFamily="Arial" fontSize="14" fill="#64748B">
        DE GmbH
      </text>
      <rect x="960" y="490" width="100" height="30" rx="15" fill="#FEF3C7" />
      <text x="1010" y="510" fontFamily="Arial" fontSize="12" fontWeight="500" fill="#F59E0B" textAnchor="middle">
        Pending
      </text>
      {/* Add Director Button */}
      <rect x="660" y="580" width="420" height="60" rx="6" fill="white" stroke="#E2E8F0" strokeWidth="1" stroke-dasharray="4 4" />
      <circle cx="870" cy="610" r="20" fill="#F1F5F9" />
      <path d="M865 610H875M870 605V615" stroke="#64748B" strokeWidth="2" strokeLinecap="round" />
      <text x="870" y="645" fontFamily="Arial" fontSize="14" fill="#64748B" textAnchor="middle">
        Add New Director
      </text>
    </svg>;
}