import React from 'react';
export function PriorityRoutingVisual() {
  return <svg width="1200" height="800" viewBox="0 0 1200 800" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Background */}
      <rect width="1200" height="800" rx="12" fill="#1B1537" />
      {/* Decorative elements */}
      <circle cx="600" cy="400" r="350" fill="#2D2755" fillOpacity="0.3" />
      <circle cx="600" cy="400" r="250" fill="#4A2D80" fillOpacity="0.2" />
      {/* Title */}
      <text x="600" y="100" fontFamily="Arial" fontSize="28" fontWeight="bold" fill="white" textAnchor="middle">
        Intelligent Priority Routing System
      </text>
      <text x="600" y="140" fontFamily="Arial" fontSize="18" fill="#B794F4" textAnchor="middle">
        Automated routing of critical communications based on context and
        priority
      </text>
      {/* Main Visualization */}
      {/* Incoming Documents */}
      <g transform="translate(150, 250)">
        <rect x="0" y="0" width="200" height="300" rx="8" fill="#2D2755" />
        <text x="100" y="40" fontFamily="Arial" fontSize="18" fontWeight="600" fill="white" textAnchor="middle">
          Incoming
        </text>
        <text x="100" y="65" fontFamily="Arial" fontSize="18" fontWeight="600" fill="white" textAnchor="middle">
          Communications
        </text>
        {/* Document icons */}
        <rect x="40" y="100" width="120" height="30" rx="4" fill="#EA3A70" />
        <text x="100" y="120" fontFamily="Arial" fontSize="14" fill="white" textAnchor="middle">
          Tax Notice
        </text>
        <rect x="40" y="150" width="120" height="30" rx="4" fill="#6B46C1" />
        <text x="100" y="170" fontFamily="Arial" fontSize="14" fill="white" textAnchor="middle">
          Client Request
        </text>
        <rect x="40" y="200" width="120" height="30" rx="4" fill="#0EA5E9" />
        <text x="100" y="220" fontFamily="Arial" fontSize="14" fill="white" textAnchor="middle">
          Bank Statement
        </text>
        <rect x="40" y="250" width="120" height="30" rx="4" fill="#10B981" />
        <text x="100" y="270" fontFamily="Arial" fontSize="14" fill="white" textAnchor="middle">
          Newsletter
        </text>
      </g>
      {/* AI Processing Center */}
      <g transform="translate(450, 250)">
        <circle cx="150" cy="150" r="120" fill="#4A2D80" />
        <circle cx="150" cy="150" r="90" fill="#6B46C1" fillOpacity="0.7" />
        <circle cx="150" cy="150" r="60" fill="#EA3A70" fillOpacity="0.7" />
        <text x="150" y="130" fontFamily="Arial" fontSize="20" fontWeight="bold" fill="white" textAnchor="middle">
          AI
        </text>
        <text x="150" y="160" fontFamily="Arial" fontSize="20" fontWeight="bold" fill="white" textAnchor="middle">
          Priority
        </text>
        <text x="150" y="190" fontFamily="Arial" fontSize="20" fontWeight="bold" fill="white" textAnchor="middle">
          Routing
        </text>
        {/* Processing indicators */}
        <circle cx="150" cy="40" r="10" fill="white" fillOpacity="0.6" />
        <circle cx="100" cy="70" r="8" fill="white" fillOpacity="0.5" />
        <circle cx="70" cy="120" r="6" fill="white" fillOpacity="0.4" />
        <circle cx="200" cy="70" r="8" fill="white" fillOpacity="0.5" />
        <circle cx="230" cy="120" r="6" fill="white" fillOpacity="0.4" />
        <circle cx="150" cy="260" r="10" fill="white" fillOpacity="0.6" />
        <circle cx="70" cy="180" r="6" fill="white" fillOpacity="0.4" />
        <circle cx="230" cy="180" r="6" fill="white" fillOpacity="0.4" />
      </g>
      {/* Destination Channels */}
      <g transform="translate(850, 200)">
        <rect x="0" y="0" width="200" height="80" rx="8" fill="#EA3A70" />
        <text x="100" y="45" fontFamily="Arial" fontSize="18" fontWeight="600" fill="white" textAnchor="middle">
          Urgent Action
        </text>
        <rect x="0" y="100" width="200" height="80" rx="8" fill="#6B46C1" />
        <text x="100" y="145" fontFamily="Arial" fontSize="18" fontWeight="600" fill="white" textAnchor="middle">
          Client Services
        </text>
        <rect x="0" y="200" width="200" height="80" rx="8" fill="#0EA5E9" />
        <text x="100" y="245" fontFamily="Arial" fontSize="18" fontWeight="600" fill="white" textAnchor="middle">
          Financial Processing
        </text>
        <rect x="0" y="300" width="200" height="80" rx="8" fill="#10B981" />
        <text x="100" y="345" fontFamily="Arial" fontSize="18" fontWeight="600" fill="white" textAnchor="middle">
          Information
        </text>
      </g>
      {/* Connection Lines */}
      {/* From Incoming to AI */}
      <path d="M350 300 C400 300, 450 300, 450 400" stroke="#EA3A70" strokeWidth="3" />
      <path d="M350 350 C400 350, 450 350, 450 400" stroke="#6B46C1" strokeWidth="3" />
      <path d="M350 400 C400 400, 450 400, 450 400" stroke="#0EA5E9" strokeWidth="3" />
      <path d="M350 450 C400 450, 450 450, 450 400" stroke="#10B981" strokeWidth="3" />
      {/* From AI to Destinations */}
      <path d="M750 400 C800 400, 800 240, 850 240" stroke="#EA3A70" strokeWidth="3" />
      <path d="M750 400 C800 400, 800 340, 850 340" stroke="#6B46C1" strokeWidth="3" />
      <path d="M750 400 C800 400, 800 440, 850 440" stroke="#0EA5E9" strokeWidth="3" />
      <path d="M750 400 C800 400, 800 540, 850 540" stroke="#10B981" strokeWidth="3" />
      {/* Priority indicators */}
      <circle cx="400" cy="300" r="8" fill="#EA3A70" />
      <text x="400" y="300" fontFamily="Arial" fontSize="12" fontWeight="bold" fill="white" textAnchor="middle">
        1
      </text>
      <circle cx="400" cy="350" r="8" fill="#6B46C1" />
      <text x="400" y="350" fontFamily="Arial" fontSize="12" fontWeight="bold" fill="white" textAnchor="middle">
        2
      </text>
      <circle cx="400" cy="400" r="8" fill="#0EA5E9" />
      <text x="400" y="400" fontFamily="Arial" fontSize="12" fontWeight="bold" fill="white" textAnchor="middle">
        3
      </text>
      <circle cx="400" cy="450" r="8" fill="#10B981" />
      <text x="400" y="450" fontFamily="Arial" fontSize="12" fontWeight="bold" fill="white" textAnchor="middle">
        4
      </text>
      {/* Legend */}
      <rect x="300" y="650" width="600" height="100" rx="8" fill="#2D2755" fillOpacity="0.7" />
      <circle cx="340" cy="680" r="8" fill="#EA3A70" />
      <text x="360" y="685" fontFamily="Arial" fontSize="14" fill="white">
        Urgent (Tax, Regulatory)
      </text>
      <circle cx="340" cy="710" r="8" fill="#6B46C1" />
      <text x="360" y="715" fontFamily="Arial" fontSize="14" fill="white">
        High Priority (Client)
      </text>
      <circle cx="560" cy="680" r="8" fill="#0EA5E9" />
      <text x="580" y="685" fontFamily="Arial" fontSize="14" fill="white">
        Medium Priority (Financial)
      </text>
      <circle cx="560" cy="710" r="8" fill="#10B981" />
      <text x="580" y="715" fontFamily="Arial" fontSize="14" fill="white">
        Low Priority (Informational)
      </text>
      <text x="600" y="740" fontFamily="Arial" fontSize="12" fill="#B794F4" textAnchor="middle">
        AI analyzes content, sender, context, and urgency to route
        communications
      </text>
    </svg>;
}