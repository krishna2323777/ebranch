import React from 'react';
export function DocumentContextZoom() {
  return <svg width="1200" height="800" viewBox="0 0 1200 800" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Background */}
      <rect width="1200" height="800" rx="12" fill="#0A0826" />
      <rect x="40" y="40" width="1120" height="720" rx="8" fill="#1B1537" />
      {/* Main document in focus */}
      <g transform="translate(600, 400)">
        <circle r="120" fill="#2D2755" fillOpacity="0.7" />
        <circle r="100" fill="#4A2D80" fillOpacity="0.5" />
        {/* Document icon */}
        <rect x="-40" y="-50" width="80" height="100" rx="4" fill="#FFFFFF" />
        <rect x="-30" y="-40" width="60" height="8" rx="2" fill="#EA3A70" />
        <rect x="-30" y="-25" width="60" height="8" rx="2" fill="#EA3A70" />
        <rect x="-30" y="-10" width="60" height="8" rx="2" fill="#EA3A70" />
        <rect x="-30" y="5" width="60" height="8" rx="2" fill="#EA3A70" />
        <rect x="-30" y="20" width="40" height="8" rx="2" fill="#EA3A70" />
        <text y="70" fill="#FFFFFF" fontSize="14" fontFamily="Arial" fontWeight="bold" textAnchor="middle">
          Service Agreement
        </text>
      </g>
      {/* Metadata nodes - first level */}
      <g>
        {/* Creator */}
        <g transform="translate(400, 200)">
          <circle r="60" fill="#6366F1" fillOpacity="0.3" />
          <circle r="40" fill="#6366F1" fillOpacity="0.5" />
          <text y="-10" fill="#FFFFFF" fontSize="12" fontFamily="Arial" fontWeight="bold" textAnchor="middle">
            Created By
          </text>
          <text y="10" fill="#FFFFFF" fontSize="12" fontFamily="Arial" textAnchor="middle">
            John Smith
          </text>
          <line x1="50" y1="30" x2="150" y2="150" stroke="#6366F1" strokeWidth="2" />
        </g>
        {/* Date */}
        <g transform="translate(800, 200)">
          <circle r="60" fill="#10B981" fillOpacity="0.3" />
          <circle r="40" fill="#10B981" fillOpacity="0.5" />
          <text y="-10" fill="#FFFFFF" fontSize="12" fontFamily="Arial" fontWeight="bold" textAnchor="middle">
            Date Created
          </text>
          <text y="10" fill="#FFFFFF" fontSize="12" fontFamily="Arial" textAnchor="middle">
            2023-06-15
          </text>
          <line x1="-50" y1="30" x2="-150" y2="150" stroke="#10B981" strokeWidth="2" />
        </g>
        {/* Version */}
        <g transform="translate(400, 600)">
          <circle r="60" fill="#F59E0B" fillOpacity="0.3" />
          <circle r="40" fill="#F59E0B" fillOpacity="0.5" />
          <text y="-10" fill="#FFFFFF" fontSize="12" fontFamily="Arial" fontWeight="bold" textAnchor="middle">
            Version
          </text>
          <text y="10" fill="#FFFFFF" fontSize="12" fontFamily="Arial" textAnchor="middle">
            2.3
          </text>
          <line x1="50" y1="-30" x2="150" y2="-150" stroke="#F59E0B" strokeWidth="2" />
        </g>
        {/* Status */}
        <g transform="translate(800, 600)">
          <circle r="60" fill="#EA3A70" fillOpacity="0.3" />
          <circle r="40" fill="#EA3A70" fillOpacity="0.5" />
          <text y="-10" fill="#FFFFFF" fontSize="12" fontFamily="Arial" fontWeight="bold" textAnchor="middle">
            Status
          </text>
          <text y="10" fill="#FFFFFF" fontSize="12" fontFamily="Arial" textAnchor="middle">
            Active
          </text>
          <line x1="-50" y1="-30" x2="-150" y2="-150" stroke="#EA3A70" strokeWidth="2" />
        </g>
      </g>
      {/* Metadata nodes - second level */}
      <g>
        {/* Department */}
        <g transform="translate(250, 100)">
          <circle r="40" fill="#6366F1" fillOpacity="0.2" />
          <circle r="30" fill="#6366F1" fillOpacity="0.3" />
          <text fill="#FFFFFF" fontSize="10" fontFamily="Arial" fontWeight="bold" textAnchor="middle">
            Department
          </text>
          <text y="15" fill="#FFFFFF" fontSize="10" fontFamily="Arial" textAnchor="middle">
            Legal
          </text>
          <line x1="30" y1="30" x2="120" y2="80" stroke="#6366F1" strokeWidth="1" strokeOpacity="0.6" />
        </g>
        {/* Role */}
        <g transform="translate(350, 80)">
          <circle r="30" fill="#6366F1" fillOpacity="0.2" />
          <circle r="20" fill="#6366F1" fillOpacity="0.3" />
          <text fill="#FFFFFF" fontSize="8" fontFamily="Arial" fontWeight="bold" textAnchor="middle">
            Role
          </text>
          <text y="12" fill="#FFFFFF" fontSize="8" fontFamily="Arial" textAnchor="middle">
            General Counsel
          </text>
          <line x1="20" y1="20" x2="40" y2="100" stroke="#6366F1" strokeWidth="1" strokeOpacity="0.6" />
        </g>
        {/* Fiscal Year */}
        <g transform="translate(900, 100)">
          <circle r="40" fill="#10B981" fillOpacity="0.2" />
          <circle r="30" fill="#10B981" fillOpacity="0.3" />
          <text fill="#FFFFFF" fontSize="10" fontFamily="Arial" fontWeight="bold" textAnchor="middle">
            Fiscal Year
          </text>
          <text y="15" fill="#FFFFFF" fontSize="10" fontFamily="Arial" textAnchor="middle">
            2023
          </text>
          <line x1="-30" y1="30" x2="-80" y2="80" stroke="#10B981" strokeWidth="1" strokeOpacity="0.6" />
        </g>
        {/* Quarter */}
        <g transform="translate(950, 180)">
          <circle r="30" fill="#10B981" fillOpacity="0.2" />
          <circle r="20" fill="#10B981" fillOpacity="0.3" />
          <text fill="#FFFFFF" fontSize="8" fontFamily="Arial" fontWeight="bold" textAnchor="middle">
            Quarter
          </text>
          <text y="12" fill="#FFFFFF" fontSize="8" fontFamily="Arial" textAnchor="middle">
            Q2
          </text>
          <line x1="-30" y1="0" x2="-120" y2="10" stroke="#10B981" strokeWidth="1" strokeOpacity="0.6" />
        </g>
        {/* Previous Version */}
        <g transform="translate(250, 700)">
          <circle r="40" fill="#F59E0B" fillOpacity="0.2" />
          <circle r="30" fill="#F59E0B" fillOpacity="0.3" />
          <text fill="#FFFFFF" fontSize="10" fontFamily="Arial" fontWeight="bold" textAnchor="middle">
            Previous Version
          </text>
          <text y="15" fill="#FFFFFF" fontSize="10" fontFamily="Arial" textAnchor="middle">
            2.2
          </text>
          <line x1="30" y1="-30" x2="120" y2="-80" stroke="#F59E0B" strokeWidth="1" strokeOpacity="0.6" />
        </g>
        {/* Change Date */}
        <g transform="translate(350, 720)">
          <circle r="30" fill="#F59E0B" fillOpacity="0.2" />
          <circle r="20" fill="#F59E0B" fillOpacity="0.3" />
          <text fill="#FFFFFF" fontSize="8" fontFamily="Arial" fontWeight="bold" textAnchor="middle">
            Changed
          </text>
          <text y="12" fill="#FFFFFF" fontSize="8" fontFamily="Arial" textAnchor="middle">
            2023-05-20
          </text>
          <line x1="20" y1="-20" x2="40" y2="-100" stroke="#F59E0B" strokeWidth="1" strokeOpacity="0.6" />
        </g>
        {/* Expires */}
        <g transform="translate(900, 700)">
          <circle r="40" fill="#EA3A70" fillOpacity="0.2" />
          <circle r="30" fill="#EA3A70" fillOpacity="0.3" />
          <text fill="#FFFFFF" fontSize="10" fontFamily="Arial" fontWeight="bold" textAnchor="middle">
            Expires
          </text>
          <text y="15" fill="#FFFFFF" fontSize="10" fontFamily="Arial" textAnchor="middle">
            2024-06-15
          </text>
          <line x1="-30" y1="-30" x2="-80" y2="-80" stroke="#EA3A70" strokeWidth="1" strokeOpacity="0.6" />
        </g>
        {/* Approval */}
        <g transform="translate(950, 620)">
          <circle r="30" fill="#EA3A70" fillOpacity="0.2" />
          <circle r="20" fill="#EA3A70" fillOpacity="0.3" />
          <text fill="#FFFFFF" fontSize="8" fontFamily="Arial" fontWeight="bold" textAnchor="middle">
            Approved By
          </text>
          <text y="12" fill="#FFFFFF" fontSize="8" fontFamily="Arial" textAnchor="middle">
            Jane Doe
          </text>
          <line x1="-30" y1="0" x2="-120" y2="-10" stroke="#EA3A70" strokeWidth="1" strokeOpacity="0.6" />
        </g>
      </g>
      {/* Related documents */}
      <g>
        {/* Related document 1 */}
        <g transform="translate(150, 400)">
          <rect x="-30" y="-40" width="60" height="80" rx="4" fill="#FFFFFF" opacity="0.7" />
          <rect x="-20" y="-30" width="40" height="6" rx="1" fill="#6366F1" />
          <rect x="-20" y="-20" width="40" height="6" rx="1" fill="#6366F1" />
          <rect x="-20" y="-10" width="40" height="6" rx="1" fill="#6366F1" />
          <rect x="-20" y="0" width="40" height="6" rx="1" fill="#6366F1" />
          <rect x="-20" y="10" width="30" height="6" rx="1" fill="#6366F1" />
          <text y="50" fill="#FFFFFF" fontSize="10" fontFamily="Arial" textAnchor="middle">
            Master Services
          </text>
          <text y="65" fill="#FFFFFF" fontSize="10" fontFamily="Arial" textAnchor="middle">
            Agreement
          </text>
          <line x1="40" y1="0" x2="440" y2="0" stroke="#FFFFFF" strokeWidth="1" strokeOpacity="0.3" strokeDasharray="4 4" />
        </g>
        {/* Related document 2 */}
        <g transform="translate(1050, 400)">
          <rect x="-30" y="-40" width="60" height="80" rx="4" fill="#FFFFFF" opacity="0.7" />
          <rect x="-20" y="-30" width="40" height="6" rx="1" fill="#10B981" />
          <rect x="-20" y="-20" width="40" height="6" rx="1" fill="#10B981" />
          <rect x="-20" y="-10" width="40" height="6" rx="1" fill="#10B981" />
          <rect x="-20" y="0" width="40" height="6" rx="1" fill="#10B981" />
          <rect x="-20" y="10" width="30" height="6" rx="1" fill="#10B981" />
          <text y="50" fill="#FFFFFF" fontSize="10" fontFamily="Arial" textAnchor="middle">
            Statement of
          </text>
          <text y="65" fill="#FFFFFF" fontSize="10" fontFamily="Arial" textAnchor="middle">
            Work
          </text>
          <line x1="-40" y1="0" x2="-330" y2="0" stroke="#FFFFFF" strokeWidth="1" strokeOpacity="0.3" strokeDasharray="4 4" />
        </g>
      </g>
      {/* Context zoom controls */}
      <g transform="translate(600, 70)">
        <rect width="300" height="40" rx="20" fill="#2D2755" />
        <text x="60" y="25" fill="#FFFFFF" fontSize="14" fontFamily="Arial">
          Context Zoom Level:
        </text>
        <g transform="translate(180, 20)">
          <circle r="12" fill="#0A0826" />
          <text fill="#FFFFFF" fontSize="12" fontFamily="Arial" textAnchor="middle">
            1
          </text>
        </g>
        <g transform="translate(210, 20)">
          <circle r="12" fill="#EA3A70" />
          <text fill="#FFFFFF" fontSize="12" fontFamily="Arial" textAnchor="middle">
            2
          </text>
        </g>
        <g transform="translate(240, 20)">
          <circle r="12" fill="#0A0826" />
          <text fill="#FFFFFF" fontSize="12" fontFamily="Arial" textAnchor="middle">
            3
          </text>
        </g>
      </g>
      {/* Animated particles */}
      <g>
        <circle cx="500" cy="300" r="3" fill="#6366F1" opacity="0.8" />
        <circle cx="700" cy="300" r="3" fill="#10B981" opacity="0.8" />
        <circle cx="500" cy="500" r="3" fill="#F59E0B" opacity="0.8" />
        <circle cx="700" cy="500" r="3" fill="#EA3A70" opacity="0.8" />
      </g>
      {/* Legend */}
      <g transform="translate(80, 70)">
        <rect width="200" height="140" rx="8" fill="#2D2755" fillOpacity="0.7" />
        <text x="20" y="30" fill="#FFFFFF" fontSize="14" fontFamily="Arial" fontWeight="bold">
          Metadata Types
        </text>
        <circle cx="20" cy="50" r="6" fill="#6366F1" />
        <text x="35" y="54" fill="#FFFFFF" fontSize="12" fontFamily="Arial">
          Creator Info
        </text>
        <circle cx="20" cy="75" r="6" fill="#10B981" />
        <text x="35" y="79" fill="#FFFFFF" fontSize="12" fontFamily="Arial">
          Date Info
        </text>
        <circle cx="20" cy="100" r="6" fill="#F59E0B" />
        <text x="35" y="104" fill="#FFFFFF" fontSize="12" fontFamily="Arial">
          Version Info
        </text>
        <circle cx="20" cy="125" r="6" fill="#EA3A70" />
        <text x="35" y="129" fill="#FFFFFF" fontSize="12" fontFamily="Arial">
          Status Info
        </text>
      </g>
    </svg>;
}