import React from 'react';
export function BackOfficeTransformationVisual() {
  return <svg width="1200" height="800" viewBox="0 0 1200 800" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Background */}
      <rect width="1200" height="800" rx="12" fill="#1B1537" />
      <circle cx="600" cy="400" r="350" fill="#2D2755" fillOpacity="0.3" />
      <circle cx="600" cy="400" r="250" fill="#4A2D80" fillOpacity="0.2" />
      {/* Title */}
      <text x="600" y="100" fontFamily="Arial" fontSize="28" fontWeight="bold" fill="white" textAnchor="middle">
        Back Office Transformation
      </text>
      <text x="600" y="140" fontFamily="Arial" fontSize="18" fill="#B794F4" textAnchor="middle">
        From labor-intensive to automated efficiency
      </text>
      {/* Before Section - Traditional Model */}
      <g transform="translate(150, 200)">
        <rect x="0" y="0" width="350" height="450" rx="12" fill="#2D2755" fillOpacity="0.7" />
        <text x="175" y="40" fontFamily="Arial" fontSize="24" fontWeight="bold" fill="#EA3A70" textAnchor="middle">
          BEFORE
        </text>
        <text x="175" y="70" fontFamily="Arial" fontSize="16" fill="white" textAnchor="middle">
          Traditional Back Office
        </text>
        {/* People Icons */}
        <circle cx="60" cy="130" r="25" fill="#EA3A70" fillOpacity="0.8" />
        <circle cx="120" cy="130" r="25" fill="#EA3A70" fillOpacity="0.8" />
        <circle cx="180" cy="130" r="25" fill="#EA3A70" fillOpacity="0.8" />
        <circle cx="240" cy="130" r="25" fill="#EA3A70" fillOpacity="0.8" />
        <circle cx="300" cy="130" r="25" fill="#EA3A70" fillOpacity="0.8" />
        <circle cx="60" cy="220" r="25" fill="#EA3A70" fillOpacity="0.8" />
        <circle cx="120" cy="220" r="25" fill="#EA3A70" fillOpacity="0.8" />
        <circle cx="180" cy="220" r="25" fill="#EA3A70" fillOpacity="0.8" />
        <circle cx="240" cy="220" r="25" fill="#EA3A70" fillOpacity="0.8" />
        <circle cx="300" cy="220" r="25" fill="#EA3A70" fillOpacity="0.8" />
        {/* Person silhouettes */}
        <path d="M60 120 C60 120 50 125 50 130 C50 135 55 135 60 135 C65 135 70 135 70 130 C70 125 60 120 60 120 Z" fill="white" />
        <circle cx="60" cy="110" r="8" fill="white" />
        <path d="M120 120 C120 120 110 125 110 130 C110 135 115 135 120 135 C125 135 130 135 130 130 C130 125 120 120 120 120 Z" fill="white" />
        <circle cx="120" cy="110" r="8" fill="white" />
        <path d="M180 120 C180 120 170 125 170 130 C170 135 175 135 180 135 C185 135 190 135 190 130 C190 125 180 120 180 120 Z" fill="white" />
        <circle cx="180" cy="110" r="8" fill="white" />
        <path d="M240 120 C240 120 230 125 230 130 C230 135 235 135 240 135 C245 135 250 135 250 130 C250 125 240 120 240 120 Z" fill="white" />
        <circle cx="240" cy="110" r="8" fill="white" />
        <path d="M300 120 C300 120 290 125 290 130 C290 135 295 135 300 135 C305 135 310 135 310 130 C310 125 300 120 300 120 Z" fill="white" />
        <circle cx="300" cy="110" r="8" fill="white" />
        <path d="M60 210 C60 210 50 215 50 220 C50 225 55 225 60 225 C65 225 70 225 70 220 C70 215 60 210 60 210 Z" fill="white" />
        <circle cx="60" cy="200" r="8" fill="white" />
        <path d="M120 210 C120 210 110 215 110 220 C110 225 115 225 120 225 C125 225 130 225 130 220 C130 215 120 210 120 210 Z" fill="white" />
        <circle cx="120" cy="200" r="8" fill="white" />
        <path d="M180 210 C180 210 170 215 170 220 C170 225 175 225 180 225 C185 225 190 225 190 220 C190 215 180 210 180 210 Z" fill="white" />
        <circle cx="180" cy="200" r="8" fill="white" />
        <path d="M240 210 C240 210 230 215 230 220 C230 225 235 225 240 225 C245 225 250 225 250 220 C250 215 240 210 240 210 Z" fill="white" />
        <circle cx="240" cy="200" r="8" fill="white" />
        <path d="M300 210 C300 210 290 215 290 220 C290 225 295 225 300 225 C305 225 310 225 310 220 C310 215 300 210 300 210 Z" fill="white" />
        <circle cx="300" cy="200" r="8" fill="white" />
        {/* Documents/Paper */}
        <rect x="50" y="280" width="250" height="30" rx="4" fill="white" fillOpacity="0.2" />
        <rect x="50" y="320" width="250" height="30" rx="4" fill="white" fillOpacity="0.2" />
        <rect x="50" y="360" width="250" height="30" rx="4" fill="white" fillOpacity="0.2" />
        <rect x="50" y="400" width="250" height="30" rx="4" fill="white" fillOpacity="0.2" />
        {/* Metrics */}
        <text x="175" y="290" fontFamily="Arial" fontSize="14" fill="white" textAnchor="middle">
          Document Processing: 7-10 days
        </text>
        <text x="175" y="330" fontFamily="Arial" fontSize="14" fill="white" textAnchor="middle">
          Monthly Close: 12 days
        </text>
        <text x="175" y="370" fontFamily="Arial" fontSize="14" fill="white" textAnchor="middle">
          Client Satisfaction: 62%
        </text>
        <text x="175" y="410" fontFamily="Arial" fontSize="14" fill="white" textAnchor="middle">
          Error Rate: High
        </text>
      </g>
      {/* After Section - Automated Model */}
      <g transform="translate(700, 200)">
        <rect x="0" y="0" width="350" height="450" rx="12" fill="#2D2755" fillOpacity="0.7" />
        <text x="175" y="40" fontFamily="Arial" fontSize="24" fontWeight="bold" fill="#10B981" textAnchor="middle">
          AFTER
        </text>
        <text x="175" y="70" fontFamily="Arial" fontSize="16" fill="white" textAnchor="middle">
          Automated Back Office
        </text>
        {/* People Icons - Fewer */}
        <circle cx="120" cy="130" r="25" fill="#10B981" fillOpacity="0.8" />
        <circle cx="240" cy="130" r="25" fill="#10B981" fillOpacity="0.8" />
        <circle cx="180" cy="220" r="25" fill="#10B981" fillOpacity="0.8" />
        {/* Person silhouettes */}
        <path d="M120 120 C120 120 110 125 110 130 C110 135 115 135 120 135 C125 135 130 135 130 130 C130 125 120 120 120 120 Z" fill="white" />
        <circle cx="120" cy="110" r="8" fill="white" />
        <path d="M240 120 C240 120 230 125 230 130 C230 135 235 135 240 135 C245 135 250 135 250 130 C250 125 240 120 240 120 Z" fill="white" />
        <circle cx="240" cy="110" r="8" fill="white" />
        <path d="M180 210 C180 210 170 215 170 220 C170 225 175 225 180 225 C185 225 190 225 190 220 C190 215 180 210 180 210 Z" fill="white" />
        <circle cx="180" cy="200" r="8" fill="white" />
        {/* System Icons */}
        <rect x="50" y="280" width="250" height="80" rx="8" fill="#6B46C1" fillOpacity="0.5" />
        <text x="175" y="320" fontFamily="Arial" fontSize="16" fontWeight="bold" fill="white" textAnchor="middle">
          Automated Systems
        </text>
        {/* Connected dots in system */}
        <circle cx="80" cy="320" r="4" fill="white" />
        <circle cx="120" cy="300" r="4" fill="white" />
        <circle cx="160" cy="340" r="4" fill="white" />
        <circle cx="200" cy="310" r="4" fill="white" />
        <circle cx="240" cy="330" r="4" fill="white" />
        <circle cx="270" cy="320" r="4" fill="white" />
        <line x1="80" y1="320" x2="120" y2="300" stroke="white" strokeWidth="1" />
        <line x1="120" y1="300" x2="160" y2="340" stroke="white" strokeWidth="1" />
        <line x1="160" y1="340" x2="200" y2="310" stroke="white" strokeWidth="1" />
        <line x1="200" y1="310" x2="240" y2="330" stroke="white" strokeWidth="1" />
        <line x1="240" y1="330" x2="270" y2="320" stroke="white" strokeWidth="1" />
        {/* Metrics */}
        <text x="175" y="380" fontFamily="Arial" fontSize="14" fill="white" textAnchor="middle">
          Document Processing: &lt;2 hours
        </text>
        <text x="175" y="400" fontFamily="Arial" fontSize="14" fill="white" textAnchor="middle">
          Monthly Close: 2.5 days
        </text>
        <text x="175" y="420" fontFamily="Arial" fontSize="14" fill="white" textAnchor="middle">
          Client Satisfaction: 91%
        </text>
        <text x="175" y="440" fontFamily="Arial" fontSize="14" fill="white" textAnchor="middle">
          Error Rate: Minimal
        </text>
      </g>
      {/* Transformation Arrow */}
      <g transform="translate(550, 400)">
        <circle cx="50" cy="0" r="40" fill="#EA3A70" fillOpacity="0.2" />
        <circle cx="50" cy="0" r="30" fill="#EA3A70" fillOpacity="0.4" />
        <path d="M30 0 L70 0 M60 -10 L70 0 L60 10" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      {/* Results */}
      <rect x="300" y="680" width="600" height="80" rx="8" fill="#2D2755" fillOpacity="0.7" />
      <text x="600" y="710" fontFamily="Arial" fontSize="18" fontWeight="bold" fill="white" textAnchor="middle">
        RESULTS: 60% Reduction in Back-Office Headcount
      </text>
      <text x="600" y="740" fontFamily="Arial" fontSize="16" fill="#10B981" textAnchor="middle">
        178% ROI in First Year • €580,000 in Cost Savings & New Revenue
      </text>
    </svg>;
}