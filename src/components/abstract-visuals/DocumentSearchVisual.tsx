import React from 'react';
export function DocumentSearchVisual() {
  return <svg width="1200" height="800" viewBox="0 0 1200 800" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Background */}
      <rect width="1200" height="800" rx="12" fill="#F8F9FC" />
      {/* Header */}
      <rect width="1200" height="70" rx="12" fill="#1B1537" />
      <circle cx="45" cy="35" r="20" fill="#EA3A70" />
      <path d="M38 35H52M45 28V42" stroke="white" strokeWidth="2" strokeLinecap="round" />
      <text x="75" y="42" fontFamily="Arial" fontSize="18" fontWeight="600" fill="white">
        Document Search
      </text>
      <circle cx="1150" cy="35" r="6" fill="#4ADE80" />
      <text x="1110" y="40" fontFamily="Arial" fontSize="14" fill="white" opacity="0.8">
        Active
      </text>
      {/* Search Bar with Active Query */}
      <rect x="40" y="100" width="1000" height="50" rx="8" fill="white" stroke="#E2E8F0" strokeWidth="1" />
      <circle cx="70" cy="125" r="15" fill="white" />
      <path d="M70 118C73.3137 118 76 120.686 76 124C76 127.314 73.3137 130 70 130C66.6863 130 64 127.314 64 124C64 120.686 66.6863 118 70 118ZM80 128L76 124" stroke="#94A3B8" strokeWidth="1.5" strokeLinecap="round" />
      <text x="100" y="130" fontFamily="Arial" fontSize="14" fill="#1B1537">
        "director appointment" in Corporate Documents
      </text>
      {/* Filter Button */}
      <rect x="1060" y="100" width="50" height="50" rx="8" fill="#1B1537" />
      <path d="M1075 125H1095M1080 120V130M1090 120V130" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
      {/* Search Filters */}
      <rect x="40" y="170" width="1070" height="60" rx="8" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="1" />
      <text x="60" y="205" fontFamily="Arial" fontSize="14" fontWeight="500" fill="#64748B">
        Filters:
      </text>
      {/* Filter Pills */}
      <rect x="120" y="185" width="120" height="30" rx="15" fill="#EEF2FF" />
      <text x="180" y="205" fontFamily="Arial" fontSize="12" fontWeight="500" fill="#4F46E5" textAnchor="middle">
        Corporate
      </text>
      <rect x="250" y="185" width="130" height="30" rx="15" fill="#E0E7FF" />
      <text x="315" y="205" fontFamily="Arial" fontSize="12" fontWeight="500" fill="#6366F1" textAnchor="middle">
        Last 12 months
      </text>
      <rect x="390" y="185" width="150" height="30" rx="15" fill="#FECDD3" />
      <text x="465" y="205" fontFamily="Arial" fontSize="12" fontWeight="500" fill="#EA3A70" textAnchor="middle">
        Contains signatures
      </text>
      <rect x="550" y="185" width="100" height="30" rx="15" fill="#DCFCE7" />
      <text x="600" y="205" fontFamily="Arial" fontSize="12" fontWeight="500" fill="#10B981" textAnchor="middle">
        Verified
      </text>
      <text x="1070" y="205" fontFamily="Arial" fontSize="12" fontWeight="500" fill="#EA3A70" textAnchor="end">
        Clear All
      </text>
      {/* Search Results */}
      <text x="40" y="260" fontFamily="Arial" fontSize="16" fontWeight="600" fill="#1B1537">
        Search Results (12)
      </text>
      {/* Result 1 */}
      <rect x="40" y="280" width="1070" height="100" rx="8" fill="white" stroke="#E2E8F0" strokeWidth="1" />
      <rect x="40" y="280" width="6" height="100" rx="3" fill="#EA3A70" />
      <circle cx="75" cy="330" r="20" fill="#FECDD3" />
      <path d="M65 330C65 325 70 320 75 320C80 320 85 325 85 330C85 335 80 340 75 340C70 340 65 335 65 330Z" stroke="#EA3A70" strokeWidth="2" strokeLinecap="round" />
      <text x="110" y="310" fontFamily="Arial" fontSize="16" fontWeight="600" fill="#1B1537">
        Director Appointment - Michael Chen
      </text>
      <rect x="380" y="290" width="80" height="24" rx="12" fill="#EEF2FF" />
      <text x="420" y="306" fontFamily="Arial" fontSize="12" fontWeight="500" fill="#4F46E5" textAnchor="middle">
        Corporate
      </text>
      <text x="110" y="335" fontFamily="Arial" fontSize="14" fill="#64748B">
        <tspan fill="#EA3A70" fontWeight="500">
          Director appointment
        </tspan>{' '}
        documentation for Michael Chen to DE GmbH board.
      </text>
      <text x="110" y="360" fontFamily="Arial" fontSize="12" fill="#94A3B8">
        Last updated: 28 Feb 2023
      </text>
      <text x="1080" y="360" fontFamily="Arial" fontSize="12" fill="#10B981" textAnchor="end">
        100% match
      </text>
      {/* Result 2 */}
      <rect x="40" y="400" width="1070" height="100" rx="8" fill="white" stroke="#E2E8F0" strokeWidth="1" />
      <rect x="40" y="400" width="6" height="100" rx="3" fill="#EA3A70" />
      <circle cx="75" cy="450" r="20" fill="#FECDD3" />
      <path d="M65 450C65 445 70 440 75 440C80 440 85 445 85 450C85 455 80 460 75 460C70 460 65 455 65 450Z" stroke="#EA3A70" strokeWidth="2" strokeLinecap="round" />
      <text x="110" y="430" fontFamily="Arial" fontSize="16" fontWeight="600" fill="#1B1537">
        Director Appointment - Sarah Johnson
      </text>
      <rect x="380" y="410" width="80" height="24" rx="12" fill="#EEF2FF" />
      <text x="420" y="426" fontFamily="Arial" fontSize="12" fontWeight="500" fill="#4F46E5" textAnchor="middle">
        Corporate
      </text>
      <text x="110" y="455" fontFamily="Arial" fontSize="14" fill="#64748B">
        <tspan fill="#EA3A70" fontWeight="500">
          Director appointment
        </tspan>{' '}
        documentation for Sarah Johnson as Finance Director.
      </text>
      <text x="110" y="480" fontFamily="Arial" fontSize="12" fill="#94A3B8">
        Last updated: 15 Jan 2023
      </text>
      <text x="1080" y="480" fontFamily="Arial" fontSize="12" fill="#10B981" textAnchor="end">
        98% match
      </text>
      {/* Result 3 */}
      <rect x="40" y="520" width="1070" height="100" rx="8" fill="white" stroke="#E2E8F0" strokeWidth="1" />
      <rect x="40" y="520" width="6" height="100" rx="3" fill="#6366F1" />
      <circle cx="75" cy="570" r="20" fill="#E0E7FF" />
      <path d="M65 570C65 565 70 560 75 560C80 560 85 565 85 570C85 575 80 580 75 580C70 580 65 575 65 570Z" stroke="#6366F1" strokeWidth="2" strokeLinecap="round" />
      <text x="110" y="550" fontFamily="Arial" fontSize="16" fontWeight="600" fill="#1B1537">
        Board Meeting Minutes - Director Appointments
      </text>
      <rect x="430" y="530" width="80" height="24" rx="12" fill="#EEF2FF" />
      <text x="470" y="546" fontFamily="Arial" fontSize="12" fontWeight="500" fill="#4F46E5" textAnchor="middle">
        Corporate
      </text>
      <text x="110" y="575" fontFamily="Arial" fontSize="14" fill="#64748B">
        Minutes from board meeting discussing multiple{' '}
        <tspan fill="#EA3A70" fontWeight="500">
          director appointment
        </tspan>{' '}
        procedures.
      </text>
      <text x="110" y="600" fontFamily="Arial" fontSize="12" fill="#94A3B8">
        Last updated: 10 Dec 2022
      </text>
      <text x="1080" y="600" fontFamily="Arial" fontSize="12" fill="#10B981" textAnchor="end">
        92% match
      </text>
      {/* Result 4 - Faded for visual effect */}
      <rect x="40" y="640" width="1070" height="100" rx="8" fill="white" stroke="#E2E8F0" strokeWidth="1" opacity="0.5" />
      <rect x="40" y="640" width="6" height="100" rx="3" fill="#10B981" opacity="0.5" />
      <circle cx="75" cy="690" r="20" fill="#D1FAE5" opacity="0.5" />
      <path d="M75 680V700M65 690H85" stroke="#10B981" strokeWidth="2" strokeLinecap="round" opacity="0.5" />
      {/* Pagination indicators */}
      <circle cx="580" cy="760" r="6" fill="#EA3A70" />
      <circle cx="600" cy="760" r="5" fill="#E2E8F0" />
      <circle cx="620" cy="760" r="5" fill="#E2E8F0" />
      <circle cx="640" cy="760" r="5" fill="#E2E8F0" />
    </svg>;
}