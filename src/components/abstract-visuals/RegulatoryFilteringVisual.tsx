import React from 'react';
export function RegulatoryFilteringVisual() {
  return <svg width="1200" height="800" viewBox="0 0 1200 800" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Background */}
      <rect width="1200" height="800" rx="12" fill="#1B1537" />
      {/* Decorative elements */}
      <circle cx="600" cy="400" r="350" fill="#2D2755" fillOpacity="0.3" />
      <circle cx="600" cy="400" r="250" fill="#4A2D80" fillOpacity="0.2" />
      {/* Title */}
      <text x="600" y="100" fontFamily="Arial" fontSize="28" fontWeight="bold" fill="white" textAnchor="middle">
        Regulatory Communication Filtering
      </text>
      <text x="600" y="140" fontFamily="Arial" fontSize="18" fill="#B794F4" textAnchor="middle">
        Automatic filtering and prioritization of regulatory communications
      </text>
      {/* Main Visualization */}
      {/* Incoming Communications */}
      <g transform="translate(150, 200)">
        <rect x="0" y="0" width="200" height="400" rx="8" fill="#2D2755" />
        <text x="100" y="30" fontFamily="Arial" fontSize="16" fontWeight="bold" fill="white" textAnchor="middle">
          Incoming
        </text>
        {/* Regulatory Documents */}
        <rect x="20" y="60" width="160" height="40" rx="4" fill="#EA3A70" fillOpacity="0.8" />
        <text x="100" y="85" fontFamily="Arial" fontSize="14" fill="white" textAnchor="middle">
          Tax Authority Notice
        </text>
        <rect x="20" y="110" width="160" height="40" rx="4" fill="#6B46C1" fillOpacity="0.8" />
        <text x="100" y="135" fontFamily="Arial" fontSize="14" fill="white" textAnchor="middle">
          Chamber of Commerce
        </text>
        <rect x="20" y="160" width="160" height="40" rx="4" fill="#0EA5E9" fillOpacity="0.8" />
        <text x="100" y="185" fontFamily="Arial" fontSize="14" fill="white" textAnchor="middle">
          Financial Regulator
        </text>
        {/* Non-Regulatory Documents */}
        <rect x="20" y="220" width="160" height="40" rx="4" fill="#2D2755" fillOpacity="0.8" />
        <text x="100" y="245" fontFamily="Arial" fontSize="14" fill="white" textAnchor="middle">
          Client Email
        </text>
        <rect x="20" y="270" width="160" height="40" rx="4" fill="#2D2755" fillOpacity="0.8" />
        <text x="100" y="295" fontFamily="Arial" fontSize="14" fill="white" textAnchor="middle">
          Vendor Invoice
        </text>
        <rect x="20" y="320" width="160" height="40" rx="4" fill="#2D2755" fillOpacity="0.8" />
        <text x="100" y="345" fontFamily="Arial" fontSize="14" fill="white" textAnchor="middle">
          Newsletter
        </text>
      </g>
      {/* Filtering System */}
      <g transform="translate(450, 300)">
        <path d="M0 0 L300 0 L200 200 L100 200 Z" fill="#4A2D80" fillOpacity="0.8" />
        <text x="150" y="100" fontFamily="Arial" fontSize="20" fontWeight="bold" fill="white" textAnchor="middle">
          Regulatory
        </text>
        <text x="150" y="130" fontFamily="Arial" fontSize="20" fontWeight="bold" fill="white" textAnchor="middle">
          Filter
        </text>
        {/* Filter Identification Markers */}
        <circle cx="50" cy="40" r="15" fill="#EA3A70" fillOpacity="0.8" />
        <text x="50" y="45" fontFamily="Arial" fontSize="14" fontWeight="bold" fill="white" textAnchor="middle">
          T
        </text>
        <circle cx="100" cy="40" r="15" fill="#6B46C1" fillOpacity="0.8" />
        <text x="100" y="45" fontFamily="Arial" fontSize="14" fontWeight="bold" fill="white" textAnchor="middle">
          C
        </text>
        <circle cx="150" cy="40" r="15" fill="#0EA5E9" fillOpacity="0.8" />
        <text x="150" y="45" fontFamily="Arial" fontSize="14" fontWeight="bold" fill="white" textAnchor="middle">
          F
        </text>
        <circle cx="200" cy="40" r="15" fill="#F59E0B" fillOpacity="0.8" />
        <text x="200" y="45" fontFamily="Arial" fontSize="14" fontWeight="bold" fill="white" textAnchor="middle">
          L
        </text>
        <circle cx="250" cy="40" r="15" fill="#10B981" fillOpacity="0.8" />
        <text x="250" y="45" fontFamily="Arial" fontSize="14" fontWeight="bold" fill="white" textAnchor="middle">
          E
        </text>
      </g>
      {/* Filtered Output */}
      <g transform="translate(850, 200)">
        <rect x="0" y="0" width="200" height="200" rx="8" fill="#EA3A70" fillOpacity="0.2" stroke="#EA3A70" strokeWidth="2" />
        <text x="100" y="30" fontFamily="Arial" fontSize="16" fontWeight="bold" fill="#EA3A70" textAnchor="middle">
          High Priority
        </text>
        <text x="100" y="50" fontFamily="Arial" fontSize="12" fill="#EA3A70" textAnchor="middle">
          Regulatory Communications
        </text>
        <rect x="20" y="70" width="160" height="30" rx="4" fill="#EA3A70" fillOpacity="0.8" />
        <text x="100" y="90" fontFamily="Arial" fontSize="12" fill="white" textAnchor="middle">
          Tax Authority Notice
        </text>
        <rect x="20" y="110" width="160" height="30" rx="4" fill="#6B46C1" fillOpacity="0.8" />
        <text x="100" y="130" fontFamily="Arial" fontSize="12" fill="white" textAnchor="middle">
          Chamber of Commerce
        </text>
        <rect x="20" y="150" width="160" height="30" rx="4" fill="#0EA5E9" fillOpacity="0.8" />
        <text x="100" y="170" fontFamily="Arial" fontSize="12" fill="white" textAnchor="middle">
          Financial Regulator
        </text>
        <rect x="0" y="220" width="200" height="180" rx="8" fill="#2D2755" />
        <text x="100" y="250" fontFamily="Arial" fontSize="16" fontWeight="bold" fill="white" textAnchor="middle">
          Standard
        </text>
        <text x="100" y="270" fontFamily="Arial" fontSize="12" fill="white" textAnchor="middle">
          Non-Regulatory Communications
        </text>
        <rect x="20" y="290" width="160" height="30" rx="4" fill="#2D2755" fillOpacity="0.8" stroke="white" strokeWidth="1" />
        <text x="100" y="310" fontFamily="Arial" fontSize="12" fill="white" textAnchor="middle">
          Client Email
        </text>
        <rect x="20" y="330" width="160" height="30" rx="4" fill="#2D2755" fillOpacity="0.8" stroke="white" strokeWidth="1" />
        <text x="100" y="350" fontFamily="Arial" fontSize="12" fill="white" textAnchor="middle">
          Vendor Invoice
        </text>
      </g>
      {/* Connection Lines */}
      {/* Regulatory Connections */}
      <path d="M350 260 C400 260, 450 300, 450 300" stroke="#EA3A70" strokeWidth="2" />
      <path d="M350 310 C400 310, 450 320, 450 320" stroke="#6B46C1" strokeWidth="2" />
      <path d="M350 360 C400 360, 450 340, 450 340" stroke="#0EA5E9" strokeWidth="2" />
      {/* Non-Regulatory Connections */}
      <path d="M350 420 C500 420, 650 400, 850 420" stroke="white" strokeWidth="1" strokeDasharray="4 4" />
      <path d="M350 470 C500 470, 650 450, 850 460" stroke="white" strokeWidth="1" strokeDasharray="4 4" />
      {/* Output Connections */}
      <path d="M650 300 C700 300, 750 260, 850 260" stroke="#EA3A70" strokeWidth="2" />
      <path d="M650 320 C700 320, 750 290, 850 290" stroke="#6B46C1" strokeWidth="2" />
      <path d="M650 340 C700 340, 750 320, 850 320" stroke="#0EA5E9" strokeWidth="2" />
      {/* Legend */}
      <rect x="300" y="650" width="600" height="100" rx="8" fill="#2D2755" fillOpacity="0.7" />
      <circle cx="340" cy="680" r="8" fill="#EA3A70" />
      <text x="360" y="685" fontFamily="Arial" fontSize="14" fill="white">
        Tax Authority
      </text>
      <circle cx="340" cy="710" r="8" fill="#6B46C1" />
      <text x="360" y="715" fontFamily="Arial" fontSize="14" fill="white">
        Chamber of Commerce
      </text>
      <circle cx="520" cy="680" r="8" fill="#0EA5E9" />
      <text x="540" y="685" fontFamily="Arial" fontSize="14" fill="white">
        Financial Regulator
      </text>
      <circle cx="520" cy="710" r="8" fill="#F59E0B" />
      <text x="540" y="715" fontFamily="Arial" fontSize="14" fill="white">
        Legal Authority
      </text>
      <circle cx="700" cy="680" r="8" fill="#10B981" />
      <text x="720" y="685" fontFamily="Arial" fontSize="14" fill="white">
        Environmental Agency
      </text>
      <circle cx="700" cy="710" r="8" fill="#2D2755" stroke="white" strokeWidth="1" />
      <text x="720" y="715" fontFamily="Arial" fontSize="14" fill="white">
        Non-Regulatory
      </text>
    </svg>;
}