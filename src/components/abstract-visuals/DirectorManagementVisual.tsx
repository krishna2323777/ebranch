import React from 'react';
export function DirectorManagementVisual() {
  return <svg width="1200" height="800" viewBox="0 0 1200 800" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Background */}
      <rect width="1200" height="800" rx="12" fill="#F8F9FC" />
      {/* Header */}
      <rect width="1200" height="70" rx="12" fill="#1B1537" />
      <text x="40" y="42" fontFamily="Arial" fontSize="20" fontWeight="600" fill="white">
        Director Management System
      </text>
      {/* Main Content */}
      <rect x="40" y="100" width="1120" height="660" rx="8" fill="white" stroke="#E2E8F0" strokeWidth="1" />
      {/* Left Panel - Director List */}
      <rect x="80" y="140" width="300" height="580" rx="8" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="1" />
      <text x="100" y="180" fontFamily="Arial" fontSize="18" fontWeight="600" fill="#1B1537">
        Directors
      </text>
      {/* Search Bar */}
      <rect x="100" y="200" width="260" height="40" rx="6" fill="white" stroke="#E2E8F0" strokeWidth="1" />
      <text x="130" y="225" fontFamily="Arial" fontSize="14" fill="#94A3B8">
        Search directors...
      </text>
      <circle cx="115" cy="220" r="6" fill="none" stroke="#94A3B8" strokeWidth="1.5" />
      <line x1="119" y1="224" x2="125" y2="230" stroke="#94A3B8" strokeWidth="1.5" />
      {/* Director Cards */}
      <rect x="100" y="260" width="260" height="70" rx="6" fill="white" stroke="#E2E8F0" strokeWidth="1" />
      <circle cx="130" cy="295" r="20" fill="#FECDD3" />
      <text x="170" y="290" fontFamily="Arial" fontSize="14" fontWeight="600" fill="#1B1537">
        John Smith
      </text>
      <text x="170" y="310" fontFamily="Arial" fontSize="12" fill="#64748B">
        Managing Director
      </text>
      <circle cx="330" cy="295" r="6" fill="#10B981" />
      <rect x="100" y="340" width="260" height="70" rx="6" fill="#4A2D80" stroke="#E2E8F0" strokeWidth="1" />
      <circle cx="130" cy="375" r="20" fill="#FECDD3" />
      <text x="170" y="370" fontFamily="Arial" fontSize="14" fontWeight="600" fill="white">
        Sarah Johnson
      </text>
      <text x="170" y="390" fontFamily="Arial" fontSize="12" fill="white" opacity="0.8">
        Finance Director
      </text>
      <circle cx="330" cy="375" r="6" fill="#10B981" />
      <rect x="100" y="420" width="260" height="70" rx="6" fill="white" stroke="#E2E8F0" strokeWidth="1" />
      <circle cx="130" cy="455" r="20" fill="#FECDD3" />
      <text x="170" y="450" fontFamily="Arial" fontSize="14" fontWeight="600" fill="#1B1537">
        Michael Chen
      </text>
      <text x="170" y="470" fontFamily="Arial" fontSize="12" fill="#64748B">
        Operations Director
      </text>
      <circle cx="330" cy="455" r="6" fill="#F59E0B" />
      <rect x="100" y="500" width="260" height="70" rx="6" fill="white" stroke="#E2E8F0" strokeWidth="1" />
      <circle cx="130" cy="535" r="20" fill="#FECDD3" />
      <text x="170" y="530" fontFamily="Arial" fontSize="14" fontWeight="600" fill="#1B1537">
        Emma Rodriguez
      </text>
      <text x="170" y="550" fontFamily="Arial" fontSize="12" fill="#64748B">
        Technology Director
      </text>
      <circle cx="330" cy="535" r="6" fill="#EF4444" />
      <rect x="100" y="580" width="260" height="70" rx="6" fill="white" stroke="#E2E8F0" strokeWidth="1" />
      <circle cx="130" cy="615" r="20" fill="#FECDD3" />
      <text x="170" y="610" fontFamily="Arial" fontSize="14" fontWeight="600" fill="#1B1537">
        David Kim
      </text>
      <text x="170" y="630" fontFamily="Arial" fontSize="12" fill="#64748B">
        Marketing Director
      </text>
      <circle cx="330" cy="615" r="6" fill="#10B981" />
      {/* Right Panel - Director Details */}
      <rect x="420" y="140" width="700" height="580" rx="8" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="1" />
      {/* Director Profile Header */}
      <text x="460" y="180" fontFamily="Arial" fontSize="18" fontWeight="600" fill="#1B1537">
        Director Profile
      </text>
      <rect x="460" y="200" width="620" height="120" rx="8" fill="white" stroke="#E2E8F0" strokeWidth="1" />
      <circle cx="520" cy="260" r="40" fill="#FECDD3" />
      <text x="580" y="245" fontFamily="Arial" fontSize="20" fontWeight="600" fill="#1B1537">
        Sarah Johnson
      </text>
      <text x="580" y="275" fontFamily="Arial" fontSize="16" fill="#64748B">
        Finance Director | Holding Company B.V.
      </text>
      <rect x="940" y="230" width="120" height="40" rx="20" fill="#DCFCE7" />
      <text x="1000" y="255" fontFamily="Arial" fontSize="14" fontWeight="500" fill="#10B981" textAnchor="middle">
        Verified
      </text>
      {/* Director Details */}
      <rect x="460" y="340" width="300" height="340" rx="8" fill="white" stroke="#E2E8F0" strokeWidth="1" />
      <text x="480" y="370" fontFamily="Arial" fontSize="16" fontWeight="600" fill="#1B1537">
        Personal Information
      </text>
      <text x="480" y="410" fontFamily="Arial" fontSize="14" fontWeight="500" fill="#64748B">
        Date of Birth
      </text>
      <text x="480" y="435" fontFamily="Arial" fontSize="14" fill="#1B1537">
        15 April 1980
      </text>
      <text x="480" y="475" fontFamily="Arial" fontSize="14" fontWeight="500" fill="#64748B">
        Nationality
      </text>
      <text x="480" y="500" fontFamily="Arial" fontSize="14" fill="#1B1537">
        British
      </text>
      <text x="480" y="540" fontFamily="Arial" fontSize="14" fontWeight="500" fill="#64748B">
        Tax Residency
      </text>
      <text x="480" y="565" fontFamily="Arial" fontSize="14" fill="#1B1537">
        Netherlands
      </text>
      <text x="480" y="605" fontFamily="Arial" fontSize="14" fontWeight="500" fill="#64748B">
        UBO Status
      </text>
      <text x="480" y="630" fontFamily="Arial" fontSize="14" fill="#1B1537">
        25% Shareholder
      </text>
      {/* Appointments */}
      <rect x="780" y="340" width="300" height="340" rx="8" fill="white" stroke="#E2E8F0" strokeWidth="1" />
      <text x="800" y="370" fontFamily="Arial" fontSize="16" fontWeight="600" fill="#1B1537">
        Appointments
      </text>
      <rect x="800" y="390" width="260" height="60" rx="6" fill="#F8FAFC" />
      <text x="820" y="415" fontFamily="Arial" fontSize="14" fontWeight="500" fill="#1B1537">
        Holding Company B.V.
      </text>
      <text x="820" y="435" fontFamily="Arial" fontSize="12" fill="#64748B">
        Appointed: 10 Jan 2020
      </text>
      <circle cx="1040" cy="415" r="6" fill="#10B981" />
      <rect x="800" y="460" width="260" height="60" rx="6" fill="#F8FAFC" />
      <text x="820" y="485" fontFamily="Arial" fontSize="14" fontWeight="500" fill="#1B1537">
        UK Ltd
      </text>
      <text x="820" y="505" fontFamily="Arial" fontSize="12" fill="#64748B">
        Appointed: 15 Mar 2020
      </text>
      <circle cx="1040" cy="485" r="6" fill="#10B981" />
      <rect x="800" y="530" width="260" height="60" rx="6" fill="#F8FAFC" />
      <text x="820" y="555" fontFamily="Arial" fontSize="14" fontWeight="500" fill="#1B1537">
        DE GmbH
      </text>
      <text x="820" y="575" fontFamily="Arial" fontSize="12" fill="#64748B">
        Appointed: 05 May 2020
      </text>
      <circle cx="1040" cy="555" r="6" fill="#10B981" />
      <rect x="800" y="600" width="260" height="60" rx="6" fill="#F8FAFC" />
      <text x="820" y="625" fontFamily="Arial" fontSize="14" fontWeight="500" fill="#1B1537">
        FR SAS
      </text>
      <text x="820" y="645" fontFamily="Arial" fontSize="12" fill="#64748B">
        Appointed: Pending
      </text>
      <circle cx="1040" cy="625" r="6" fill="#F59E0B" />
    </svg>;
}