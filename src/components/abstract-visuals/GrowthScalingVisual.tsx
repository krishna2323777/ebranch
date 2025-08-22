import React from 'react';
export function GrowthScalingVisual() {
  return <svg width="1200" height="800" viewBox="0 0 1200 800" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Background */}
      <rect width="1200" height="800" rx="12" fill="#1B1537" />
      <circle cx="600" cy="400" r="350" fill="#2D2755" fillOpacity="0.3" />
      <circle cx="600" cy="400" r="250" fill="#4A2D80" fillOpacity="0.2" />
      {/* Title */}
      <text x="600" y="100" fontFamily="Arial" fontSize="28" fontWeight="bold" fill="white" textAnchor="middle">
        Growth Without Proportional Headcount
      </text>
      <text x="600" y="140" fontFamily="Arial" fontSize="18" fill="#B794F4" textAnchor="middle">
        Automation enables exponential scaling with fixed resources
      </text>
      {/* Traditional Growth Model - Left Side */}
      <g transform="translate(150, 200)">
        <rect x="0" y="0" width="350" height="450" rx="12" fill="#2D2755" fillOpacity="0.7" />
        <text x="175" y="40" fontFamily="Arial" fontSize="20" fontWeight="bold" fill="#EA3A70" textAnchor="middle">
          TRADITIONAL MODEL
        </text>
        <text x="175" y="70" fontFamily="Arial" fontSize="16" fill="white" textAnchor="middle">
          Linear Growth: Each new client = 0.2 FTE
        </text>
        {/* Growth Chart */}
        <line x1="50" y1="350" x2="300" y2="350" stroke="white" strokeWidth="2" />
        <line x1="50" y1="350" x2="50" y2="150" stroke="white" strokeWidth="2" />
        {/* X-axis labels */}
        <text x="50" y="370" fontFamily="Arial" fontSize="12" fill="white" textAnchor="middle">
          0
        </text>
        <text x="125" y="370" fontFamily="Arial" fontSize="12" fill="white" textAnchor="middle">
          50
        </text>
        <text x="200" y="370" fontFamily="Arial" fontSize="12" fill="white" textAnchor="middle">
          100
        </text>
        <text x="275" y="370" fontFamily="Arial" fontSize="12" fill="white" textAnchor="middle">
          150
        </text>
        <text x="175" y="390" fontFamily="Arial" fontSize="14" fill="white" textAnchor="middle">
          Number of Clients
        </text>
        {/* Y-axis labels */}
        <text x="40" y="350" fontFamily="Arial" fontSize="12" fill="white" textAnchor="end">
          0
        </text>
        <text x="40" y="300" fontFamily="Arial" fontSize="12" fill="white" textAnchor="end">
          10
        </text>
        <text x="40" y="250" fontFamily="Arial" fontSize="12" fill="white" textAnchor="end">
          20
        </text>
        <text x="40" y="200" fontFamily="Arial" fontSize="12" fill="white" textAnchor="end">
          30
        </text>
        <text x="40" y="150" fontFamily="Arial" fontSize="12" fill="white" textAnchor="end">
          40
        </text>
        <text x="30" y="250" fontFamily="Arial" fontSize="14" fill="white" textAnchor="middle" transform="rotate(-90, 30, 250)">
          Staff Headcount
        </text>
        {/* Linear Growth Line */}
        <path d="M50 350 L275 150" stroke="#EA3A70" strokeWidth="3" />
        {/* Data Points */}
        <circle cx="50" cy="350" r="5" fill="#EA3A70" />
        <circle cx="125" cy="300" r="5" fill="#EA3A70" />
        <circle cx="200" cy="250" r="5" fill="#EA3A70" />
        <circle cx="275" cy="200" r="5" fill="#EA3A70" />
        {/* People Icons at 150 clients */}
        <g transform="translate(275, 150)">
          <circle cx="0" cy="0" r="30" fill="#EA3A70" fillOpacity="0.3" />
          <text x="0" y="5" fontFamily="Arial" fontSize="14" fontWeight="bold" fill="white" textAnchor="middle">
            30
          </text>
          <text x="0" y="25" fontFamily="Arial" fontSize="12" fill="white" textAnchor="middle">
            Staff
          </text>
        </g>
        {/* Issues */}
        <text x="175" y="420" fontFamily="Arial" fontSize="16" fontWeight="bold" fill="white" textAnchor="middle">
          Key Limitations
        </text>
        <circle cx="80" cy="440" r="4" fill="#EA3A70" />
        <text x="90" y="445" fontFamily="Arial" fontSize="14" fill="white">
          Hiring bottlenecks
        </text>
        <circle cx="80" cy="465" r="4" fill="#EA3A70" />
        <text x="90" y="470" fontFamily="Arial" fontSize="14" fill="white">
          Training delays
        </text>
        <circle cx="80" cy="490" r="4" fill="#EA3A70" />
        <text x="90" y="495" fontFamily="Arial" fontSize="14" fill="white">
          Management complexity
        </text>
        <circle cx="80" cy="515" r="4" fill="#EA3A70" />
        <text x="90" y="520" fontFamily="Arial" fontSize="14" fill="white">
          High fixed costs
        </text>
      </g>
      {/* Automated Growth Model - Right Side */}
      <g transform="translate(700, 200)">
        <rect x="0" y="0" width="350" height="450" rx="12" fill="#2D2755" fillOpacity="0.7" />
        <text x="175" y="40" fontFamily="Arial" fontSize="20" fontWeight="bold" fill="#10B981" textAnchor="middle">
          AUTOMATED MODEL
        </text>
        <text x="175" y="70" fontFamily="Arial" fontSize="16" fill="white" textAnchor="middle">
          Exponential Growth: Add 50+ clients with same staff
        </text>
        {/* Growth Chart */}
        <line x1="50" y1="350" x2="300" y2="350" stroke="white" strokeWidth="2" />
        <line x1="50" y1="350" x2="50" y2="150" stroke="white" strokeWidth="2" />
        {/* X-axis labels */}
        <text x="50" y="370" fontFamily="Arial" fontSize="12" fill="white" textAnchor="middle">
          0
        </text>
        <text x="125" y="370" fontFamily="Arial" fontSize="12" fill="white" textAnchor="middle">
          50
        </text>
        <text x="200" y="370" fontFamily="Arial" fontSize="12" fill="white" textAnchor="middle">
          100
        </text>
        <text x="275" y="370" fontFamily="Arial" fontSize="12" fill="white" textAnchor="middle">
          150
        </text>
        <text x="175" y="390" fontFamily="Arial" fontSize="14" fill="white" textAnchor="middle">
          Number of Clients
        </text>
        {/* Y-axis labels */}
        <text x="40" y="350" fontFamily="Arial" fontSize="12" fill="white" textAnchor="end">
          0
        </text>
        <text x="40" y="300" fontFamily="Arial" fontSize="12" fill="white" textAnchor="end">
          10
        </text>
        <text x="40" y="250" fontFamily="Arial" fontSize="12" fill="white" textAnchor="end">
          20
        </text>
        <text x="40" y="200" fontFamily="Arial" fontSize="12" fill="white" textAnchor="end">
          30
        </text>
        <text x="40" y="150" fontFamily="Arial" fontSize="12" fill="white" textAnchor="end">
          40
        </text>
        <text x="30" y="250" fontFamily="Arial" fontSize="14" fill="white" textAnchor="middle" transform="rotate(-90, 30, 250)">
          Staff Headcount
        </text>
        {/* Flat Growth Line with slight curve at end */}
        <path d="M50 320 L125 320 L200 320 C225 320, 250 315, 275 310" stroke="#10B981" strokeWidth="3" />
        {/* Data Points */}
        <circle cx="50" cy="320" r="5" fill="#10B981" />
        <circle cx="125" cy="320" r="5" fill="#10B981" />
        <circle cx="200" cy="320" r="5" fill="#10B981" />
        <circle cx="275" cy="310" r="5" fill="#10B981" />
        {/* People Icons at 150 clients */}
        <g transform="translate(275, 270)">
          <circle cx="0" cy="0" r="30" fill="#10B981" fillOpacity="0.3" />
          <text x="0" y="5" fontFamily="Arial" fontSize="14" fontWeight="bold" fill="white" textAnchor="middle">
            12
          </text>
          <text x="0" y="25" fontFamily="Arial" fontSize="12" fill="white" textAnchor="middle">
            Staff
          </text>
        </g>
        {/* Benefits */}
        <text x="175" y="420" fontFamily="Arial" fontSize="16" fontWeight="bold" fill="white" textAnchor="middle">
          Key Benefits
        </text>
        <circle cx="80" cy="440" r="4" fill="#10B981" />
        <text x="90" y="445" fontFamily="Arial" fontSize="14" fill="white">
          Instant scalability
        </text>
        <circle cx="80" cy="465" r="4" fill="#10B981" />
        <text x="90" y="470" fontFamily="Arial" fontSize="14" fill="white">
          Higher profit margins
        </text>
        <circle cx="80" cy="490" r="4" fill="#10B981" />
        <text x="90" y="495" fontFamily="Arial" fontSize="14" fill="white">
          Faster client acquisition
        </text>
        <circle cx="80" cy="515" r="4" fill="#10B981" />
        <text x="90" y="520" fontFamily="Arial" fontSize="14" fill="white">
          Geographic expansion
        </text>
      </g>
      {/* Transformation Arrow */}
      <g transform="translate(550, 400)">
        <circle cx="50" cy="0" r="40" fill="#6B46C1" fillOpacity="0.2" />
        <circle cx="50" cy="0" r="30" fill="#6B46C1" fillOpacity="0.4" />
        <path d="M30 0 L70 0 M60 -10 L70 0 L60 10" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      {/* Results */}
      <rect x="300" y="680" width="600" height="80" rx="8" fill="#2D2755" fillOpacity="0.7" />
      <text x="600" y="710" fontFamily="Arial" fontSize="18" fontWeight="bold" fill="white" textAnchor="middle">
        RESULTS: 60% Less Staff, 3X More Clients
      </text>
      <text x="600" y="740" fontFamily="Arial" fontSize="16" fill="#10B981" textAnchor="middle">
        Expanded into 3 new markets with zero additional admin staff
      </text>
    </svg>;
}