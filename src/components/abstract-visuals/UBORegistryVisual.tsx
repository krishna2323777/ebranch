import React from 'react';
export function UBORegistryVisual() {
  return <svg width="1200" height="800" viewBox="0 0 1200 800" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Background */}
      <rect width="1200" height="800" rx="12" fill="#F8F9FC" />
      {/* Header */}
      <rect width="1200" height="70" rx="12" fill="#1B1537" />
      <text x="40" y="42" fontFamily="Arial" fontSize="20" fontWeight="600" fill="white">
        Ultimate Beneficial Owner Registry
      </text>
      {/* Main Content */}
      <rect x="40" y="100" width="1120" height="660" rx="8" fill="white" stroke="#E2E8F0" strokeWidth="1" />
      {/* Left Panel - UBO List */}
      <rect x="80" y="140" width="400" height="580" rx="8" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="1" />
      <text x="100" y="180" fontFamily="Arial" fontSize="18" fontWeight="600" fill="#1B1537">
        Ultimate Beneficial Owners
      </text>
      {/* Search Bar */}
      <rect x="100" y="200" width="360" height="40" rx="6" fill="white" stroke="#E2E8F0" strokeWidth="1" />
      <text x="130" y="225" fontFamily="Arial" fontSize="14" fill="#94A3B8">
        Search UBOs...
      </text>
      <circle cx="115" cy="220" r="6" fill="none" stroke="#94A3B8" strokeWidth="1.5" />
      <line x1="119" y1="224" x2="125" y2="230" stroke="#94A3B8" strokeWidth="1.5" />
      {/* UBO Cards */}
      <rect x="100" y="260" width="360" height="100" rx="6" fill="white" stroke="#E2E8F0" strokeWidth="1" />
      <circle cx="140" cy="310" r="30" fill="#FECDD3" />
      <text x="180" y="290" fontFamily="Arial" fontSize="16" fontWeight="600" fill="#1B1537">
        John Smith
      </text>
      <text x="180" y="315" fontFamily="Arial" fontSize="14" fill="#64748B">
        55% Ownership
      </text>
      <text x="180" y="340" fontFamily="Arial" fontSize="14" fill="#64748B">
        Holding Company B.V.
      </text>
      <rect x="340" y="290" width="100" height="30" rx="15" fill="#DCFCE7" />
      <text x="390" y="310" fontFamily="Arial" fontSize="12" fontWeight="500" fill="#10B981" textAnchor="middle">
        Verified
      </text>
      <rect x="100" y="380" width="360" height="100" rx="6" fill="white" stroke="#E2E8F0" strokeWidth="1" />
      <circle cx="140" cy="430" r="30" fill="#FECDD3" />
      <text x="180" y="410" fontFamily="Arial" fontSize="16" fontWeight="600" fill="#1B1537">
        Sarah Johnson
      </text>
      <text x="180" y="435" fontFamily="Arial" fontSize="14" fill="#64748B">
        25% Ownership
      </text>
      <text x="180" y="460" fontFamily="Arial" fontSize="14" fill="#64748B">
        Holding Company B.V.
      </text>
      <rect x="340" y="410" width="100" height="30" rx="15" fill="#DCFCE7" />
      <text x="390" y="430" fontFamily="Arial" fontSize="12" fontWeight="500" fill="#10B981" textAnchor="middle">
        Verified
      </text>
      <rect x="100" y="500" width="360" height="100" rx="6" fill="white" stroke="#E2E8F0" strokeWidth="1" />
      <circle cx="140" cy="550" r="30" fill="#FECDD3" />
      <text x="180" y="530" fontFamily="Arial" fontSize="16" fontWeight="600" fill="#1B1537">
        Michael Chen
      </text>
      <text x="180" y="555" fontFamily="Arial" fontSize="14" fill="#64748B">
        20% Ownership
      </text>
      <text x="180" y="580" fontFamily="Arial" fontSize="14" fill="#64748B">
        Holding Company B.V.
      </text>
      <rect x="340" y="530" width="100" height="30" rx="15" fill="#FEF3C7" />
      <text x="390" y="550" fontFamily="Arial" fontSize="12" fontWeight="500" fill="#F59E0B" textAnchor="middle">
        Pending
      </text>
      {/* Right Panel - UBO Details */}
      <rect x="520" y="140" width="600" height="580" rx="8" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="1" />
      {/* UBO Profile Header */}
      <text x="560" y="180" fontFamily="Arial" fontSize="18" fontWeight="600" fill="#1B1537">
        UBO Profile
      </text>
      <rect x="560" y="200" width="520" height="120" rx="8" fill="white" stroke="#E2E8F0" strokeWidth="1" />
      <circle cx="620" cy="260" r="40" fill="#FECDD3" />
      <text x="680" y="245" fontFamily="Arial" fontSize="20" fontWeight="600" fill="#1B1537">
        John Smith
      </text>
      <text x="680" y="275" fontFamily="Arial" fontSize="16" fill="#64748B">
        Ultimate Beneficial Owner | 55% Ownership
      </text>
      <rect x="940" y="230" width="120" height="40" rx="20" fill="#DCFCE7" />
      <text x="1000" y="255" fontFamily="Arial" fontSize="14" fontWeight="500" fill="#10B981" textAnchor="middle">
        Verified
      </text>
      {/* UBO Details */}
      <rect x="560" y="340" width="250" height="340" rx="8" fill="white" stroke="#E2E8F0" strokeWidth="1" />
      <text x="580" y="370" fontFamily="Arial" fontSize="16" fontWeight="600" fill="#1B1537">
        Personal Information
      </text>
      <text x="580" y="410" fontFamily="Arial" fontSize="14" fontWeight="500" fill="#64748B">
        Date of Birth
      </text>
      <text x="580" y="435" fontFamily="Arial" fontSize="14" fill="#1B1537">
        12 June 1975
      </text>
      <text x="580" y="475" fontFamily="Arial" fontSize="14" fontWeight="500" fill="#64748B">
        Nationality
      </text>
      <text x="580" y="500" fontFamily="Arial" fontSize="14" fill="#1B1537">
        British
      </text>
      <text x="580" y="540" fontFamily="Arial" fontSize="14" fontWeight="500" fill="#64748B">
        Tax Residency
      </text>
      <text x="580" y="565" fontFamily="Arial" fontSize="14" fill="#1B1537">
        United Kingdom
      </text>
      <text x="580" y="605" fontFamily="Arial" fontSize="14" fontWeight="500" fill="#64748B">
        Verification Status
      </text>
      <text x="580" y="630" fontFamily="Arial" fontSize="14" fill="#10B981" fontWeight="500">
        Fully Verified (KYC Completed)
      </text>
      {/* Ownership Structure */}
      <rect x="830" y="340" width="250" height="340" rx="8" fill="white" stroke="#E2E8F0" strokeWidth="1" />
      <text x="850" y="370" fontFamily="Arial" fontSize="16" fontWeight="600" fill="#1B1537">
        Ownership Structure
      </text>
      {/* Ownership Diagram */}
      <circle cx="955" cy="430" r="30" fill="#FECDD3" />
      <text x="955" y="435" fontFamily="Arial" fontSize="12" fontWeight="600" fill="#EA3A70" textAnchor="middle">
        JS
      </text>
      <path d="M955 460L955 490" stroke="#94A3B8" strokeWidth="1.5" />
      <rect x="905" y="490" width="100" height="40" rx="4" fill="#F1F5F9" />
      <text x="955" y="515" fontFamily="Arial" fontSize="12" fontWeight="500" fill="#1B1537" textAnchor="middle">
        55% Direct
      </text>
      <path d="M955 530L955 560" stroke="#94A3B8" strokeWidth="1.5" />
      <rect x="880" y="560" width="150" height="50" rx="4" fill="#DBEAFE" />
      <text x="955" y="585" fontFamily="Arial" fontSize="12" fontWeight="500" fill="#1B1537" textAnchor="middle">
        Holding Company B.V.
      </text>
      <path d="M955 610L955 640" stroke="#94A3B8" strokeWidth="1.5" />
      <path d="M905 640L1005 640" stroke="#94A3B8" strokeWidth="1.5" />
      <path d="M905 640L905 660" stroke="#94A3B8" strokeWidth="1.5" />
      <path d="M955 640L955 660" stroke="#94A3B8" strokeWidth="1.5" />
      <path d="M1005 640L1005 660" stroke="#94A3B8" strokeWidth="1.5" />
      <rect x="880" y="660" width="50" height="20" rx="4" fill="#E0E7FF" />
      <text x="905" y="675" fontFamily="Arial" fontSize="10" fill="#4F46E5" textAnchor="middle">
        UK Ltd
      </text>
      <rect x="930" y="660" width="50" height="20" rx="4" fill="#E0E7FF" />
      <text x="955" y="675" fontFamily="Arial" fontSize="10" fill="#4F46E5" textAnchor="middle">
        DE GmbH
      </text>
      <rect x="980" y="660" width="50" height="20" rx="4" fill="#E0E7FF" />
      <text x="1005" y="675" fontFamily="Arial" fontSize="10" fill="#4F46E5" textAnchor="middle">
        FR SAS
      </text>
    </svg>;
}