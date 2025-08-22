import React from 'react';
export function DocumentUploadVisual() {
  return <svg width="1200" height="800" viewBox="0 0 1200 800" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Background */}
      <rect width="1200" height="800" rx="12" fill="#F8F9FC" />
      {/* Header */}
      <rect width="1200" height="70" rx="12" fill="#1B1537" />
      <circle cx="45" cy="35" r="20" fill="#EA3A70" />
      <path d="M35 35H55M45 25V45" stroke="white" strokeWidth="2" strokeLinecap="round" />
      <text x="75" y="42" fontFamily="Arial" fontSize="18" fontWeight="600" fill="white">
        Document Upload Portal
      </text>
      <circle cx="1150" cy="35" r="6" fill="#4ADE80" />
      <text x="1080" y="40" fontFamily="Arial" fontSize="14" fill="white" opacity="0.8">
        Secure Connection
      </text>
      {/* Main Content */}
      <rect x="100" y="120" width="1000" height="620" rx="8" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="1" />
      {/* Document Request Section */}
      <circle cx="150" cy="180" r="24" fill="#FECDD3" />
      <path d="M140 180H160M150 170V190" stroke="#EA3A70" strokeWidth="2" strokeLinecap="round" />
      <text x="190" y="185" fontFamily="Arial" fontSize="18" fontWeight="600" fill="#1B1537">
        Document Request
      </text>
      <text x="150" y="230" fontFamily="Arial" fontSize="16" fill="#64748B">
        Your corporate service provider has requested the following documents
        for KYC verification:
      </text>
      {/* Document List */}
      <rect x="150" y="260" width="900" height="70" rx="8" fill="white" stroke="#E2E8F0" strokeWidth="1" />
      <circle cx="190" cy="295" r="20" fill="#FECDD3" />
      <path d="M185 295H195M190 290V300" stroke="#EA3A70" strokeWidth="2" strokeLinecap="round" />
      <text x="230" y="300" fontFamily="Arial" fontSize="16" fill="#1B1537">
        Passport Copy (Primary Director)
      </text>
      <rect x="850" y="280" width="80" height="30" rx="15" fill="#FEE2E2" />
      <text x="890" y="300" fontFamily="Arial" fontSize="12" fontWeight="500" fill="#EA3A70" textAnchor="middle">
        Required
      </text>
      <rect x="150" y="350" width="900" height="70" rx="8" fill="white" stroke="#E2E8F0" strokeWidth="1" />
      <circle cx="190" cy="385" r="20" fill="#FECDD3" />
      <path d="M185 385H195M190 380V390" stroke="#EA3A70" strokeWidth="2" strokeLinecap="round" />
      <text x="230" y="390" fontFamily="Arial" fontSize="16" fill="#1B1537">
        Proof of Address (≤ 3 months old)
      </text>
      <rect x="850" y="370" width="80" height="30" rx="15" fill="#FEE2E2" />
      <text x="890" y="390" fontFamily="Arial" fontSize="12" fontWeight="500" fill="#EA3A70" textAnchor="middle">
        Required
      </text>
      <rect x="150" y="440" width="900" height="70" rx="8" fill="white" stroke="#E2E8F0" strokeWidth="1" />
      <circle cx="190" cy="475" r="20" fill="#FECDD3" />
      <path d="M185 475H195M190 470V480" stroke="#EA3A70" strokeWidth="2" strokeLinecap="round" />
      <text x="230" y="480" fontFamily="Arial" fontSize="16" fill="#1B1537">
        Bank Reference Letter
      </text>
      <rect x="850" y="460" width="80" height="30" rx="15" fill="#F1F5F9" />
      <text x="890" y="480" fontFamily="Arial" fontSize="12" fontWeight="500" fill="#64748B" textAnchor="middle">
        Optional
      </text>
      {/* Upload Area */}
      <rect x="150" y="540" width="900" height="120" rx="8" fill="white" stroke="#E2E8F0" strokeWidth="1" stroke-dasharray="5 5" />
      <path d="M550 580 L550 620 M530 600 L570 600" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" />
      <text x="600" y="605" fontFamily="Arial" fontSize="16" fill="#94A3B8" textAnchor="middle">
        Drag and drop files here or click to browse
      </text>
      {/* Upload Button */}
      <rect x="450" y="680" width="300" height="50" rx="6" fill="#EA3A70" />
      <text x="600" y="710" fontFamily="Arial" fontSize="16" fontWeight="500" fill="white" textAnchor="middle">
        Upload Documents
      </text>
    </svg>;
}