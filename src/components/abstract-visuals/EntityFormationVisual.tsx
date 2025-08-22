import React from 'react';
export function EntityFormationVisual() {
  return <svg width="1200" height="800" viewBox="0 0 1200 800" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Background */}
      <rect width="1200" height="800" rx="12" fill="#F8F9FC" />
      {/* Header */}
      <rect width="1200" height="70" rx="12" fill="#1B1537" />
      <text x="40" y="42" fontFamily="Arial" fontSize="20" fontWeight="600" fill="white">
        Entity Formation Process
      </text>
      {/* Main Content */}
      <rect x="40" y="100" width="1120" height="660" rx="8" fill="white" stroke="#E2E8F0" strokeWidth="1" />
      {/* Progress Bar */}
      <rect x="100" y="140" width="1000" height="10" rx="5" fill="#F1F5F9" />
      <rect x="100" y="140" width="600" height="10" rx="5" fill="#EA3A70" />
      <text x="100" y="180" fontFamily="Arial" fontSize="14" fill="#64748B">
        Formation Progress: 60%
      </text>
      {/* Process Steps */}
      {/* Step 1 */}
      <circle cx="150" cy="250" r="30" fill="#DCFCE7" />
      <text x="150" y="255" fontFamily="Arial" fontSize="18" fontWeight="600" fill="#10B981" textAnchor="middle">
        1
      </text>
      <rect x="200" y="220" width="240" height="60" rx="6" fill="#DCFCE7" fillOpacity="0.3" />
      <text x="220" y="245" fontFamily="Arial" fontSize="16" fontWeight="600" fill="#1B1537">
        Company Name Reservation
      </text>
      <text x="220" y="265" fontFamily="Arial" fontSize="14" fill="#64748B">
        Completed on 15 Jan 2023
      </text>
      <path d="M150 280L150 310" stroke="#E2E8F0" strokeWidth="2" />
      {/* Step 2 */}
      <circle cx="150" cy="340" r="30" fill="#DCFCE7" />
      <text x="150" y="345" fontFamily="Arial" fontSize="18" fontWeight="600" fill="#10B981" textAnchor="middle">
        2
      </text>
      <rect x="200" y="310" width="240" height="60" rx="6" fill="#DCFCE7" fillOpacity="0.3" />
      <text x="220" y="335" fontFamily="Arial" fontSize="16" fontWeight="600" fill="#1B1537">
        Articles of Association
      </text>
      <text x="220" y="355" fontFamily="Arial" fontSize="14" fill="#64748B">
        Completed on 22 Jan 2023
      </text>
      <path d="M150 370L150 400" stroke="#E2E8F0" strokeWidth="2" />
      {/* Step 3 */}
      <circle cx="150" cy="430" r="30" fill="#DCFCE7" />
      <text x="150" y="435" fontFamily="Arial" fontSize="18" fontWeight="600" fill="#10B981" textAnchor="middle">
        3
      </text>
      <rect x="200" y="400" width="240" height="60" rx="6" fill="#DCFCE7" fillOpacity="0.3" />
      <text x="220" y="425" fontFamily="Arial" fontSize="16" fontWeight="600" fill="#1B1537">
        Director Appointments
      </text>
      <text x="220" y="445" fontFamily="Arial" fontSize="14" fill="#64748B">
        Completed on 05 Feb 2023
      </text>
      <path d="M150 460L150 490" stroke="#E2E8F0" strokeWidth="2" />
      {/* Step 4 */}
      <circle cx="150" cy="520" r="30" fill="#FEF3C7" />
      <text x="150" y="525" fontFamily="Arial" fontSize="18" fontWeight="600" fill="#F59E0B" textAnchor="middle">
        4
      </text>
      <rect x="200" y="490" width="240" height="60" rx="6" fill="#FEF3C7" fillOpacity="0.3" />
      <text x="220" y="515" fontFamily="Arial" fontSize="16" fontWeight="600" fill="#1B1537">
        KYC Verification
      </text>
      <text x="220" y="535" fontFamily="Arial" fontSize="14" fill="#64748B">
        In Progress - 2/3 Directors Verified
      </text>
      <path d="M150 550L150 580" stroke="#E2E8F0" strokeWidth="2" />
      {/* Step 5 */}
      <circle cx="150" cy="610" r="30" fill="#F1F5F9" />
      <text x="150" y="615" fontFamily="Arial" fontSize="18" fontWeight="600" fill="#64748B" textAnchor="middle">
        5
      </text>
      <rect x="200" y="580" width="240" height="60" rx="6" fill="#F1F5F9" />
      <text x="220" y="605" fontFamily="Arial" fontSize="16" fontWeight="600" fill="#1B1537">
        Bank Account Setup
      </text>
      <text x="220" y="625" fontFamily="Arial" fontSize="14" fill="#64748B">
        Pending - Awaiting KYC Completion
      </text>
      <path d="M150 640L150 670" stroke="#E2E8F0" strokeWidth="2" />
      {/* Step 6 */}
      <circle cx="150" cy="700" r="30" fill="#F1F5F9" />
      <text x="150" y="705" fontFamily="Arial" fontSize="18" fontWeight="600" fill="#64748B" textAnchor="middle">
        6
      </text>
      <rect x="200" y="670" width="240" height="60" rx="6" fill="#F1F5F9" />
      <text x="220" y="695" fontFamily="Arial" fontSize="16" fontWeight="600" fill="#1B1537">
        Registration Completion
      </text>
      <text x="220" y="715" fontFamily="Arial" fontSize="14" fill="#64748B">
        Pending - Final Step
      </text>
      {/* Right Panel - Entity Details */}
      <rect x="560" y="220" width="540" height="510" rx="8" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="1" />
      <text x="600" y="260" fontFamily="Arial" fontSize="18" fontWeight="600" fill="#1B1537">
        Entity Details
      </text>
      <rect x="600" y="280" width="460" height="60" rx="6" fill="white" stroke="#E2E8F0" strokeWidth="1" />
      <text x="620" y="310" fontFamily="Arial" fontSize="14" fontWeight="500" fill="#64748B">
        Legal Name
      </text>
      <text x="620" y="330" fontFamily="Arial" fontSize="16" fill="#1B1537">
        TechInnovate B.V.
      </text>
      <rect x="600" y="350" width="460" height="60" rx="6" fill="white" stroke="#E2E8F0" strokeWidth="1" />
      <text x="620" y="380" fontFamily="Arial" fontSize="14" fontWeight="500" fill="#64748B">
        Entity Type
      </text>
      <text x="620" y="400" fontFamily="Arial" fontSize="16" fill="#1B1537">
        Dutch Private Limited Company (B.V.)
      </text>
      <rect x="600" y="420" width="460" height="60" rx="6" fill="white" stroke="#E2E8F0" strokeWidth="1" />
      <text x="620" y="450" fontFamily="Arial" fontSize="14" fontWeight="500" fill="#64748B">
        Registered Address
      </text>
      <text x="620" y="470" fontFamily="Arial" fontSize="16" fill="#1B1537">
        Herengracht 595, 1017 CE Amsterdam
      </text>
      <rect x="600" y="490" width="460" height="60" rx="6" fill="white" stroke="#E2E8F0" strokeWidth="1" />
      <text x="620" y="520" fontFamily="Arial" fontSize="14" fontWeight="500" fill="#64748B">
        Authorized Capital
      </text>
      <text x="620" y="540" fontFamily="Arial" fontSize="16" fill="#1B1537">
        €100,000 (100,000 shares of €1 each)
      </text>
      <rect x="600" y="560" width="460" height="60" rx="6" fill="white" stroke="#E2E8F0" strokeWidth="1" />
      <text x="620" y="590" fontFamily="Arial" fontSize="14" fontWeight="500" fill="#64748B">
        Issued Capital
      </text>
      <text x="620" y="610" fontFamily="Arial" fontSize="16" fill="#1B1537">
        €25,000 (25,000 shares of €1 each)
      </text>
      <rect x="600" y="630" width="460" height="60" rx="6" fill="white" stroke="#E2E8F0" strokeWidth="1" />
      <text x="620" y="660" fontFamily="Arial" fontSize="14" fontWeight="500" fill="#64748B">
        Estimated Completion Date
      </text>
      <text x="620" y="680" fontFamily="Arial" fontSize="16" fill="#1B1537">
        March 15, 2023
      </text>
    </svg>;
}