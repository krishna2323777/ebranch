import React from 'react';
export function DocumentTimelineView() {
  return <svg width="1600" height="900" viewBox="0 0 1600 900" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Background */}
      <rect width="1600" height="900" rx="12" fill="#0A0826" />
      <rect x="40" y="40" width="1520" height="820" rx="8" fill="#1B1537" />
      {/* Header */}
      <rect x="40" y="40" width="1520" height="60" rx="8" fill="#2D2755" />
      <text x="80" y="75" fill="#FFFFFF" fontSize="18" fontFamily="Arial" fontWeight="bold">
        Document Timeline View
      </text>
      {/* Main timeline track */}
      <line x1="100" y1="450" x2="1500" y2="450" stroke="#4A2D80" strokeWidth="4" />
      {/* Timeline markers */}
      {Array.from({
      length: 15
    }).map((_, i) => <g key={`marker-${i}`} transform={`translate(${100 + i * 100}, 450)`}>
          <line y1="0" y2="10" stroke="#4A2D80" strokeWidth="2" />
          <text y="30" fill="#FFFFFF" fontSize="12" fontFamily="Arial" textAnchor="middle" opacity="0.7">
            {new Date(2023, 0, 1 + i * 30).toLocaleDateString('en-US', {
          month: 'short',
          day: 'numeric'
        })}
          </text>
        </g>)}
      {/* Year markers */}
      <g transform="translate(100, 450)">
        <line y1="-20" y2="20" stroke="#EA3A70" strokeWidth="2" />
        <text y="-30" fill="#FFFFFF" fontSize="14" fontFamily="Arial" fontWeight="bold" textAnchor="middle">
          2023
        </text>
      </g>
      <g transform="translate(1200, 450)">
        <line y1="-20" y2="20" stroke="#EA3A70" strokeWidth="2" />
        <text y="-30" fill="#FFFFFF" fontSize="14" fontFamily="Arial" fontWeight="bold" textAnchor="middle">
          2024
        </text>
      </g>
      {/* Document nodes */}
      {/* Financial documents (top) */}
      <g transform="translate(200, 300)">
        <line x1="0" y1="0" x2="0" y2="150" stroke="#6366F1" strokeWidth="2" strokeDasharray="4 4" />
        <circle r="20" fill="#6366F1" />
        <rect x="-40" y="-120" width="80" height="100" rx="4" fill="#1B1537" stroke="#6366F1" strokeWidth="1" />
        <rect x="-30" y="-110" width="60" height="80" rx="2" fill="#FFFFFF" />
        <rect x="-25" y="-100" width="50" height="6" rx="1" fill="#6366F1" />
        <rect x="-25" y="-90" width="50" height="6" rx="1" fill="#6366F1" />
        <rect x="-25" y="-80" width="30" height="6" rx="1" fill="#6366F1" />
        <text y="-130" fill="#FFFFFF" fontSize="12" fontFamily="Arial" textAnchor="middle">
          Q1 Financial Report
        </text>
      </g>
      <g transform="translate(500, 250)">
        <line x1="0" y1="0" x2="0" y2="200" stroke="#6366F1" strokeWidth="2" strokeDasharray="4 4" />
        <circle r="20" fill="#6366F1" />
        <rect x="-40" y="-120" width="80" height="100" rx="4" fill="#1B1537" stroke="#6366F1" strokeWidth="1" />
        <rect x="-30" y="-110" width="60" height="80" rx="2" fill="#FFFFFF" />
        <rect x="-25" y="-100" width="50" height="6" rx="1" fill="#6366F1" />
        <rect x="-25" y="-90" width="50" height="6" rx="1" fill="#6366F1" />
        <rect x="-25" y="-80" width="30" height="6" rx="1" fill="#6366F1" />
        <text y="-130" fill="#FFFFFF" fontSize="12" fontFamily="Arial" textAnchor="middle">
          Q2 Financial Report
        </text>
      </g>
      <g transform="translate(800, 280)">
        <line x1="0" y1="0" x2="0" y2="170" stroke="#6366F1" strokeWidth="2" strokeDasharray="4 4" />
        <circle r="20" fill="#6366F1" />
        <rect x="-40" y="-120" width="80" height="100" rx="4" fill="#1B1537" stroke="#6366F1" strokeWidth="1" />
        <rect x="-30" y="-110" width="60" height="80" rx="2" fill="#FFFFFF" />
        <rect x="-25" y="-100" width="50" height="6" rx="1" fill="#6366F1" />
        <rect x="-25" y="-90" width="50" height="6" rx="1" fill="#6366F1" />
        <rect x="-25" y="-80" width="30" height="6" rx="1" fill="#6366F1" />
        <text y="-130" fill="#FFFFFF" fontSize="12" fontFamily="Arial" textAnchor="middle">
          Q3 Financial Report
        </text>
      </g>
      <g transform="translate(1100, 230)">
        <line x1="0" y1="0" x2="0" y2="220" stroke="#6366F1" strokeWidth="2" strokeDasharray="4 4" />
        <circle r="20" fill="#6366F1" />
        <rect x="-40" y="-120" width="80" height="100" rx="4" fill="#1B1537" stroke="#6366F1" strokeWidth="1" />
        <rect x="-30" y="-110" width="60" height="80" rx="2" fill="#FFFFFF" />
        <rect x="-25" y="-100" width="50" height="6" rx="1" fill="#6366F1" />
        <rect x="-25" y="-90" width="50" height="6" rx="1" fill="#6366F1" />
        <rect x="-25" y="-80" width="30" height="6" rx="1" fill="#6366F1" />
        <text y="-130" fill="#FFFFFF" fontSize="12" fontFamily="Arial" textAnchor="middle">
          Q4 Financial Report
        </text>
      </g>
      <g transform="translate(1400, 270)">
        <line x1="0" y1="0" x2="0" y2="180" stroke="#6366F1" strokeWidth="2" strokeDasharray="4 4" />
        <circle r="20" fill="#6366F1" />
        <rect x="-40" y="-120" width="80" height="100" rx="4" fill="#1B1537" stroke="#6366F1" strokeWidth="1" />
        <rect x="-30" y="-110" width="60" height="80" rx="2" fill="#FFFFFF" />
        <rect x="-25" y="-100" width="50" height="6" rx="1" fill="#6366F1" />
        <rect x="-25" y="-90" width="50" height="6" rx="1" fill="#6366F1" />
        <rect x="-25" y="-80" width="30" height="6" rx="1" fill="#6366F1" />
        <text y="-130" fill="#FFFFFF" fontSize="12" fontFamily="Arial" textAnchor="middle">
          Q1 Financial Report
        </text>
      </g>
      {/* Legal documents (bottom) */}
      <g transform="translate(350, 600)">
        <line x1="0" y1="0" x2="0" y2="-150" stroke="#EA3A70" strokeWidth="2" strokeDasharray="4 4" />
        <circle r="20" fill="#EA3A70" />
        <rect x="-40" y="20" width="80" height="100" rx="4" fill="#1B1537" stroke="#EA3A70" strokeWidth="1" />
        <rect x="-30" y="30" width="60" height="80" rx="2" fill="#FFFFFF" />
        <rect x="-25" y="40" width="50" height="6" rx="1" fill="#EA3A70" />
        <rect x="-25" y="50" width="50" height="6" rx="1" fill="#EA3A70" />
        <rect x="-25" y="60" width="30" height="6" rx="1" fill="#EA3A70" />
        <text y="140" fill="#FFFFFF" fontSize="12" fontFamily="Arial" textAnchor="middle">
          Service Agreement
        </text>
      </g>
      <g transform="translate(650, 650)">
        <line x1="0" y1="0" x2="0" y2="-200" stroke="#EA3A70" strokeWidth="2" strokeDasharray="4 4" />
        <circle r="20" fill="#EA3A70" />
        <rect x="-40" y="20" width="80" height="100" rx="4" fill="#1B1537" stroke="#EA3A70" strokeWidth="1" />
        <rect x="-30" y="30" width="60" height="80" rx="2" fill="#FFFFFF" />
        <rect x="-25" y="40" width="50" height="6" rx="1" fill="#EA3A70" />
        <rect x="-25" y="50" width="50" height="6" rx="1" fill="#EA3A70" />
        <rect x="-25" y="60" width="30" height="6" rx="1" fill="#EA3A70" />
        <text y="140" fill="#FFFFFF" fontSize="12" fontFamily="Arial" textAnchor="middle">
          NDA Agreement
        </text>
      </g>
      <g transform="translate(950, 620)">
        <line x1="0" y1="0" x2="0" y2="-170" stroke="#EA3A70" strokeWidth="2" strokeDasharray="4 4" />
        <circle r="20" fill="#EA3A70" />
        <rect x="-40" y="20" width="80" height="100" rx="4" fill="#1B1537" stroke="#EA3A70" strokeWidth="1" />
        <rect x="-30" y="30" width="60" height="80" rx="2" fill="#FFFFFF" />
        <rect x="-25" y="40" width="50" height="6" rx="1" fill="#EA3A70" />
        <rect x="-25" y="50" width="50" height="6" rx="1" fill="#EA3A70" />
        <rect x="-25" y="60" width="30" height="6" rx="1" fill="#EA3A70" />
        <text y="140" fill="#FFFFFF" fontSize="12" fontFamily="Arial" textAnchor="middle">
          Contract Amendment
        </text>
      </g>
      <g transform="translate(1250, 580)">
        <line x1="0" y1="0" x2="0" y2="-130" stroke="#EA3A70" strokeWidth="2" strokeDasharray="4 4" />
        <circle r="20" fill="#EA3A70" />
        <rect x="-40" y="20" width="80" height="100" rx="4" fill="#1B1537" stroke="#EA3A70" strokeWidth="1" />
        <rect x="-30" y="30" width="60" height="80" rx="2" fill="#FFFFFF" />
        <rect x="-25" y="40" width="50" height="6" rx="1" fill="#EA3A70" />
        <rect x="-25" y="50" width="50" height="6" rx="1" fill="#EA3A70" />
        <rect x="-25" y="60" width="30" height="6" rx="1" fill="#EA3A70" />
        <text y="140" fill="#FFFFFF" fontSize="12" fontFamily="Arial" textAnchor="middle">
          Partner Agreement
        </text>
      </g>
      {/* Tax documents (middle) */}
      <g transform="translate(150, 450)">
        <circle r="15" fill="#F59E0B" />
      </g>
      <g transform="translate(450, 450)">
        <circle r="15" fill="#F59E0B" />
      </g>
      <g transform="translate(750, 450)">
        <circle r="15" fill="#F59E0B" />
      </g>
      <g transform="translate(1050, 450)">
        <circle r="15" fill="#F59E0B" />
      </g>
      <g transform="translate(1350, 450)">
        <circle r="15" fill="#F59E0B" />
      </g>
      {/* Timeline connections */}
      <path d="M200 300 Q 275 350, 350 450 Q 425 550, 500 250" stroke="#FFFFFF" strokeWidth="1" strokeOpacity="0.2" strokeDasharray="4 4" fill="none" />
      <path d="M500 250 Q 575 350, 650 450 Q 725 550, 800 280" stroke="#FFFFFF" strokeWidth="1" strokeOpacity="0.2" strokeDasharray="4 4" fill="none" />
      <path d="M800 280 Q 875 350, 950 450 Q 1025 550, 1100 230" stroke="#FFFFFF" strokeWidth="1" strokeOpacity="0.2" strokeDasharray="4 4" fill="none" />
      <path d="M1100 230 Q 1175 350, 1250 450 Q 1325 550, 1400 270" stroke="#FFFFFF" strokeWidth="1" strokeOpacity="0.2" strokeDasharray="4 4" fill="none" />
      <path d="M350 600 Q 425 500, 500 450 Q 575 400, 650 650" stroke="#FFFFFF" strokeWidth="1" strokeOpacity="0.2" strokeDasharray="4 4" fill="none" />
      <path d="M650 650 Q 725 500, 800 450 Q 875 400, 950 620" stroke="#FFFFFF" strokeWidth="1" strokeOpacity="0.2" strokeDasharray="4 4" fill="none" />
      <path d="M950 620 Q 1025 500, 1100 450 Q 1175 400, 1250 580" stroke="#FFFFFF" strokeWidth="1" strokeOpacity="0.2" strokeDasharray="4 4" fill="none" />
      {/* Category labels */}
      <g transform="translate(80, 250)">
        <rect width="160" height="30" rx="4" fill="#2D2755" />
        <text x="80" y="20" fill="#FFFFFF" fontSize="14" fontFamily="Arial" fontWeight="medium" textAnchor="middle">
          Financial Documents
        </text>
      </g>
      <g transform="translate(80, 450)">
        <rect width="160" height="30" rx="4" fill="#2D2755" />
        <text x="80" y="20" fill="#FFFFFF" fontSize="14" fontFamily="Arial" fontWeight="medium" textAnchor="middle">
          Tax Documents
        </text>
      </g>
      <g transform="translate(80, 650)">
        <rect width="160" height="30" rx="4" fill="#2D2755" />
        <text x="80" y="20" fill="#FFFFFF" fontSize="14" fontFamily="Arial" fontWeight="medium" textAnchor="middle">
          Legal Documents
        </text>
      </g>
      {/* Controls */}
      <g transform="translate(1300, 75)">
        <rect width="200" height="30" rx="15" fill="#1B1537" stroke="#4A2D80" strokeWidth="1" />
        <text x="100" y="20" fill="#FFFFFF" fontSize="12" fontFamily="Arial" textAnchor="middle">
          Filter by document type
        </text>
      </g>
      {/* Timeline zoom controls */}
      <g transform="translate(1300, 120)">
        <rect width="30" height="30" rx="4" fill="#2D2755" />
        <text x="15" y="20" fill="#FFFFFF" fontSize="16" fontFamily="Arial" fontWeight="bold" textAnchor="middle">
          -
        </text>
        <rect x="40" width="120" height="30" rx="4" fill="#1B1537" stroke="#4A2D80" strokeWidth="1" />
        <text x="100" y="20" fill="#FFFFFF" fontSize="12" fontFamily="Arial" textAnchor="middle">
          Timeline Zoom
        </text>
        <rect x="170" width="30" height="30" rx="4" fill="#2D2755" />
        <text x="185" y="20" fill="#FFFFFF" fontSize="16" fontFamily="Arial" fontWeight="bold" textAnchor="middle">
          +
        </text>
      </g>
    </svg>;
}