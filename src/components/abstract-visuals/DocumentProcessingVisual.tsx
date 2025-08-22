import React from 'react';
export function DocumentProcessingVisual() {
  return <svg width="1200" height="800" viewBox="0 0 1200 800" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Background */}
      <rect width="1200" height="800" rx="12" fill="#F8F9FC" />
      {/* Header */}
      <rect width="1200" height="70" rx="12" fill="#1B1537" />
      <circle cx="45" cy="35" r="20" fill="#EA3A70" />
      <path d="M38 35H52M45 28V42" stroke="white" strokeWidth="2" strokeLinecap="round" />
      <text x="75" y="42" fontFamily="Arial" fontSize="18" fontWeight="600" fill="white">
        Document Processing
      </text>
      <circle cx="1150" cy="35" r="6" fill="#4ADE80" />
      <text x="1110" y="40" fontFamily="Arial" fontSize="14" fill="white" opacity="0.8">
        Active
      </text>
      {/* Main Content */}
      <rect x="40" y="100" width="1120" height="660" rx="8" fill="white" stroke="#E2E8F0" strokeWidth="1" />
      {/* Document Information */}
      <text x="80" y="150" fontFamily="Arial" fontSize="20" fontWeight="600" fill="#1B1537">
        Processing: VAT Return Q1 2023
      </text>
      <text x="80" y="180" fontFamily="Arial" fontSize="14" fill="#64748B">
        Document ID: VAT-2023-Q1-NL-12345
      </text>
      <rect x="80" y="200" width="100" height="30" rx="15" fill="#ECFDF5" />
      <text x="130" y="220" fontFamily="Arial" fontSize="12" fontWeight="500" fill="#059669" textAnchor="middle">
        Tax
      </text>
      <rect x="190" y="200" width="150" height="30" rx="15" fill="#FEF3C7" />
      <text x="265" y="220" fontFamily="Arial" fontSize="12" fontWeight="500" fill="#F59E0B" textAnchor="middle">
        Due in 5 days
      </text>
      {/* Processing Timeline */}
      <rect x="80" y="260" width="1040" height="120" rx="8" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="1" />
      {/* Timeline steps */}
      <circle cx="160" cy="320" r="30" fill="#DCFCE7" />
      <path d="M150 320L157 327L170 314" stroke="#10B981" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <text x="160" y="370" fontFamily="Arial" fontSize="14" fontWeight="500" fill="#1B1537" textAnchor="middle">
        Received
      </text>
      <line x1="190" y1="320" x2="300" y2="320" stroke="#10B981" strokeWidth="2" />
      <circle cx="330" cy="320" r="30" fill="#DCFCE7" />
      <path d="M320 320L327 327L340 314" stroke="#10B981" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <text x="330" y="370" fontFamily="Arial" fontSize="14" fontWeight="500" fill="#1B1537" textAnchor="middle">
        Classified
      </text>
      <line x1="360" y1="320" x2="470" y2="320" stroke="#10B981" strokeWidth="2" />
      <circle cx="500" cy="320" r="30" fill="#DCFCE7" />
      <path d="M490 320L497 327L510 314" stroke="#10B981" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <text x="500" y="370" fontFamily="Arial" fontSize="14" fontWeight="500" fill="#1B1537" textAnchor="middle">
        Data Extracted
      </text>
      <line x1="530" y1="320" x2="640" y2="320" stroke="#EA3A70" strokeWidth="2" />
      <circle cx="670" cy="320" r="30" fill="#FECDD3" />
      <circle cx="670" cy="320" r="22" fill="#FECDD3" stroke="#EA3A70" strokeWidth="2" />
      <text x="670" y="325" fontFamily="Arial" fontSize="14" fontWeight="700" fill="#EA3A70" textAnchor="middle">
        4
      </text>
      <text x="670" y="370" fontFamily="Arial" fontSize="14" fontWeight="500" fill="#1B1537" textAnchor="middle">
        Verification
      </text>
      <line x1="700" y1="320" x2="810" y2="320" stroke="#94A3B8" strokeWidth="2" strokeDasharray="4 4" />
      <circle cx="840" cy="320" r="30" fill="#F1F5F9" stroke="#94A3B8" strokeWidth="2" />
      <text x="840" y="325" fontFamily="Arial" fontSize="14" fontWeight="700" fill="#64748B" textAnchor="middle">
        5
      </text>
      <text x="840" y="370" fontFamily="Arial" fontSize="14" fontWeight="500" fill="#64748B" textAnchor="middle">
        Approval
      </text>
      <line x1="870" y1="320" x2="980" y2="320" stroke="#94A3B8" strokeWidth="2" strokeDasharray="4 4" />
      <circle cx="1010" cy="320" r="30" fill="#F1F5F9" stroke="#94A3B8" strokeWidth="2" />
      <text x="1010" y="325" fontFamily="Arial" fontSize="14" fontWeight="700" fill="#64748B" textAnchor="middle">
        6
      </text>
      <text x="1010" y="370" fontFamily="Arial" fontSize="14" fontWeight="500" fill="#64748B" textAnchor="middle">
        Submission
      </text>
      {/* Verification Section */}
      <text x="80" y="430" fontFamily="Arial" fontSize="18" fontWeight="600" fill="#1B1537">
        Verification Required
      </text>
      {/* Verification Items */}
      <rect x="80" y="450" width="1040" height="80" rx="8" fill="#FECDD3" fillOpacity="0.2" stroke="#EA3A70" strokeWidth="1" />
      <circle cx="120" cy="490" r="20" fill="#FECDD3" />
      <path d="M115 490H125M120 485V495" stroke="#EA3A70" strokeWidth="2" strokeLinecap="round" />
      <text x="160" y="495" fontFamily="Arial" fontSize="16" fontWeight="500" fill="#1B1537">
        VAT Amount Discrepancy
      </text>
      <text x="1080" y="495" fontFamily="Arial" fontSize="14" fontWeight="500" fill="#EA3A70" textAnchor="end">
        Action Required
      </text>
      <rect x="80" y="550" width="1040" height="80" rx="8" fill="#FECDD3" fillOpacity="0.2" stroke="#EA3A70" strokeWidth="1" />
      <circle cx="120" cy="590" r="20" fill="#FECDD3" />
      <path d="M115 590H125M120 585V595" stroke="#EA3A70" strokeWidth="2" strokeLinecap="round" />
      <text x="160" y="595" fontFamily="Arial" fontSize="16" fontWeight="500" fill="#1B1537">
        Missing Digital Signature
      </text>
      <text x="1080" y="595" fontFamily="Arial" fontSize="14" fontWeight="500" fill="#EA3A70" textAnchor="end">
        Action Required
      </text>
      {/* Action Buttons */}
      <rect x="80" y="660" width="200" height="50" rx="6" fill="#F1F5F9" stroke="#CBD5E1" strokeWidth="1" />
      <text x="180" y="690" fontFamily="Arial" fontSize="14" fontWeight="500" fill="#64748B" textAnchor="middle">
        Request Clarification
      </text>
      <rect x="300" y="660" width="200" height="50" rx="6" fill="#F1F5F9" stroke="#CBD5E1" strokeWidth="1" />
      <text x="400" y="690" fontFamily="Arial" fontSize="14" fontWeight="500" fill="#64748B" textAnchor="middle">
        Add Comment
      </text>
      <rect x="920" y="660" width="200" height="50" rx="6" fill="#EA3A70" />
      <text x="1020" y="690" fontFamily="Arial" fontSize="14" fontWeight="500" fill="white" textAnchor="middle">
        Resolve Issues
      </text>
    </svg>;
}