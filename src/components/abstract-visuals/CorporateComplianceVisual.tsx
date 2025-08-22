import React from 'react';
export function CorporateComplianceVisual() {
  return <svg width="1200" height="800" viewBox="0 0 1200 800" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Background */}
      <rect width="1200" height="800" rx="12" fill="#F8F9FC" />
      {/* Header */}
      <rect width="1200" height="70" rx="12" fill="#1B1537" />
      <text x="40" y="42" fontFamily="Arial" fontSize="20" fontWeight="600" fill="white">
        Corporate Compliance Dashboard
      </text>
      {/* Main Content */}
      <rect x="40" y="100" width="1120" height="660" rx="8" fill="white" stroke="#E2E8F0" strokeWidth="1" />
      {/* Compliance Score */}
      <rect x="80" y="140" width="300" height="180" rx="8" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="1" />
      <text x="100" y="170" fontFamily="Arial" fontSize="16" fontWeight="600" fill="#1B1537">
        Overall Compliance Score
      </text>
      {/* Circular Progress */}
      <circle cx="230" cy="240" r="60" fill="#F1F5F9" />
      <circle cx="230" cy="240" r="60" fill="transparent" stroke="#10B981" strokeWidth="12" strokeDasharray="330 377" />
      <text x="230" y="240" fontFamily="Arial" fontSize="32" fontWeight="700" fill="#1B1537" textAnchor="middle" dominantBaseline="middle">
        87%
      </text>
      <text x="230" y="280" fontFamily="Arial" fontSize="14" fill="#64748B" textAnchor="middle">
        Good Standing
      </text>
      {/* Upcoming Deadlines */}
      <rect x="400" y="140" width="300" height="180" rx="8" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="1" />
      <text x="420" y="170" fontFamily="Arial" fontSize="16" fontWeight="600" fill="#1B1537">
        Upcoming Deadlines
      </text>
      <rect x="420" y="190" width="260" height="60" rx="6" fill="white" stroke="#E2E8F0" strokeWidth="1" />
      <rect x="420" y="190" width="4" height="60" rx="2" fill="#F43F5E" />
      <text x="440" y="215" fontFamily="Arial" fontSize="14" fontWeight="500" fill="#1B1537">
        VAT Return Q1
      </text>
      <text x="440" y="235" fontFamily="Arial" fontSize="12" fill="#64748B">
        Due in 7 days - April 7, 2023
      </text>
      <rect x="420" y="260" width="260" height="60" rx="6" fill="white" stroke="#E2E8F0" strokeWidth="1" />
      <rect x="420" y="260" width="4" height="60" rx="2" fill="#F59E0B" />
      <text x="440" y="285" fontFamily="Arial" fontSize="14" fontWeight="500" fill="#1B1537">
        Annual Accounts Filing
      </text>
      <text x="440" y="305" fontFamily="Arial" fontSize="12" fill="#64748B">
        Due in 30 days - April 30, 2023
      </text>
      {/* Regulatory Updates */}
      <rect x="720" y="140" width="400" height="180" rx="8" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="1" />
      <text x="740" y="170" fontFamily="Arial" fontSize="16" fontWeight="600" fill="#1B1537">
        Regulatory Updates
      </text>
      <rect x="740" y="190" width="360" height="60" rx="6" fill="white" stroke="#E2E8F0" strokeWidth="1" />
      <circle cx="760" cy="220" r="10" fill="#DBEAFE" />
      <text x="780" y="215" fontFamily="Arial" fontSize="14" fontWeight="500" fill="#1B1537">
        UBO Registration Changes
      </text>
      <text x="780" y="235" fontFamily="Arial" fontSize="12" fill="#64748B">
        New requirements effective June 1, 2023
      </text>
      <rect x="740" y="260" width="360" height="60" rx="6" fill="white" stroke="#E2E8F0" strokeWidth="1" />
      <circle cx="760" cy="290" r="10" fill="#DBEAFE" />
      <text x="780" y="285" fontFamily="Arial" fontSize="14" fontWeight="500" fill="#1B1537">
        Corporate Tax Rate Changes
      </text>
      <text x="780" y="305" fontFamily="Arial" fontSize="12" fill="#64748B">
        Rate changes announced for 2024
      </text>
      {/* Entity Compliance Table */}
      <rect x="80" y="340" width="1040" height="380" rx="8" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="1" />
      <text x="100" y="370" fontFamily="Arial" fontSize="16" fontWeight="600" fill="#1B1537">
        Entity Compliance Status
      </text>
      {/* Table Header */}
      <rect x="100" y="390" width="1000" height="40" rx="6" fill="#F1F5F9" />
      <text x="120" y="415" fontFamily="Arial" fontSize="14" fontWeight="600" fill="#1B1537">
        Entity
      </text>
      <text x="400" y="415" fontFamily="Arial" fontSize="14" fontWeight="600" fill="#1B1537">
        Jurisdiction
      </text>
      <text x="600" y="415" fontFamily="Arial" fontSize="14" fontWeight="600" fill="#1B1537">
        Compliance Status
      </text>
      <text x="800" y="415" fontFamily="Arial" fontSize="14" fontWeight="600" fill="#1B1537">
        Next Filing
      </text>
      <text x="1000" y="415" fontFamily="Arial" fontSize="14" fontWeight="600" fill="#1B1537">
        Score
      </text>
      {/* Table Row 1 */}
      <rect x="100" y="440" width="1000" height="50" rx="6" fill="white" stroke="#E2E8F0" strokeWidth="1" />
      <text x="120" y="470" fontFamily="Arial" fontSize="14" fill="#1B1537">
        Holding Company B.V.
      </text>
      <text x="400" y="470" fontFamily="Arial" fontSize="14" fill="#1B1537">
        Netherlands
      </text>
      <rect x="600" y="455" width="100" height="20" rx="10" fill="#DCFCE7" />
      <text x="650" y="470" fontFamily="Arial" fontSize="12" fontWeight="500" fill="#10B981" textAnchor="middle">
        Compliant
      </text>
      <text x="800" y="470" fontFamily="Arial" fontSize="14" fill="#1B1537">
        VAT Return - April 7, 2023
      </text>
      <text x="1000" y="470" fontFamily="Arial" fontSize="14" fontWeight="600" fill="#10B981">
        95%
      </text>
      {/* Table Row 2 */}
      <rect x="100" y="500" width="1000" height="50" rx="6" fill="white" stroke="#E2E8F0" strokeWidth="1" />
      <text x="120" y="530" fontFamily="Arial" fontSize="14" fill="#1B1537">
        UK Ltd
      </text>
      <text x="400" y="530" fontFamily="Arial" fontSize="14" fill="#1B1537">
        United Kingdom
      </text>
      <rect x="600" y="515" width="100" height="20" rx="10" fill="#DCFCE7" />
      <text x="650" y="530" fontFamily="Arial" fontSize="12" fontWeight="500" fill="#10B981" textAnchor="middle">
        Compliant
      </text>
      <text x="800" y="530" fontFamily="Arial" fontSize="14" fill="#1B1537">
        Annual Accounts - June 30, 2023
      </text>
      <text x="1000" y="530" fontFamily="Arial" fontSize="14" fontWeight="600" fill="#10B981">
        90%
      </text>
      {/* Table Row 3 */}
      <rect x="100" y="560" width="1000" height="50" rx="6" fill="white" stroke="#E2E8F0" strokeWidth="1" />
      <text x="120" y="590" fontFamily="Arial" fontSize="14" fill="#1B1537">
        DE GmbH
      </text>
      <text x="400" y="590" fontFamily="Arial" fontSize="14" fill="#1B1537">
        Germany
      </text>
      <rect x="600" y="575" width="100" height="20" rx="10" fill="#FEF3C7" />
      <text x="650" y="590" fontFamily="Arial" fontSize="12" fontWeight="500" fill="#F59E0B" textAnchor="middle">
        Attention
      </text>
      <text x="800" y="590" fontFamily="Arial" fontSize="14" fill="#1B1537">
        UBO Update - April 15, 2023
      </text>
      <text x="1000" y="590" fontFamily="Arial" fontSize="14" fontWeight="600" fill="#F59E0B">
        75%
      </text>
      {/* Table Row 4 */}
      <rect x="100" y="620" width="1000" height="50" rx="6" fill="white" stroke="#E2E8F0" strokeWidth="1" />
      <text x="120" y="650" fontFamily="Arial" fontSize="14" fill="#1B1537">
        FR SAS
      </text>
      <text x="400" y="650" fontFamily="Arial" fontSize="14" fill="#1B1537">
        France
      </text>
      <rect x="600" y="635" width="100" height="20" rx="10" fill="#FEE2E2" />
      <text x="650" y="650" fontFamily="Arial" fontSize="12" fontWeight="500" fill="#EF4444" textAnchor="middle">
        Action Required
      </text>
      <text x="800" y="650" fontFamily="Arial" fontSize="14" fill="#1B1537">
        Annual Accounts - Overdue
      </text>
      <text x="1000" y="650" fontFamily="Arial" fontSize="14" fontWeight="600" fill="#EF4444">
        60%
      </text>
    </svg>;
}