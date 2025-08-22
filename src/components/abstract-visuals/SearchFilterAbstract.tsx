import React from 'react';
export function SearchFilterAbstract() {
  return <svg width="1200" height="800" viewBox="0 0 1200 800" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Background */}
      <rect width="1200" height="800" rx="12" fill="#0A0826" />
      <rect x="40" y="40" width="1120" height="720" rx="8" fill="#1B1537" />
      {/* Header */}
      <rect x="40" y="40" width="1120" height="60" rx="8" fill="#2D2755" />
      <text x="80" y="75" fill="#FFFFFF" fontSize="18" fontFamily="Arial" fontWeight="bold">
        Search & Filter
      </text>
      {/* Search bar */}
      <g transform="translate(400, 60)">
        <rect width="400" height="40" rx="20" fill="#0A0826" stroke="#4A2D80" strokeWidth="1" />
        <circle cx="20" cy="20" r="10" fill="none" stroke="#FFFFFF" strokeWidth="1.5" />
        <line x1="27" y1="27" x2="35" y2="35" stroke="#FFFFFF" strokeWidth="1.5" />
        <text x="50" y="25" fill="#FFFFFF" fontSize="14" fontFamily="Arial" opacity="0.5">
          Search documents...
        </text>
      </g>
      {/* Main content area */}
      <g>
        {/* Left sidebar - filters */}
        <rect x="60" y="120" width="240" height="620" rx="8" fill="#0A0826" />
        <text x="80" y="150" fill="#FFFFFF" fontSize="16" fontFamily="Arial" fontWeight="bold">
          Filter Documents
        </text>
        {/* Filter sections */}
        <g transform="translate(80, 170)">
          <text fill="#FFFFFF" fontSize="14" fontFamily="Arial" fontWeight="medium">
            Document Type
          </text>
          {['Financial', 'Legal', 'HR', 'Tax', 'Corporate'].map((type, i) => <g key={`type-${i}`} transform={`translate(0, ${i * 30 + 20})`}>
              <rect width="16" height="16" rx="3" fill={i === 0 ? '#6366F1' : i === 1 ? '#EA3A70' : i === 2 ? '#10B981' : i === 3 ? '#F59E0B' : '#4A2D80'} />
              <text x="26" y="12" fill="#FFFFFF" fontSize="12" fontFamily="Arial">
                {type}
              </text>
            </g>)}
        </g>
        <g transform="translate(80, 350)">
          <text fill="#FFFFFF" fontSize="14" fontFamily="Arial" fontWeight="medium">
            Date Range
          </text>
          <rect y="20" width="200" height="40" rx="4" fill="#2D2755" />
          <text x="100" y="45" fill="#FFFFFF" fontSize="12" fontFamily="Arial" textAnchor="middle">
            Last 12 months
          </text>
          <rect y="70" width="200" height="8" rx="4" fill="#1B1537" />
          <circle cx="50" cy="74" r="10" fill="#4A2D80" stroke="#FFFFFF" strokeWidth="1" />
          <circle cx="150" cy="74" r="10" fill="#4A2D80" stroke="#FFFFFF" strokeWidth="1" />
        </g>
        <g transform="translate(80, 450)">
          <text fill="#FFFFFF" fontSize="14" fontFamily="Arial" fontWeight="medium">
            Tags
          </text>
          <g transform="translate(0, 20)">
            <rect width="80" height="24" rx="12" fill="#6366F1" fillOpacity="0.2" stroke="#6366F1" strokeWidth="1" />
            <text x="40" y="16" fill="#FFFFFF" fontSize="12" fontFamily="Arial" textAnchor="middle">
              Reports
            </text>
          </g>
          <g transform="translate(90, 20)">
            <rect width="80" height="24" rx="12" fill="#EA3A70" fillOpacity="0.2" stroke="#EA3A70" strokeWidth="1" />
            <text x="40" y="16" fill="#FFFFFF" fontSize="12" fontFamily="Arial" textAnchor="middle">
              Contracts
            </text>
          </g>
          <g transform="translate(0, 50)">
            <rect width="80" height="24" rx="12" fill="#10B981" fillOpacity="0.2" stroke="#10B981" strokeWidth="1" />
            <text x="40" y="16" fill="#FFFFFF" fontSize="12" fontFamily="Arial" textAnchor="middle">
              Employees
            </text>
          </g>
          <g transform="translate(90, 50)">
            <rect width="80" height="24" rx="12" fill="#F59E0B" fillOpacity="0.2" stroke="#F59E0B" strokeWidth="1" />
            <text x="40" y="16" fill="#FFFFFF" fontSize="12" fontFamily="Arial" textAnchor="middle">
              VAT
            </text>
          </g>
        </g>
        <g transform="translate(80, 550)">
          <text fill="#FFFFFF" fontSize="14" fontFamily="Arial" fontWeight="medium">
            Status
          </text>
          {['Active', 'Archived', 'Draft', 'Expired'].map((status, i) => <g key={`status-${i}`} transform={`translate(0, ${i * 30 + 20})`}>
              <circle cx="8" cy="8" r="8" fill={i === 0 ? '#10B981' : i === 1 ? '#6366F1' : i === 2 ? '#F59E0B' : '#EA3A70'} />
              <text x="26" y="12" fill="#FFFFFF" fontSize="12" fontFamily="Arial">
                {status}
              </text>
            </g>)}
        </g>
        {/* Apply filters button */}
        <g transform="translate(80, 700)">
          <rect width="200" height="40" rx="4" fill="#EA3A70" />
          <text x="100" y="25" fill="#FFFFFF" fontSize="14" fontFamily="Arial" fontWeight="medium" textAnchor="middle">
            Apply Filters
          </text>
        </g>
      </g>
      {/* Right content area - search results */}
      <g transform="translate(320, 120)">
        {/* Results header */}
        <rect width="840" height="50" rx="8" fill="#2D2755" />
        <text x="20" y="30" fill="#FFFFFF" fontSize="14" fontFamily="Arial" fontWeight="medium">
          Search Results
        </text>
        <text x="820" y="30" fill="#FFFFFF" fontSize="14" fontFamily="Arial" textAnchor="end">
          24 documents
        </text>
        {/* Results grid */}
        <g>
          {Array.from({
          length: 3
        }).map((_, row) => Array.from({
          length: 3
        }).map((_, col) => {
          const index = row * 3 + col;
          return <g key={`result-${index}`} transform={`translate(${col * 280}, ${row * 180 + 70})`}>
                  <rect width="260" height="160" rx="8" fill="#0A0826" />
                  {/* Document preview */}
                  <rect x="20" y="20" width="80" height="100" rx="4" fill="#FFFFFF" />
                  <rect x="30" y="30" width="60" height="8" rx="2" fill={index % 5 === 0 ? '#6366F1' : index % 5 === 1 ? '#EA3A70' : index % 5 === 2 ? '#10B981' : index % 5 === 3 ? '#F59E0B' : '#4A2D80'} />
                  <rect x="30" y="45" width="60" height="8" rx="2" fill={index % 5 === 0 ? '#6366F1' : index % 5 === 1 ? '#EA3A70' : index % 5 === 2 ? '#10B981' : index % 5 === 3 ? '#F59E0B' : '#4A2D80'} />
                  <rect x="30" y="60" width="40" height="8" rx="2" fill={index % 5 === 0 ? '#6366F1' : index % 5 === 1 ? '#EA3A70' : index % 5 === 2 ? '#10B981' : index % 5 === 3 ? '#F59E0B' : '#4A2D80'} />
                  {/* Document info */}
                  <text x="120" y="30" fill="#FFFFFF" fontSize="14" fontFamily="Arial" fontWeight="medium">
                    {index % 9 === 0 ? 'Q1 Financial Report' : index % 9 === 1 ? 'Service Agreement' : index % 9 === 2 ? 'Employee Contract' : index % 9 === 3 ? 'VAT Return 2023' : index % 9 === 4 ? 'Corporate Bylaws' : index % 9 === 5 ? 'Q2 Financial Report' : index % 9 === 6 ? 'Partner Agreement' : index % 9 === 7 ? 'HR Policy Document' : 'Tax Compliance Report'}
                  </text>
                  <text x="120" y="50" fill="#FFFFFF" fontSize="12" fontFamily="Arial" opacity="0.6">
                    {index % 5 === 0 ? 'Financial • 2023-03-15' : index % 5 === 1 ? 'Legal • 2023-05-22' : index % 5 === 2 ? 'HR • 2023-07-10' : index % 5 === 3 ? 'Tax • 2023-09-30' : 'Corporate • 2023-11-15'}
                  </text>
                  {/* Tags */}
                  <g transform="translate(120, 60)">
                    <rect width="60" height="20" rx="10" fill={index % 5 === 0 ? '#6366F1' : index % 5 === 1 ? '#EA3A70' : index % 5 === 2 ? '#10B981' : index % 5 === 3 ? '#F59E0B' : '#4A2D80'} fillOpacity="0.2" />
                    <text x="30" y="14" fill="#FFFFFF" fontSize="10" fontFamily="Arial" textAnchor="middle">
                      {index % 5 === 0 ? 'Reports' : index % 5 === 1 ? 'Contracts' : index % 5 === 2 ? 'Employees' : index % 5 === 3 ? 'VAT' : 'Corporate'}
                    </text>
                  </g>
                  <g transform="translate(190, 60)">
                    <rect width="60" height="20" rx="10" fill="#2D2755" />
                    <text x="30" y="14" fill="#FFFFFF" fontSize="10" fontFamily="Arial" textAnchor="middle">
                      {index % 4 === 0 ? 'Active' : index % 4 === 1 ? 'Archived' : index % 4 === 2 ? 'Draft' : 'Expired'}
                    </text>
                  </g>
                  {/* Match highlights */}
                  <g transform="translate(120, 90)">
                    <text fill="#FFFFFF" fontSize="10" fontFamily="Arial" opacity="0.8">
                      Matches:
                    </text>
                    <text y="15" fill="#FFFFFF" fontSize="10" fontFamily="Arial">
                      • Content match: "
                      <tspan fill="#EA3A70">search term</tspan>"
                    </text>
                    <text y="30" fill="#FFFFFF" fontSize="10" fontFamily="Arial">
                      • Metadata match: document properties
                    </text>
                  </g>
                  {/* Action button */}
                  <g transform="translate(120, 130)">
                    <rect width="120" height="24" rx="4" fill="#2D2755" />
                    <text x="60" y="16" fill="#FFFFFF" fontSize="12" fontFamily="Arial" textAnchor="middle">
                      View Document
                    </text>
                  </g>
                </g>;
        }))}
        </g>
        {/* Pagination */}
        <g transform="translate(320, 620)">
          <rect width="200" height="40" rx="4" fill="#2D2755" />
          <text x="100" y="25" fill="#FFFFFF" fontSize="14" fontFamily="Arial" textAnchor="middle">
            Page 1 of 3
          </text>
          <circle cx="50" cy="20" r="15" fill="#1B1537" stroke="#4A2D80" strokeWidth="1" />
          <path d="M55 20L45 20M45 20L50 15M45 20L50 25" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="150" cy="20" r="15" fill="#1B1537" stroke="#4A2D80" strokeWidth="1" />
          <path d="M145 20L155 20M155 20L150 15M155 20L150 25" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </g>
      {/* Search visualization elements */}
      <g opacity="0.2">
        {/* Animated search waves */}
        <circle cx="400" cy="80" r="100" stroke="#6366F1" strokeWidth="1" strokeDasharray="4 4" fill="none" />
        <circle cx="400" cy="80" r="150" stroke="#EA3A70" strokeWidth="1" strokeDasharray="4 4" fill="none" />
        <circle cx="400" cy="80" r="200" stroke="#10B981" strokeWidth="1" strokeDasharray="4 4" fill="none" />
        {/* Connection lines */}
        <line x1="400" y1="80" x2="500" y2="200" stroke="#6366F1" strokeWidth="1" />
        <line x1="400" y1="80" x2="700" y2="300" stroke="#EA3A70" strokeWidth="1" />
        <line x1="400" y1="80" x2="900" y2="400" stroke="#10B981" strokeWidth="1" />
        <line x1="400" y1="80" x2="500" y2="500" stroke="#F59E0B" strokeWidth="1" />
        <line x1="400" y1="80" x2="700" y2="600" stroke="#4A2D80" strokeWidth="1" />
      </g>
    </svg>;
}