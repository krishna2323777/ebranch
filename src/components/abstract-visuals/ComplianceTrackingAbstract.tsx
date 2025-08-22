import React from 'react';
export function ComplianceTrackingAbstract() {
  return <svg width="1200" height="800" viewBox="0 0 1200 800" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Background */}
      <rect width="1200" height="800" rx="12" fill="#0A0826" />
      <rect x="40" y="40" width="1120" height="720" rx="8" fill="#1B1537" />
      {/* Header */}
      <rect x="40" y="40" width="1120" height="60" rx="8" fill="#2D2755" />
      <text x="80" y="75" fill="#FFFFFF" fontSize="18" fontFamily="Arial" fontWeight="bold">
        Compliance Tracking
      </text>
      {/* Main content */}
      <g>
        {/* Compliance radar/chart */}
        <g transform="translate(600, 400)">
          {/* Radar levels */}
          <circle r="250" fill="none" stroke="#FFFFFF" strokeWidth="1" strokeOpacity="0.05" />
          <circle r="200" fill="none" stroke="#FFFFFF" strokeWidth="1" strokeOpacity="0.1" />
          <circle r="150" fill="none" stroke="#FFFFFF" strokeWidth="1" strokeOpacity="0.15" />
          <circle r="100" fill="none" stroke="#FFFFFF" strokeWidth="1" strokeOpacity="0.2" />
          <circle r="50" fill="none" stroke="#FFFFFF" strokeWidth="1" strokeOpacity="0.25" />
          {/* Radar sections */}
          <g>
            {Array.from({
            length: 8
          }).map((_, i) => {
            const angle = i * Math.PI / 4;
            return <line key={`radar-line-${i}`} x1="0" y1="0" x2={250 * Math.cos(angle)} y2={250 * Math.sin(angle)} stroke="#FFFFFF" strokeWidth="1" strokeOpacity="0.1" />;
          })}
          </g>
          {/* Compliance area */}
          <path d="M0 -180 L127 -127 L180 0 L127 127 L0 150 L-127 127 L-180 0 L-127 -127 Z" fill="#4A2D80" fillOpacity="0.2" stroke="#EA3A70" strokeWidth="2" />
          {/* Compliance points */}
          <circle cy="-180" r="8" fill="#EA3A70" />
          <circle cx="127" cy="-127" r="8" fill="#EA3A70" />
          <circle cx="180" r="8" fill="#EA3A70" />
          <circle cx="127" cy="127" r="8" fill="#EA3A70" />
          <circle cy="150" r="8" fill="#EA3A70" />
          <circle cx="-127" cy="127" r="8" fill="#EA3A70" />
          <circle cx="-180" r="8" fill="#EA3A70" />
          <circle cx="-127" cy="-127" r="8" fill="#EA3A70" />
          {/* Target area */}
          <path d="M0 -220 L155 -155 L220 0 L155 155 L0 220 L-155 155 L-220 0 L-155 -155 Z" fill="none" stroke="#10B981" strokeWidth="2" strokeDasharray="5 5" />
        </g>
        {/* Compliance categories */}
        <g>
          <g transform="translate(600, 180)">
            <text fill="#FFFFFF" fontSize="12" fontFamily="Arial" fontWeight="bold" textAnchor="middle">
              Data Protection
            </text>
            <text y="20" fill="#EA3A70" fontSize="12" fontFamily="Arial" textAnchor="middle">
              82%
            </text>
          </g>
          <g transform="translate(740, 240)">
            <text fill="#FFFFFF" fontSize="12" fontFamily="Arial" fontWeight="bold" textAnchor="middle">
              Financial Reporting
            </text>
            <text y="20" fill="#EA3A70" fontSize="12" fontFamily="Arial" textAnchor="middle">
              90%
            </text>
          </g>
          <g transform="translate(810, 400)">
            <text fill="#FFFFFF" fontSize="12" fontFamily="Arial" fontWeight="bold" textAnchor="middle">
              Tax Compliance
            </text>
            <text y="20" fill="#EA3A70" fontSize="12" fontFamily="Arial" textAnchor="middle">
              100%
            </text>
          </g>
          <g transform="translate(740, 560)">
            <text fill="#FFFFFF" fontSize="12" fontFamily="Arial" fontWeight="bold" textAnchor="middle">
              Corporate Governance
            </text>
            <text y="20" fill="#EA3A70" fontSize="12" fontFamily="Arial" textAnchor="middle">
              90%
            </text>
          </g>
          <g transform="translate(600, 620)">
            <text fill="#FFFFFF" fontSize="12" fontFamily="Arial" fontWeight="bold" textAnchor="middle">
              Document Retention
            </text>
            <text y="20" fill="#EA3A70" fontSize="12" fontFamily="Arial" textAnchor="middle">
              75%
            </text>
          </g>
          <g transform="translate(460, 560)">
            <text fill="#FFFFFF" fontSize="12" fontFamily="Arial" fontWeight="bold" textAnchor="middle">
              HR Compliance
            </text>
            <text y="20" fill="#EA3A70" fontSize="12" fontFamily="Arial" textAnchor="middle">
              90%
            </text>
          </g>
          <g transform="translate(390, 400)">
            <text fill="#FFFFFF" fontSize="12" fontFamily="Arial" fontWeight="bold" textAnchor="middle">
              Legal Contracts
            </text>
            <text y="20" fill="#EA3A70" fontSize="12" fontFamily="Arial" textAnchor="middle">
              100%
            </text>
          </g>
          <g transform="translate(460, 240)">
            <text fill="#FFFFFF" fontSize="12" fontFamily="Arial" fontWeight="bold" textAnchor="middle">
              Regulatory Filings
            </text>
            <text y="20" fill="#EA3A70" fontSize="12" fontFamily="Arial" textAnchor="middle">
              90%
            </text>
          </g>
        </g>
      </g>
      {/* Document compliance status */}
      <g transform="translate(80, 120)">
        <rect width="240" height="280" rx="8" fill="#0A0826" />
        <text x="20" y="30" fill="#FFFFFF" fontSize="14" fontFamily="Arial" fontWeight="bold">
          Document Compliance
        </text>
        <g transform="translate(20, 50)">
          <rect width="200" height="40" rx="4" fill="#2D2755" />
          <rect x="10" y="10" width="20" height="20" rx="2" fill="#10B981" />
          <text x="40" y="25" fill="#FFFFFF" fontSize="12" fontFamily="Arial">
            Compliant (152)
          </text>
        </g>
        <g transform="translate(20, 100)">
          <rect width="200" height="40" rx="4" fill="#2D2755" />
          <rect x="10" y="10" width="20" height="20" rx="2" fill="#F59E0B" />
          <text x="40" y="25" fill="#FFFFFF" fontSize="12" fontFamily="Arial">
            Needs Review (28)
          </text>
        </g>
        <g transform="translate(20, 150)">
          <rect width="200" height="40" rx="4" fill="#2D2755" />
          <rect x="10" y="10" width="20" height="20" rx="2" fill="#EA3A70" />
          <text x="40" y="25" fill="#FFFFFF" fontSize="12" fontFamily="Arial">
            Non-Compliant (7)
          </text>
        </g>
        <g transform="translate(20, 200)">
          <rect width="200" height="40" rx="4" fill="#2D2755" />
          <rect x="10" y="10" width="20" height="20" rx="2" fill="#4A2D80" />
          <text x="40" y="25" fill="#FFFFFF" fontSize="12" fontFamily="Arial">
            Exempted (13)
          </text>
        </g>
      </g>
      {/* Compliance alerts */}
      <g transform="translate(80, 420)">
        <rect width="240" height="280" rx="8" fill="#0A0826" />
        <text x="20" y="30" fill="#FFFFFF" fontSize="14" fontFamily="Arial" fontWeight="bold">
          Recent Alerts
        </text>
        <g transform="translate(20, 50)">
          <rect width="200" height="60" rx="4" fill="#2D2755" />
          <circle cx="20" cy="20" r="10" fill="#EA3A70" />
          <text x="40" y="20" fill="#FFFFFF" fontSize="12" fontFamily="Arial" fontWeight="medium">
            GDPR Compliance
          </text>
          <text x="40" y="40" fill="#FFFFFF" fontSize="10" fontFamily="Arial" opacity="0.7">
            3 documents need review
          </text>
        </g>
        <g transform="translate(20, 120)">
          <rect width="200" height="60" rx="4" fill="#2D2755" />
          <circle cx="20" cy="20" r="10" fill="#F59E0B" />
          <text x="40" y="20" fill="#FFFFFF" fontSize="12" fontFamily="Arial" fontWeight="medium">
            Tax Documentation
          </text>
          <text x="40" y="40" fill="#FFFFFF" fontSize="10" fontFamily="Arial" opacity="0.7">
            Deadline in 5 days
          </text>
        </g>
        <g transform="translate(20, 190)">
          <rect width="200" height="60" rx="4" fill="#2D2755" />
          <circle cx="20" cy="20" r="10" fill="#10B981" />
          <text x="40" y="20" fill="#FFFFFF" fontSize="12" fontFamily="Arial" fontWeight="medium">
            Document Retention
          </text>
          <text x="40" y="40" fill="#FFFFFF" fontSize="10" fontFamily="Arial" opacity="0.7">
            15 documents archived
          </text>
        </g>
      </g>
      {/* Compliance timeline */}
      <g transform="translate(880, 120)">
        <rect width="240" height="580" rx="8" fill="#0A0826" />
        <text x="20" y="30" fill="#FFFFFF" fontSize="14" fontFamily="Arial" fontWeight="bold">
          Compliance Timeline
        </text>
        <line x1="40" y1="60" x2="40" y2="540" stroke="#2D2755" strokeWidth="2" />
        {Array.from({
        length: 6
      }).map((_, i) => <g key={`timeline-${i}`} transform={`translate(40, ${60 + i * 100})`}>
            <circle r="8" fill={i === 0 ? '#10B981' : i === 1 ? '#F59E0B' : i === 2 ? '#EA3A70' : i === 3 ? '#10B981' : i === 4 ? '#10B981' : '#F59E0B'} />
            <rect x="20" width="180" height="80" rx="4" fill="#2D2755" />
            <text x="30" y="20" fill="#FFFFFF" fontSize="12" fontFamily="Arial" fontWeight="medium">
              {i === 0 ? 'Annual Report Filed' : i === 1 ? 'Tax Review Required' : i === 2 ? 'GDPR Compliance Issue' : i === 3 ? 'Director Change Filed' : i === 4 ? 'Audit Completed' : 'Contract Expiring'}
            </text>
            <text x="30" y="40" fill="#FFFFFF" fontSize="10" fontFamily="Arial" opacity="0.7">
              {i === 0 ? 'Completed on 2023-06-01' : i === 1 ? 'Due by 2023-07-15' : i === 2 ? 'Flagged on 2023-08-03' : i === 3 ? 'Completed on 2023-09-12' : i === 4 ? 'Completed on 2023-10-28' : 'Due by 2023-12-01'}
            </text>
            <text x="30" y="60" fill="#FFFFFF" fontSize="10" fontFamily="Arial">
              {i === 0 ? 'All requirements met' : i === 1 ? '5 documents need review' : i === 2 ? '3 documents non-compliant' : i === 3 ? 'All requirements met' : i === 4 ? 'All requirements met' : '2 contracts need renewal'}
            </text>
          </g>)}
      </g>
      {/* Overall compliance score */}
      <g transform="translate(600, 400)">
        <circle r="40" fill="#0A0826" />
        <text fill="#FFFFFF" fontSize="24" fontFamily="Arial" fontWeight="bold" textAnchor="middle">
          91%
        </text>
        <text y="20" fill="#FFFFFF" fontSize="10" fontFamily="Arial" textAnchor="middle">
          Overall
        </text>
      </g>
      {/* Animated elements */}
      <g opacity="0.3">
        {Array.from({
        length: 10
      }).map((_, i) => {
        const angle = i * Math.PI / 5;
        const r = 280;
        const x = 600 + r * Math.cos(angle);
        const y = 400 + r * Math.sin(angle);
        return <circle key={`pulse-${i}`} cx={x} cy={y} r="4" fill="#EA3A70" />;
      })}
      </g>
    </svg>;
}