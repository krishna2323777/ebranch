import React from 'react';
export function EntityComparisonVisual() {
  return <svg width="1200" height="800" viewBox="0 0 1200 800" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Background */}
      <rect width="1200" height="800" rx="12" fill="#F8F9FC" />
      {/* Header */}
      <rect width="1200" height="70" rx="12" fill="#1B1537" />
      <text x="40" y="42" fontFamily="Arial" fontSize="20" fontWeight="600" fill="white">
        Entity Structure Comparison
      </text>
      {/* Main Content */}
      <rect x="40" y="100" width="1120" height="660" rx="8" fill="white" stroke="#E2E8F0" strokeWidth="1" />
      {/* Title */}
      <text x="600" y="150" fontFamily="Arial" fontSize="24" fontWeight="600" fill="#1B1537" textAnchor="middle">
        Entity Structure Comparison
      </text>
      {/* Comparison Columns */}
      {/* BV Column */}
      <rect x="100" y="180" width="300" height="500" rx="8" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="1" />
      <circle cx="250" cy="230" r="30" fill="#FECDD3" />
      <text x="250" y="235" fontFamily="Arial" fontSize="18" fontWeight="600" fill="#EA3A70" textAnchor="middle">
        BV
      </text>
      <text x="250" y="280" fontFamily="Arial" fontSize="16" fontWeight="600" fill="#1B1537" textAnchor="middle">
        Dutch Private Limited
      </text>
      <rect x="130" y="310" width="240" height="40" rx="4" fill="#F1F5F9" />
      <text x="150" y="335" fontFamily="Arial" fontSize="14" fill="#334155">
        Minimum Capital: €0.01
      </text>
      <rect x="130" y="360" width="240" height="40" rx="4" fill="#F1F5F9" />
      <text x="150" y="385" fontFamily="Arial" fontSize="14" fill="#334155">
        Directors: Minimum 1
      </text>
      <rect x="130" y="410" width="240" height="40" rx="4" fill="#F1F5F9" />
      <text x="150" y="435" fontFamily="Arial" fontSize="14" fill="#334155">
        Shareholders: Minimum 1
      </text>
      <rect x="130" y="460" width="240" height="40" rx="4" fill="#F1F5F9" />
      <text x="150" y="485" fontFamily="Arial" fontSize="14" fill="#334155">
        Tax Rate: 15-25.8%
      </text>
      <rect x="130" y="510" width="240" height="40" rx="4" fill="#F1F5F9" />
      <text x="150" y="535" fontFamily="Arial" fontSize="14" fill="#334155">
        Liability: Limited
      </text>
      <rect x="130" y="560" width="240" height="40" rx="4" fill="#DCFCE7" />
      <text x="150" y="585" fontFamily="Arial" fontSize="14" fontWeight="500" fill="#10B981">
        Holding Structure: Optimal
      </text>
      {/* GmbH Column */}
      <rect x="450" y="180" width="300" height="500" rx="8" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="1" />
      <circle cx="600" cy="230" r="30" fill="#DBEAFE" />
      <text x="600" y="235" fontFamily="Arial" fontSize="18" fontWeight="600" fill="#2563EB" textAnchor="middle">
        GmbH
      </text>
      <text x="600" y="280" fontFamily="Arial" fontSize="16" fontWeight="600" fill="#1B1537" textAnchor="middle">
        German Private Limited
      </text>
      <rect x="480" y="310" width="240" height="40" rx="4" fill="#F1F5F9" />
      <text x="500" y="335" fontFamily="Arial" fontSize="14" fill="#334155">
        Minimum Capital: €25,000
      </text>
      <rect x="480" y="360" width="240" height="40" rx="4" fill="#F1F5F9" />
      <text x="500" y="385" fontFamily="Arial" fontSize="14" fill="#334155">
        Directors: Minimum 1
      </text>
      <rect x="480" y="410" width="240" height="40" rx="4" fill="#F1F5F9" />
      <text x="500" y="435" fontFamily="Arial" fontSize="14" fill="#334155">
        Shareholders: Minimum 1
      </text>
      <rect x="480" y="460" width="240" height="40" rx="4" fill="#F1F5F9" />
      <text x="500" y="485" fontFamily="Arial" fontSize="14" fill="#334155">
        Tax Rate: ~30%
      </text>
      <rect x="480" y="510" width="240" height="40" rx="4" fill="#F1F5F9" />
      <text x="500" y="535" fontFamily="Arial" fontSize="14" fill="#334155">
        Liability: Limited
      </text>
      <rect x="480" y="560" width="240" height="40" rx="4" fill="#FEF3C7" />
      <text x="500" y="585" fontFamily="Arial" fontSize="14" fontWeight="500" fill="#F59E0B">
        Holding Structure: Good
      </text>
      {/* Ltd Column */}
      <rect x="800" y="180" width="300" height="500" rx="8" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="1" />
      <circle cx="950" cy="230" r="30" fill="#E0E7FF" />
      <text x="950" y="235" fontFamily="Arial" fontSize="18" fontWeight="600" fill="#4F46E5" textAnchor="middle">
        Ltd
      </text>
      <text x="950" y="280" fontFamily="Arial" fontSize="16" fontWeight="600" fill="#1B1537" textAnchor="middle">
        UK Private Limited
      </text>
      <rect x="830" y="310" width="240" height="40" rx="4" fill="#F1F5F9" />
      <text x="850" y="335" fontFamily="Arial" fontSize="14" fill="#334155">
        Minimum Capital: £1
      </text>
      <rect x="830" y="360" width="240" height="40" rx="4" fill="#F1F5F9" />
      <text x="850" y="385" fontFamily="Arial" fontSize="14" fill="#334155">
        Directors: Minimum 1
      </text>
      <rect x="830" y="410" width="240" height="40" rx="4" fill="#F1F5F9" />
      <text x="850" y="435" fontFamily="Arial" fontSize="14" fill="#334155">
        Shareholders: Minimum 1
      </text>
      <rect x="830" y="460" width="240" height="40" rx="4" fill="#F1F5F9" />
      <text x="850" y="485" fontFamily="Arial" fontSize="14" fill="#334155">
        Tax Rate: 19%
      </text>
      <rect x="830" y="510" width="240" height="40" rx="4" fill="#F1F5F9" />
      <text x="850" y="535" fontFamily="Arial" fontSize="14" fill="#334155">
        Liability: Limited
      </text>
      <rect x="830" y="560" width="240" height="40" rx="4" fill="#FEE2E2" />
      <text x="850" y="585" fontFamily="Arial" fontSize="14" fontWeight="500" fill="#EF4444">
        Holding Structure: Limited
      </text>
      {/* Footer */}
      <text x="600" y="720" fontFamily="Arial" fontSize="14" fill="#64748B" textAnchor="middle">
        Comparative analysis for business expansion planning
      </text>
    </svg>;
}