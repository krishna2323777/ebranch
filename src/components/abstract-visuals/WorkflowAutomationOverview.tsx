import React from 'react';
export function WorkflowAutomationOverview() {
  return <svg width="1200" height="800" viewBox="0 0 1200 800" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Background */}
      <rect width="1200" height="800" rx="12" fill="#F8F9FC" />
      {/* Header */}
      <rect width="1200" height="70" rx="12" fill="#1B1537" />
      <circle cx="45" cy="35" r="20" fill="#EA3A70" />
      <path d="M40 35L50 25M40 35L50 45" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <text x="75" y="42" fontFamily="Arial" fontSize="18" fontWeight="600" fill="white">
        Client Onboarding Dashboard
      </text>
      <rect x="950" y="23" width="100" height="24" rx="12" fill="#1E1B3F" />
      <text x="1000" y="40" fontFamily="Arial" fontSize="12" fontWeight="500" fill="white" textAnchor="middle">
        Step 2 of 5
      </text>
      {/* Main Content */}
      <rect x="40" y="100" width="1120" height="660" rx="8" fill="white" stroke="#E2E8F0" strokeWidth="1" />
      {/* Section Title */}
      <text x="80" y="150" fontFamily="Arial" fontSize="20" fontWeight="600" fill="#1B1537">
        New Client Setup
      </text>
      <text x="1080" y="150" fontFamily="Arial" fontSize="14" fill="#10B981" textAnchor="end">
        ✓ Auto-saved
      </text>
      {/* Form Fields */}
      <text x="80" y="200" fontFamily="Arial" fontSize="14" fontWeight="500" fill="#64748B">
        Client Company Name
      </text>
      <rect x="80" y="210" width="1040" height="50" rx="8" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="1" />
      <text x="100" y="242" fontFamily="Arial" fontSize="16" fill="#1B1537">
        TechVision Solutions B.V.
      </text>
      {/* Two Column Layout */}
      <text x="80" y="300" fontFamily="Arial" fontSize="14" fontWeight="500" fill="#64748B">
        Jurisdiction
      </text>
      <rect x="80" y="310" width="500" height="50" rx="8" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="1" />
      <text x="100" y="342" fontFamily="Arial" fontSize="16" fill="#1B1537">
        Netherlands
      </text>
      <path d="M560 335L550 325L540 335" stroke="#64748B" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <text x="620" y="300" fontFamily="Arial" fontSize="14" fontWeight="500" fill="#64748B">
        Entity Type
      </text>
      <rect x="620" y="310" width="500" height="50" rx="8" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="1" />
      <text x="640" y="342" fontFamily="Arial" fontSize="16" fill="#1B1537">
        B.V. (Private Limited)
      </text>
      <path d="M1100 335L1090 325L1080 335" stroke="#64748B" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <text x="80" y="400" fontFamily="Arial" fontSize="14" fontWeight="500" fill="#64748B">
        Service Package
      </text>
      <rect x="80" y="410" width="1040" height="50" rx="8" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="1" />
      <text x="100" y="442" fontFamily="Arial" fontSize="16" fill="#1B1537">
        Full Compliance Package
      </text>
      <path d="M1100 435L1090 425L1080 435" stroke="#64748B" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      {/* Workflow Box */}
      <rect x="80" y="500" width="1040" height="200" rx="8" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="1" />
      <text x="100" y="530" fontFamily="Arial" fontSize="16" fontWeight="600" fill="#1B1537">
        Automated Workflow
      </text>
      {/* Workflow Steps */}
      <circle cx="100" cy="570" r="12" fill="#10B981" />
      <path d="M95 570L100 575L110 565" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <text x="130" y="575" fontFamily="Arial" fontSize="16" fill="#1B1537">
        Create client profile
      </text>
      <text x="1000" y="575" fontFamily="Arial" fontSize="14" fill="#94A3B8" textAnchor="end">
        Completed
      </text>
      <circle cx="100" cy="610" r="12" fill="#10B981" />
      <path d="M95 610L100 615L110 605" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <text x="130" y="615" fontFamily="Arial" fontSize="16" fill="#1B1537">
        Send welcome email
      </text>
      <text x="1000" y="615" fontFamily="Arial" fontSize="14" fill="#94A3B8" textAnchor="end">
        Completed
      </text>
      <circle cx="100" cy="650" r="12" fill="white" stroke="#EA3A70" strokeWidth="2" />
      <circle cx="100" cy="650" r="4" fill="#EA3A70" />
      <text x="130" y="655" fontFamily="Arial" fontSize="16" fontWeight="500" fill="#1B1537">
        Request KYC documents
      </text>
      <text x="1000" y="655" fontFamily="Arial" fontSize="14" fill="#EA3A70" textAnchor="end">
        In Progress
      </text>
      <circle cx="100" cy="690" r="12" fill="white" stroke="#E2E8F0" strokeWidth="2" />
      <text x="130" y="695" fontFamily="Arial" fontSize="16" fill="#94A3B8">
        Create service agreement
      </text>
      <text x="1000" y="695" fontFamily="Arial" fontSize="14" fill="#94A3B8" textAnchor="end">
        Pending
      </text>
      {/* Buttons */}
      <rect x="80" y="740" width="200" height="40" rx="6" fill="#F1F5F9" stroke="#CBD5E1" strokeWidth="1" />
      <text x="180" y="765" fontFamily="Arial" fontSize="14" fontWeight="500" fill="#64748B" textAnchor="middle">
        Previous: Basic Info
      </text>
      <rect x="920" y="740" width="200" height="40" rx="6" fill="#EA3A70" />
      <text x="1020" y="765" fontFamily="Arial" fontSize="14" fontWeight="500" fill="white" textAnchor="middle">
        Continue Process
      </text>
    </svg>;
}