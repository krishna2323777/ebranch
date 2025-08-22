import React from 'react';
export function MobileArchiveExperience() {
  return <svg width="800" height="1200" viewBox="0 0 800 1200" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Background */}
      <rect width="800" height="1200" rx="12" fill="#0A0826" />
      {/* Mobile phone outline */}
      <rect x="225" y="100" width="350" height="700" rx="30" fill="#1B1537" stroke="#4A2D80" strokeWidth="2" />
      <rect x="225" y="100" width="350" height="700" rx="30" fill="url(#phoneGradient)" fillOpacity="0.2" />
      {/* Phone details */}
      <rect x="300" y="110" width="200" height="20" rx="10" fill="#0A0826" />
      <circle cx="400" cy="750" r="30" fill="#0A0826" stroke="#4A2D80" strokeWidth="1" />
      {/* Screen content */}
      <rect x="245" y="140" width="310" height="580" rx="4" fill="#0A0826" />
      {/* App interface */}
      <rect x="245" y="140" width="310" height="60" rx="4" fill="#2D2755" />
      <text x="400" y="175" fill="#FFFFFF" fontSize="16" fontFamily="Arial" fontWeight="bold" textAnchor="middle">
        Contextual Archive
      </text>
      {/* Navigation tabs */}
      <rect x="245" y="660" width="310" height="60" rx="4" fill="#2D2755" />
      <g fill="#FFFFFF" fontFamily="Arial" fontSize="12" textAnchor="middle">
        <text x="285" y="695">
          Home
        </text>
        <text x="345" y="695">
          Search
        </text>
        <text x="400" y="695">
          Archive
        </text>
        <text x="455" y="695">
          Inbox
        </text>
        <text x="515" y="695">
          Profile
        </text>
      </g>
      {/* Document list */}
      <g>
        {/* Section header */}
        <rect x="255" y="210" width="290" height="30" rx="4" fill="#2D2755" />
        <text x="275" y="230" fill="#FFFFFF" fontSize="14" fontFamily="Arial" fontWeight="bold">
          Recent Documents
        </text>
        {/* Document items */}
        {Array.from({
        length: 5
      }).map((_, i) => <g key={`doc-${i}`} transform={`translate(255, ${250 + i * 70})`}>
            <rect width="290" height="60" rx="4" fill="#1B1537" />
            <rect x="10" y="10" width="40" height="40" rx="4" fill="#FFFFFF" />
            <rect x="15" y="15" width="30" height="4" rx="1" fill={i === 0 ? '#6366F1' : i === 1 ? '#EA3A70' : i === 2 ? '#10B981' : i === 3 ? '#F59E0B' : '#4A2D80'} />
            <rect x="15" y="23" width="30" height="4" rx="1" fill={i === 0 ? '#6366F1' : i === 1 ? '#EA3A70' : i === 2 ? '#10B981' : i === 3 ? '#F59E0B' : '#4A2D80'} />
            <rect x="15" y="31" width="20" height="4" rx="1" fill={i === 0 ? '#6366F1' : i === 1 ? '#EA3A70' : i === 2 ? '#10B981' : i === 3 ? '#F59E0B' : '#4A2D80'} />
            <text x="60" y="25" fill="#FFFFFF" fontSize="14" fontFamily="Arial" fontWeight="medium">
              {i === 0 ? 'Q2 Financial Report' : i === 1 ? 'Service Agreement' : i === 2 ? 'Employee Contract' : i === 3 ? 'VAT Return 2023' : 'Corporate Bylaws'}
            </text>
            <text x="60" y="45" fill="#FFFFFF" fontSize="12" fontFamily="Arial" opacity="0.6">
              {i === 0 ? 'Financial • 2 days ago' : i === 1 ? 'Legal • 1 week ago' : i === 2 ? 'HR • 2 weeks ago' : i === 3 ? 'Tax • 1 month ago' : 'Corporate • 2 months ago'}
            </text>
            <circle cx="270" cy="30" r="10" fill="#2D2755" />
            <path d="M265 30L270 35L275 30" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </g>)}
      </g>
      {/* Search bar */}
      <rect x="255" y="600" width="290" height="40" rx="20" fill="#1B1537" stroke="#4A2D80" strokeWidth="1" />
      <circle cx="275" cy="620" r="8" fill="none" stroke="#FFFFFF" strokeWidth="1.5" />
      <line x1="281" y1="626" x2="285" y2="630" stroke="#FFFFFF" strokeWidth="1.5" />
      <text x="295" y="625" fill="#FFFFFF" fontSize="12" fontFamily="Arial" opacity="0.5">
        Search archive...
      </text>
      {/* Abstract elements */}
      <g opacity="0.8">
        {/* Flowing data streams */}
        <path d="M100 300 Q 150 350, 200 300 T 300 300" stroke="#6366F1" strokeWidth="2" fill="none" />
        <path d="M100 350 Q 150 400, 200 350 T 300 350" stroke="#EA3A70" strokeWidth="2" fill="none" />
        <path d="M100 400 Q 150 450, 200 400 T 300 400" stroke="#10B981" strokeWidth="2" fill="none" />
        <path d="M500 300 Q 550 350, 600 300 T 700 300" stroke="#6366F1" strokeWidth="2" fill="none" />
        <path d="M500 350 Q 550 400, 600 350 T 700 350" stroke="#EA3A70" strokeWidth="2" fill="none" />
        <path d="M500 400 Q 550 450, 600 400 T 700 400" stroke="#10B981" strokeWidth="2" fill="none" />
        {/* Document flow particles */}
        <circle cx="150" cy="300" r="4" fill="#6366F1" />
        <circle cx="250" cy="300" r="4" fill="#6366F1" />
        <circle cx="150" cy="350" r="4" fill="#EA3A70" />
        <circle cx="250" cy="350" r="4" fill="#EA3A70" />
        <circle cx="150" cy="400" r="4" fill="#10B981" />
        <circle cx="250" cy="400" r="4" fill="#10B981" />
        <circle cx="550" cy="300" r="4" fill="#6366F1" />
        <circle cx="650" cy="300" r="4" fill="#6366F1" />
        <circle cx="550" cy="350" r="4" fill="#EA3A70" />
        <circle cx="650" cy="350" r="4" fill="#EA3A70" />
        <circle cx="550" cy="400" r="4" fill="#10B981" />
        <circle cx="650" cy="400" r="4" fill="#10B981" />
      </g>
      {/* Connection lines to phone */}
      <path d="M300 300 C 250 300, 200 300, 150 300" stroke="#6366F1" strokeWidth="1" strokeDasharray="4 4" />
      <path d="M300 350 C 250 350, 200 350, 150 350" stroke="#EA3A70" strokeWidth="1" strokeDasharray="4 4" />
      <path d="M300 400 C 250 400, 200 400, 150 400" stroke="#10B981" strokeWidth="1" strokeDasharray="4 4" />
      <path d="M500 300 C 550 300, 600 300, 650 300" stroke="#6366F1" strokeWidth="1" strokeDasharray="4 4" />
      <path d="M500 350 C 550 350, 600 350, 650 350" stroke="#EA3A70" strokeWidth="1" strokeDasharray="4 4" />
      <path d="M500 400 C 550 400, 600 400, 650 400" stroke="#10B981" strokeWidth="1" strokeDasharray="4 4" />
      {/* Contextual connections */}
      <g opacity="0.15">
        <line x1="400" y1="140" x2="400" y2="100" stroke="#FFFFFF" strokeWidth="1" />
        <line x1="400" y1="720" x2="400" y2="760" stroke="#FFFFFF" strokeWidth="1" />
        <circle cx="400" cy="80" r="30" fill="none" stroke="#FFFFFF" strokeWidth="1" />
        <circle cx="400" cy="780" r="30" fill="none" stroke="#FFFFFF" strokeWidth="1" />
      </g>
      {/* Labels */}
      <g fill="#FFFFFF" fontFamily="Arial" fontWeight="bold" textAnchor="middle">
        <text x="400" y="900" fontSize="24">
          Mobile Archive Experience
        </text>
        <text x="400" y="930" fontSize="16" opacity="0.7">
          Access your documents on the go
        </text>
      </g>
      {/* Decorative elements */}
      <g opacity="0.2">
        <circle cx="150" cy="900" r="50" fill="#6366F1" />
        <circle cx="650" cy="900" r="50" fill="#EA3A70" />
        <circle cx="250" cy="1000" r="30" fill="#10B981" />
        <circle cx="550" cy="1000" r="30" fill="#F59E0B" />
      </g>
      {/* Gradients */}
      <defs>
        <linearGradient id="phoneGradient" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#6366F1" stopOpacity="0.2" />
          <stop offset="50%" stopColor="#EA3A70" stopOpacity="0.2" />
          <stop offset="100%" stopColor="#4A2D80" stopOpacity="0.2" />
        </linearGradient>
      </defs>
    </svg>;
}