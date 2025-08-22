import React from 'react';
export function OnboardingWorkflowVisual() {
  return <svg width="1200" height="800" viewBox="0 0 1200 800" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Background */}
      <rect width="1200" height="800" rx="12" fill="#F8F9FC" />
      {/* Header */}
      <rect width="1200" height="70" rx="12" fill="#1B1537" />
      <circle cx="45" cy="35" r="20" fill="#EA3A70" />
      <path d="M40 35L50 25M40 35L50 45" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <text x="75" y="42" fontFamily="Arial" fontSize="18" fontWeight="600" fill="white">
        Client Onboarding Workflow
      </text>
      <rect x="950" y="23" width="100" height="24" rx="12" fill="#1E1B3F" />
      <text x="1000" y="40" fontFamily="Arial" fontSize="12" fontWeight="500" fill="white" textAnchor="middle">
        Active Template
      </text>
      {/* Main Content */}
      <rect x="40" y="100" width="1120" height="660" rx="8" fill="white" stroke="#E2E8F0" strokeWidth="1" />
      {/* Workflow Title */}
      <text x="80" y="150" fontFamily="Arial" fontSize="20" fontWeight="600" fill="#1B1537">
        New Client Onboarding - Complete Process
      </text>
      <text x="80" y="180" fontFamily="Arial" fontSize="14" fill="#64748B">
        Standard workflow for onboarding new clients across all jurisdictions
      </text>
      <rect x="80" y="200" width="140" height="30" rx="15" fill="#EEF2FF" />
      <text x="150" y="220" fontFamily="Arial" fontSize="12" fontWeight="500" fill="#4F46E5" textAnchor="middle">
        Corporate
      </text>
      <rect x="230" y="200" width="180" height="30" rx="15" fill="#DCFCE7" />
      <text x="320" y="220" fontFamily="Arial" fontSize="12" fontWeight="500" fill="#10B981" textAnchor="middle">
        30 day completion
      </text>
      {/* Workflow Diagram */}
      <rect x="80" y="260" width="1040" height="380" rx="8" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="1" />
      {/* Step 1 */}
      <rect x="120" y="300" width="200" height="100" rx="6" fill="white" stroke="#E2E8F0" strokeWidth="1" />
      <circle cx="150" cy="330" r="20" fill="#FECDD3" />
      <text x="150" y="335" fontFamily="Arial" fontSize="14" fontWeight="700" fill="#EA3A70" textAnchor="middle">
        1
      </text>
      <text x="220" y="330" fontFamily="Arial" fontSize="14" fontWeight="600" fill="#1B1537">
        Initial Contact
      </text>
      <text x="220" y="355" fontFamily="Arial" fontSize="12" fill="#64748B">
        Client information
      </text>
      <text x="220" y="375" fontFamily="Arial" fontSize="12" fill="#64748B">
        Service needs
      </text>
      {/* Arrow 1 */}
      <line x1="320" y1="350" x2="360" y2="350" stroke="#94A3B8" strokeWidth="1.5" />
      <path d="M360 345L370 350L360 355" stroke="#94A3B8" strokeWidth="1.5" strokeLinejoin="round" />
      {/* Step 2 */}
      <rect x="380" y="300" width="200" height="100" rx="6" fill="white" stroke="#E2E8F0" strokeWidth="1" />
      <circle cx="410" cy="330" r="20" fill="#FECDD3" />
      <text x="410" y="335" fontFamily="Arial" fontSize="14" fontWeight="700" fill="#EA3A70" textAnchor="middle">
        2
      </text>
      <text x="480" y="330" fontFamily="Arial" fontSize="14" fontWeight="600" fill="#1B1537">
        KYC Process
      </text>
      <text x="480" y="355" fontFamily="Arial" fontSize="12" fill="#64748B">
        Document collection
      </text>
      <text x="480" y="375" fontFamily="Arial" fontSize="12" fill="#64748B">
        Verification
      </text>
      {/* Arrow 2 */}
      <line x1="580" y1="350" x2="620" y2="350" stroke="#94A3B8" strokeWidth="1.5" />
      <path d="M620 345L630 350L620 355" stroke="#94A3B8" strokeWidth="1.5" strokeLinejoin="round" />
      {/* Step 3 */}
      <rect x="640" y="300" width="200" height="100" rx="6" fill="white" stroke="#E2E8F0" strokeWidth="1" />
      <circle cx="670" cy="330" r="20" fill="#FECDD3" />
      <text x="670" y="335" fontFamily="Arial" fontSize="14" fontWeight="700" fill="#EA3A70" textAnchor="middle">
        3
      </text>
      <text x="740" y="330" fontFamily="Arial" fontSize="14" fontWeight="600" fill="#1B1537">
        Service Agreement
      </text>
      <text x="740" y="355" fontFamily="Arial" fontSize="12" fill="#64748B">
        Contract generation
      </text>
      <text x="740" y="375" fontFamily="Arial" fontSize="12" fill="#64748B">
        Signature collection
      </text>
      {/* Arrow 3 */}
      <line x1="840" y1="350" x2="880" y2="350" stroke="#94A3B8" strokeWidth="1.5" />
      <path d="M880 345L890 350L880 355" stroke="#94A3B8" strokeWidth="1.5" strokeLinejoin="round" />
      {/* Step 4 */}
      <rect x="900" y="300" width="200" height="100" rx="6" fill="white" stroke="#E2E8F0" strokeWidth="1" />
      <circle cx="930" cy="330" r="20" fill="#FECDD3" />
      <text x="930" y="335" fontFamily="Arial" fontSize="14" fontWeight="700" fill="#EA3A70" textAnchor="middle">
        4
      </text>
      <text x="970" y="330" fontFamily="Arial" fontSize="14" fontWeight="600" fill="#1B1537">
        Entity Formation
      </text>
      <text x="970" y="355" fontFamily="Arial" fontSize="12" fill="#64748B">
        Document preparation
      </text>
      <text x="970" y="375" fontFamily="Arial" fontSize="12" fill="#64748B">
        Registration filing
      </text>
      {/* Arrow 4 down */}
      <line x1="1000" y1="400" x2="1000" y2="440" stroke="#94A3B8" strokeWidth="1.5" />
      <path d="M995 440L1000 450L1005 440" stroke="#94A3B8" strokeWidth="1.5" strokeLinejoin="round" />
      {/* Step 7 */}
      <rect x="900" y="460" width="200" height="100" rx="6" fill="white" stroke="#E2E8F0" strokeWidth="1" />
      <circle cx="930" cy="490" r="20" fill="#FECDD3" />
      <text x="930" y="495" fontFamily="Arial" fontSize="14" fontWeight="700" fill="#EA3A70" textAnchor="middle">
        7
      </text>
      <text x="970" y="490" fontFamily="Arial" fontSize="14" fontWeight="600" fill="#1B1537">
        Client Portal Setup
      </text>
      <text x="970" y="515" fontFamily="Arial" fontSize="12" fill="#64748B">
        Access provisioning
      </text>
      <text x="970" y="535" fontFamily="Arial" fontSize="12" fill="#64748B">
        Training
      </text>
      {/* Arrow 6 left */}
      <line x1="900" y1="510" x2="860" y2="510" stroke="#94A3B8" strokeWidth="1.5" />
      <path d="M860 505L850 510L860 515" stroke="#94A3B8" strokeWidth="1.5" strokeLinejoin="round" />
      {/* Step 6 */}
      <rect x="640" y="460" width="200" height="100" rx="6" fill="white" stroke="#E2E8F0" strokeWidth="1" />
      <circle cx="670" cy="490" r="20" fill="#FECDD3" />
      <text x="670" y="495" fontFamily="Arial" fontSize="14" fontWeight="700" fill="#EA3A70" textAnchor="middle">
        6
      </text>
      <text x="740" y="490" fontFamily="Arial" fontSize="14" fontWeight="600" fill="#1B1537">
        Banking Setup
      </text>
      <text x="740" y="515" fontFamily="Arial" fontSize="12" fill="#64748B">
        Account opening
      </text>
      <text x="740" y="535" fontFamily="Arial" fontSize="12" fill="#64748B">
        Payment setup
      </text>
      {/* Arrow 5 left */}
      <line x1="640" y1="510" x2="600" y2="510" stroke="#94A3B8" strokeWidth="1.5" />
      <path d="M600 505L590 510L600 515" stroke="#94A3B8" strokeWidth="1.5" strokeLinejoin="round" />
      {/* Step 5 */}
      <rect x="380" y="460" width="200" height="100" rx="6" fill="white" stroke="#E2E8F0" strokeWidth="1" />
      <circle cx="410" cy="490" r="20" fill="#FECDD3" />
      <text x="410" y="495" fontFamily="Arial" fontSize="14" fontWeight="700" fill="#EA3A70" textAnchor="middle">
        5
      </text>
      <text x="480" y="490" fontFamily="Arial" fontSize="14" fontWeight="600" fill="#1B1537">
        Tax Registration
      </text>
      <text x="480" y="515" fontFamily="Arial" fontSize="12" fill="#64748B">
        VAT/GST registration
      </text>
      <text x="480" y="535" fontFamily="Arial" fontSize="12" fill="#64748B">
        Tax ID acquisition
      </text>
      {/* Arrow 4 left */}
      <line x1="380" y1="510" x2="340" y2="510" stroke="#94A3B8" strokeWidth="1.5" />
      <path d="M340 505L330 510L340 515" stroke="#94A3B8" strokeWidth="1.5" strokeLinejoin="round" />
      {/* Step 8 */}
      <rect x="120" y="460" width="200" height="100" rx="6" fill="white" stroke="#E2E8F0" strokeWidth="1" />
      <circle cx="150" cy="490" r="20" fill="#FECDD3" />
      <text x="150" y="495" fontFamily="Arial" fontSize="14" fontWeight="700" fill="#EA3A70" textAnchor="middle">
        8
      </text>
      <text x="220" y="490" fontFamily="Arial" fontSize="14" fontWeight="600" fill="#1B1537">
        Onboarding Complete
      </text>
      <text x="220" y="515" fontFamily="Arial" fontSize="12" fill="#64748B">
        Final checklist
      </text>
      <text x="220" y="535" fontFamily="Arial" fontSize="12" fill="#64748B">
        Welcome package
      </text>
      {/* Action Buttons */}
      <rect x="80" y="680" width="200" height="50" rx="6" fill="#F1F5F9" stroke="#CBD5E1" strokeWidth="1" />
      <text x="180" y="710" fontFamily="Arial" fontSize="14" fontWeight="500" fill="#64748B" textAnchor="middle">
        Save as Draft
      </text>
      <rect x="300" y="680" width="200" height="50" rx="6" fill="#F1F5F9" stroke="#CBD5E1" strokeWidth="1" />
      <text x="400" y="710" fontFamily="Arial" fontSize="14" fontWeight="500" fill="#64748B" textAnchor="middle">
        Edit Workflow
      </text>
      <rect x="920" y="680" width="200" height="50" rx="6" fill="#EA3A70" />
      <text x="1020" y="710" fontFamily="Arial" fontSize="14" fontWeight="500" fill="white" textAnchor="middle">
        Activate Workflow
      </text>
    </svg>;
}