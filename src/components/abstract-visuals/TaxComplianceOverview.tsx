import React from 'react';
export function TaxComplianceOverview() {
  return <svg width="1200" height="800" viewBox="0 0 1200 800" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Background with subtle border gradient */}
      <rect width="1200" height="800" rx="12" fill="#F8F9FC" />
      <rect x="2" y="2" width="1196" height="796" rx="10" stroke="url(#gradientBorder)" strokeWidth="2" />
      {/* Header */}
      <rect width="1200" height="70" rx="12" fill="#1B1537" />
      <circle cx="45" cy="35" r="20" fill="#EA3A70" />
      <path d="M35 35L55 35M45 25L45 45" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <text x="75" y="42" fontFamily="Arial" fontSize="18" fontWeight="600" fill="white">
        Compliance Analytics
      </text>
      <rect x="1000" y="20" width="100" height="30" rx="6" fill="#1E1B3F" />
      <text x="1050" y="40" fontFamily="Arial" fontSize="14" fill="white" textAnchor="middle">
        Q2 2023
      </text>
      {/* Main Content Grid */}
      <rect x="100" y="100" width="1000" height="650" rx="8" fill="white" stroke="#E2E8F0" strokeWidth="1" />
      {/* Compliance Rate Card */}
      <rect x="150" y="150" width="400" height="150" rx="8" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="1" />
      <circle cx="200" cy="200" r="30" fill="#ECFDF5" />
      <path d="M190 200L195 205L210 190" stroke="#10B981" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <text x="270" y="190" fontFamily="Arial" fontSize="36" fontWeight="700" fill="#1B1537">
        98%
      </text>
      <text x="270" y="220" fontFamily="Arial" fontSize="16" fill="#64748B">
        Compliance Rate
      </text>
      <rect x="150" y="260" width="400" height="10" rx="5" fill="#E2E8F0" />
      <rect x="150" y="260" width="392" height="10" rx="5" fill="#10B981" />
      {/* KYC Reviews Card */}
      <rect x="650" y="150" width="400" height="150" rx="8" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="1" />
      <circle cx="700" cy="200" r="30" fill="#EEF2FF" />
      <path d="M690 200H710M690 190H710M690 210H700" stroke="#6366F1" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <text x="770" y="190" fontFamily="Arial" fontSize="36" fontWeight="700" fill="#1B1537">
        45
      </text>
      <text x="770" y="220" fontFamily="Arial" fontSize="16" fill="#64748B">
        KYC Reviews
      </text>
      <text x="700" y="260" fontFamily="Arial" fontSize="14" fill="#64748B">
        Completed: 42
      </text>
      <text x="950" y="260" fontFamily="Arial" fontSize="14" fill="#64748B" textAnchor="end">
        Pending: 3
      </text>
      {/* Upcoming Deadlines Section */}
      <rect x="150" y="350" width="900" height="250" rx="8" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="1" />
      <text x="180" y="390" fontFamily="Arial" fontSize="18" fontWeight="600" fill="#1B1537">
        Upcoming Deadlines
      </text>
      {/* Deadline Item 1 */}
      <rect x="180" y="410" width="840" height="60" rx="6" fill="white" stroke="#E2E8F0" strokeWidth="1" />
      <circle cx="210" cy="440" r="15" fill="#FECDD3" />
      <path d="M205 440H215M210 435V445" stroke="#EA3A70" strokeWidth="2" strokeLinecap="round" />
      <text x="240" y="445" fontFamily="Arial" fontSize="16" fill="#1B1537">
        Annual Compliance Review - TechVision B.V.
      </text>
      <rect x="800" y="425" width="80" height="30" rx="15" fill="#FEE2E2" />
      <text x="840" y="445" fontFamily="Arial" fontSize="12" fontWeight="500" fill="#EF4444" textAnchor="middle">
        3 days left
      </text>
      {/* Deadline Item 2 */}
      <rect x="180" y="480" width="840" height="60" rx="6" fill="white" stroke="#E2E8F0" strokeWidth="1" />
      <circle cx="210" cy="510" r="15" fill="#FECDD3" />
      <path d="M205 510H215M210 505V515" stroke="#EA3A70" strokeWidth="2" strokeLinecap="round" />
      <text x="240" y="515" fontFamily="Arial" fontSize="16" fill="#1B1537">
        VAT Filing - Global Ventures Ltd.
      </text>
      <rect x="800" y="495" width="80" height="30" rx="15" fill="#FEF3C7" />
      <text x="840" y="515" fontFamily="Arial" fontSize="12" fontWeight="500" fill="#F59E0B" textAnchor="middle">
        10 days left
      </text>
      {/* Deadline Item 3 */}
      <rect x="180" y="550" width="840" height="60" rx="6" fill="white" stroke="#E2E8F0" strokeWidth="1" />
      <circle cx="210" cy="580" r="15" fill="#FECDD3" />
      <path d="M205 580H215M210 575V585" stroke="#EA3A70" strokeWidth="2" strokeLinecap="round" />
      <text x="240" y="585" fontFamily="Arial" fontSize="16" fill="#1B1537">
        Director Update - InnoTech GmbH
      </text>
      <rect x="800" y="565" width="80" height="30" rx="15" fill="#DCFCE7" />
      <text x="840" y="585" fontFamily="Arial" fontSize="12" fontWeight="500" fill="#10B981" textAnchor="middle">
        15 days left
      </text>
      {/* Action Buttons */}
      <rect x="150" y="650" width="150" height="50" rx="6" fill="#F1F5F9" stroke="#CBD5E1" strokeWidth="1" />
      <text x="225" y="680" fontFamily="Arial" fontSize="14" fontWeight="500" fill="#64748B" textAnchor="middle">
        Export Report
      </text>
      <rect x="800" y="650" width="250" height="50" rx="6" fill="#EA3A70" />
      <text x="925" y="680" fontFamily="Arial" fontSize="14" fontWeight="500" fill="white" textAnchor="middle">
        Schedule Reviews
      </text>
      {/* Gradient for border */}
      <defs>
        <linearGradient id="gradientBorder" x1="0" y1="0" x2="1200" y2="800" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#EA3A70" />
          <stop offset="50%" stopColor="#6366F1" />
          <stop offset="100%" stopColor="#10B981" />
        </linearGradient>
      </defs>
    </svg>;
}