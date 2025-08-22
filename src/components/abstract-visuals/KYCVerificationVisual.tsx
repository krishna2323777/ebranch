import React from 'react';
export function KYCVerificationVisual() {
  return <svg width="1200" height="800" viewBox="0 0 1200 800" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Background */}
      <rect width="1200" height="800" rx="12" fill="#F8F9FC" />
      {/* Header */}
      <rect width="1200" height="70" rx="12" fill="#1B1537" />
      <text x="40" y="42" fontFamily="Arial" fontSize="20" fontWeight="600" fill="white">
        KYC Verification Process
      </text>
      {/* Main Content */}
      <rect x="40" y="100" width="1120" height="660" rx="8" fill="white" stroke="#E2E8F0" strokeWidth="1" />
      {/* Progress Bar */}
      <rect x="80" y="140" width="1040" height="10" rx="5" fill="#F1F5F9" />
      <rect x="80" y="140" width="780" height="10" rx="5" fill="#EA3A70" />
      <text x="80" y="170" fontFamily="Arial" fontSize="14" fill="#64748B">
        Verification Progress: 75%
      </text>
      {/* Process Steps */}
      <rect x="80" y="200" width="1040" height="100" rx="8" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="1" />
      {/* Step 1 */}
      <circle cx="140" cy="250" r="30" fill="#DCFCE7" />
      <text x="140" y="255" fontFamily="Arial" fontSize="18" fontWeight="600" fill="#10B981" textAnchor="middle">
        1
      </text>
      <text x="140" y="210" fontFamily="Arial" fontSize="14" fontWeight="500" fill="#1B1537" textAnchor="middle">
        Registration
      </text>
      <line x1="170" y1="250" x2="210" y2="250" stroke="#E2E8F0" strokeWidth="2" />
      {/* Step 2 */}
      <circle cx="280" cy="250" r="30" fill="#DCFCE7" />
      <text x="280" y="255" fontFamily="Arial" fontSize="18" fontWeight="600" fill="#10B981" textAnchor="middle">
        2
      </text>
      <text x="280" y="210" fontFamily="Arial" fontSize="14" fontWeight="500" fill="#1B1537" textAnchor="middle">
        Identity Upload
      </text>
      <line x1="310" y1="250" x2="350" y2="250" stroke="#E2E8F0" strokeWidth="2" />
      {/* Step 3 */}
      <circle cx="420" cy="250" r="30" fill="#DCFCE7" />
      <text x="420" y="255" fontFamily="Arial" fontSize="18" fontWeight="600" fill="#10B981" textAnchor="middle">
        3
      </text>
      <text x="420" y="210" fontFamily="Arial" fontSize="14" fontWeight="500" fill="#1B1537" textAnchor="middle">
        Address Proof
      </text>
      <line x1="450" y1="250" x2="490" y2="250" stroke="#E2E8F0" strokeWidth="2" />
      {/* Step 4 */}
      <circle cx="560" cy="250" r="30" fill="#DCFCE7" />
      <text x="560" y="255" fontFamily="Arial" fontSize="18" fontWeight="600" fill="#10B981" textAnchor="middle">
        4
      </text>
      <text x="560" y="210" fontFamily="Arial" fontSize="14" fontWeight="500" fill="#1B1537" textAnchor="middle">
        Facial Verification
      </text>
      <line x1="590" y1="250" x2="630" y2="250" stroke="#E2E8F0" strokeWidth="2" />
      {/* Step 5 */}
      <circle cx="700" cy="250" r="30" fill="#FEF3C7" />
      <text x="700" y="255" fontFamily="Arial" fontSize="18" fontWeight="600" fill="#F59E0B" textAnchor="middle">
        5
      </text>
      <text x="700" y="210" fontFamily="Arial" fontSize="14" fontWeight="500" fill="#1B1537" textAnchor="middle">
        Ownership Declaration
      </text>
      <line x1="730" y1="250" x2="770" y2="250" stroke="#E2E8F0" strokeWidth="2" />
      {/* Step 6 */}
      <circle cx="840" cy="250" r="30" fill="#F1F5F9" />
      <text x="840" y="255" fontFamily="Arial" fontSize="18" fontWeight="600" fill="#64748B" textAnchor="middle">
        6
      </text>
      <text x="840" y="210" fontFamily="Arial" fontSize="14" fontWeight="500" fill="#1B1537" textAnchor="middle">
        AML Screening
      </text>
      <line x1="870" y1="250" x2="910" y2="250" stroke="#E2E8F0" strokeWidth="2" />
      {/* Step 7 */}
      <circle cx="980" cy="250" r="30" fill="#F1F5F9" />
      <text x="980" y="255" fontFamily="Arial" fontSize="18" fontWeight="600" fill="#64748B" textAnchor="middle">
        7
      </text>
      <text x="980" y="210" fontFamily="Arial" fontSize="14" fontWeight="500" fill="#1B1537" textAnchor="middle">
        Approval
      </text>
      {/* Current Step Details */}
      <rect x="80" y="320" width="1040" height="400" rx="8" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="1" />
      <text x="120" y="360" fontFamily="Arial" fontSize="18" fontWeight="600" fill="#1B1537">
        Step 5: Ownership Declaration
      </text>
      <text x="120" y="390" fontFamily="Arial" fontSize="14" fill="#64748B">
        Please complete the Ultimate Beneficial Owner declaration form to
        proceed with your verification.
      </text>
      {/* Form Preview */}
      <rect x="120" y="420" width="960" height="260" rx="8" fill="white" stroke="#E2E8F0" strokeWidth="1" />
      {/* Form Header */}
      <rect x="120" y="420" width="960" height="50" rx="8 8 0 0" fill="#F1F5F9" />
      <text x="150" y="450" fontFamily="Arial" fontSize="16" fontWeight="600" fill="#1B1537">
        Ultimate Beneficial Owner Declaration
      </text>
      {/* Form Fields */}
      <text x="150" y="500" fontFamily="Arial" fontSize="14" fontWeight="500" fill="#64748B">
        Full Legal Name
      </text>
      <rect x="150" y="510" width="400" height="40" rx="4" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="1" />
      <text x="170" y="535" fontFamily="Arial" fontSize="14" fill="#1B1537">
        John Smith
      </text>
      <text x="580" y="500" fontFamily="Arial" fontSize="14" fontWeight="500" fill="#64748B">
        Ownership Percentage
      </text>
      <rect x="580" y="510" width="400" height="40" rx="4" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="1" />
      <text x="600" y="535" fontFamily="Arial" fontSize="14" fill="#1B1537">
        55%
      </text>
      <text x="150" y="580" fontFamily="Arial" fontSize="14" fontWeight="500" fill="#64748B">
        Ownership Type
      </text>
      <rect x="150" y="590" width="400" height="40" rx="4" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="1" />
      <text x="170" y="615" fontFamily="Arial" fontSize="14" fill="#1B1537">
        Direct Shareholder
      </text>
      <text x="580" y="580" fontFamily="Arial" fontSize="14" fontWeight="500" fill="#64748B">
        Politically Exposed Person Status
      </text>
      <rect x="580" y="590" width="400" height="40" rx="4" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="1" />
      <text x="600" y="615" fontFamily="Arial" fontSize="14" fill="#1B1537">
        Not a PEP
      </text>
      {/* Action Buttons */}
      <rect x="830" y="650" width="150" height="40" rx="6" fill="#EA3A70" />
      <text x="905" y="675" fontFamily="Arial" fontSize="14" fontWeight="600" fill="white" textAnchor="middle">
        Submit Declaration
      </text>
      <rect x="660" y="650" width="150" height="40" rx="6" fill="white" stroke="#E2E8F0" strokeWidth="1" />
      <text x="735" y="675" fontFamily="Arial" fontSize="14" fontWeight="500" fill="#64748B" textAnchor="middle">
        Save Draft
      </text>
      {/* Verification Status */}
      <rect x="80" y="740" width="1040" height="60" rx="8" fill="#FEF3C7" fillOpacity="0.3" stroke="#F59E0B" strokeWidth="1" />
      <circle cx="120" cy="770" r="15" fill="#FEF3C7" />
      <text x="120" y="775" fontFamily="Arial" fontSize="14" fontWeight="600" fill="#F59E0B" textAnchor="middle">
        !
      </text>
      <text x="150" y="775" fontFamily="Arial" fontSize="14" fontWeight="500" fill="#1B1537">
        Verification Status: In Progress (4/7 steps completed)
      </text>
      <text x="800" y="775" fontFamily="Arial" fontSize="14" fontWeight="500" fill="#F59E0B">
        Estimated completion time: 15 minutes
      </text>
    </svg>;
}