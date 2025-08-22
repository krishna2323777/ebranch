import React from 'react';
export function SecureDocumentStorage() {
  return <svg width="1200" height="800" viewBox="0 0 1200 800" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Background */}
      <rect width="1200" height="800" rx="12" fill="#0A0826" />
      <rect x="40" y="40" width="1120" height="720" rx="8" fill="#1B1537" />
      {/* Header */}
      <rect x="40" y="40" width="1120" height="60" rx="8" fill="#2D2755" />
      <text x="80" y="75" fill="#FFFFFF" fontSize="18" fontFamily="Arial" fontWeight="bold">
        Secure Document Storage
      </text>
      {/* Main vault visualization */}
      <g transform="translate(600, 400)">
        {/* Outer security layers */}
        <circle r="300" fill="#2D2755" fillOpacity="0.1" />
        <circle r="250" fill="#2D2755" fillOpacity="0.2" />
        <circle r="200" fill="#2D2755" fillOpacity="0.3" />
        <circle r="150" fill="#2D2755" fillOpacity="0.4" />
        <circle r="100" fill="#2D2755" fillOpacity="0.5" />
        {/* Security grid */}
        <g opacity="0.2">
          {Array.from({
          length: 36
        }).map((_, i) => {
          const angle = i * Math.PI / 18;
          return <line key={`grid-${i}`} x1="0" y1="0" x2={300 * Math.cos(angle)} y2={300 * Math.sin(angle)} stroke="#FFFFFF" strokeWidth="1" />;
        })}
          {Array.from({
          length: 6
        }).map((_, i) => <circle key={`circle-${i}`} r={50 * (i + 1)} fill="none" stroke="#FFFFFF" strokeWidth="1" />)}
        </g>
        {/* Vault door */}
        <g>
          <circle r="80" fill="#0A0826" />
          <circle r="70" fill="#4A2D80" />
          <circle r="60" fill="#0A0826" />
          {/* Vault mechanism */}
          <g>
            {Array.from({
            length: 12
          }).map((_, i) => {
            const angle = i * Math.PI / 6;
            const x = 40 * Math.cos(angle);
            const y = 40 * Math.sin(angle);
            return <circle key={`lock-${i}`} cx={x} cy={y} r="5" fill="#EA3A70" />;
          })}
            <circle r="30" fill="#2D2755" />
            <circle r="25" fill="#EA3A70" />
            <path d="M-5 -10 L5 -10 L0 -20 Z" fill="#FFFFFF" />
            <rect x="-2" y="-10" width="4" height="25" rx="2" fill="#FFFFFF" />
          </g>
        </g>
      </g>
      {/* Document security features */}
      <g>
        {/* Encryption */}
        <g transform="translate(250, 200)">
          <circle r="70" fill="#2D2755" fillOpacity="0.7" />
          <g transform="translate(-30, -30)">
            <rect width="60" height="80" rx="4" fill="#FFFFFF" opacity="0.9" />
            <rect x="5" y="10" width="50" height="6" rx="1" fill="#6366F1" />
            <rect x="5" y="20" width="50" height="6" rx="1" fill="#6366F1" />
            <rect x="5" y="30" width="50" height="6" rx="1" fill="#6366F1" />
            <rect x="5" y="40" width="50" height="6" rx="1" fill="#6366F1" />
            <rect x="5" y="50" width="30" height="6" rx="1" fill="#6366F1" />
          </g>
          <g transform="translate(0, 0) rotate(45)">
            <rect x="-40" y="-2" width="80" height="4" rx="2" fill="#EA3A70" />
            <rect x="-2" y="-40" width="4" height="80" rx="2" fill="#EA3A70" />
          </g>
          <text y="60" fill="#FFFFFF" fontSize="14" fontFamily="Arial" fontWeight="bold" textAnchor="middle">
            Encryption
          </text>
        </g>
        {/* Access Control */}
        <g transform="translate(950, 200)">
          <circle r="70" fill="#2D2755" fillOpacity="0.7" />
          <g transform="translate(-30, -30)">
            <rect width="60" height="80" rx="4" fill="#FFFFFF" opacity="0.9" />
            <rect x="5" y="10" width="50" height="6" rx="1" fill="#10B981" />
            <rect x="5" y="20" width="50" height="6" rx="1" fill="#10B981" />
            <rect x="5" y="30" width="50" height="6" rx="1" fill="#10B981" />
            <rect x="5" y="40" width="50" height="6" rx="1" fill="#10B981" />
            <rect x="5" y="50" width="30" height="6" rx="1" fill="#10B981" />
          </g>
          <g transform="translate(-15, -15)">
            <rect width="30" height="30" rx="15" fill="#0A0826" />
            <circle cx="15" cy="10" r="5" fill="#10B981" />
            <rect x="10" y="15" width="10" height="10" rx="1" fill="#10B981" />
          </g>
          <text y="60" fill="#FFFFFF" fontSize="14" fontFamily="Arial" fontWeight="bold" textAnchor="middle">
            Access Control
          </text>
        </g>
        {/* Backup */}
        <g transform="translate(250, 600)">
          <circle r="70" fill="#2D2755" fillOpacity="0.7" />
          <g transform="translate(-30, -30)">
            <rect width="60" height="80" rx="4" fill="#FFFFFF" opacity="0.9" />
            <rect x="5" y="10" width="50" height="6" rx="1" fill="#F59E0B" />
            <rect x="5" y="20" width="50" height="6" rx="1" fill="#F59E0B" />
            <rect x="5" y="30" width="50" height="6" rx="1" fill="#F59E0B" />
            <rect x="5" y="40" width="50" height="6" rx="1" fill="#F59E0B" />
            <rect x="5" y="50" width="30" height="6" rx="1" fill="#F59E0B" />
          </g>
          <g transform="translate(20, -20)">
            <rect width="40" height="40" rx="4" fill="#0A0826" fillOpacity="0.7" />
            <rect x="5" y="10" width="30" height="4" rx="1" fill="#F59E0B" />
            <rect x="5" y="18" width="30" height="4" rx="1" fill="#F59E0B" />
            <rect x="5" y="26" width="20" height="4" rx="1" fill="#F59E0B" />
          </g>
          <text y="60" fill="#FFFFFF" fontSize="14" fontFamily="Arial" fontWeight="bold" textAnchor="middle">
            Backup
          </text>
        </g>
        {/* Compliance */}
        <g transform="translate(950, 600)">
          <circle r="70" fill="#2D2755" fillOpacity="0.7" />
          <g transform="translate(-30, -30)">
            <rect width="60" height="80" rx="4" fill="#FFFFFF" opacity="0.9" />
            <rect x="5" y="10" width="50" height="6" rx="1" fill="#4A2D80" />
            <rect x="5" y="20" width="50" height="6" rx="1" fill="#4A2D80" />
            <rect x="5" y="30" width="50" height="6" rx="1" fill="#4A2D80" />
            <rect x="5" y="40" width="50" height="6" rx="1" fill="#4A2D80" />
            <rect x="5" y="50" width="30" height="6" rx="1" fill="#4A2D80" />
          </g>
          <g transform="translate(0, -10)">
            <rect x="-20" y="-10" width="40" height="20" rx="2" fill="#0A0826" />
            <path d="M-10 -5 L-5 0 L5 -10 L10 -5 L5 0 L-5 10 L-10 5 L-5 0 Z" fill="#4A2D80" />
          </g>
          <text y="60" fill="#FFFFFF" fontSize="14" fontFamily="Arial" fontWeight="bold" textAnchor="middle">
            Compliance
          </text>
        </g>
      </g>
      {/* Security connections */}
      <g>
        <line x1="300" y1="250" x2="500" y2="350" stroke="#6366F1" strokeWidth="2" strokeDasharray="5 5" />
        <line x1="900" y1="250" x2="700" y2="350" stroke="#10B981" strokeWidth="2" strokeDasharray="5 5" />
        <line x1="300" y1="550" x2="500" y2="450" stroke="#F59E0B" strokeWidth="2" strokeDasharray="5 5" />
        <line x1="900" y1="550" x2="700" y2="450" stroke="#4A2D80" strokeWidth="2" strokeDasharray="5 5" />
      </g>
      {/* Security scan visualization */}
      <g opacity="0.3">
        <g transform="translate(600, 400)">
          <circle r="320" stroke="#EA3A70" strokeWidth="1" strokeDasharray="2 4" fill="none" />
          {/* Scanning beam */}
          <g>
            <line x1="0" y1="0" x2="300" y2="0" stroke="#EA3A70" strokeWidth="2" />
            <circle cx="300" cy="0" r="5" fill="#EA3A70" />
          </g>
        </g>
      </g>
      {/* Security status panel */}
      <g transform="translate(80, 120)">
        <rect width="200" height="200" rx="8" fill="#0A0826" />
        <text x="20" y="30" fill="#FFFFFF" fontSize="14" fontFamily="Arial" fontWeight="bold">
          Security Status
        </text>
        <g transform="translate(20, 50)">
          <rect width="160" height="30" rx="4" fill="#2D2755" />
          <circle cx="15" cy="15" r="8" fill="#10B981" />
          <text x="35" y="20" fill="#FFFFFF" fontSize="12" fontFamily="Arial">
            Encryption: Active
          </text>
        </g>
        <g transform="translate(20, 90)">
          <rect width="160" height="30" rx="4" fill="#2D2755" />
          <circle cx="15" cy="15" r="8" fill="#10B981" />
          <text x="35" y="20" fill="#FFFFFF" fontSize="12" fontFamily="Arial">
            Access Control: On
          </text>
        </g>
        <g transform="translate(20, 130)">
          <rect width="160" height="30" rx="4" fill="#2D2755" />
          <circle cx="15" cy="15" r="8" fill="#10B981" />
          <text x="35" y="20" fill="#FFFFFF" fontSize="12" fontFamily="Arial">
            Backup: Current
          </text>
        </g>
        <g transform="translate(20, 170)">
          <rect width="160" height="30" rx="4" fill="#2D2755" />
          <circle cx="15" cy="15" r="8" fill="#10B981" />
          <text x="35" y="20" fill="#FFFFFF" fontSize="12" fontFamily="Arial">
            Compliance: GDPR
          </text>
        </g>
      </g>
      {/* Document activity log */}
      <g transform="translate(920, 120)">
        <rect width="200" height="200" rx="8" fill="#0A0826" />
        <text x="20" y="30" fill="#FFFFFF" fontSize="14" fontFamily="Arial" fontWeight="bold">
          Activity Log
        </text>
        <g transform="translate(20, 50)">
          <rect width="160" height="30" rx="4" fill="#2D2755" />
          <text x="10" y="20" fill="#FFFFFF" fontSize="10" fontFamily="Arial">
            Document Accessed
          </text>
          <text x="150" y="20" fill="#FFFFFF" fontSize="10" fontFamily="Arial" opacity="0.6" textAnchor="end">
            10:23
          </text>
        </g>
        <g transform="translate(20, 90)">
          <rect width="160" height="30" rx="4" fill="#2D2755" />
          <text x="10" y="20" fill="#FFFFFF" fontSize="10" fontFamily="Arial">
            Permission Changed
          </text>
          <text x="150" y="20" fill="#FFFFFF" fontSize="10" fontFamily="Arial" opacity="0.6" textAnchor="end">
            09:45
          </text>
        </g>
        <g transform="translate(20, 130)">
          <rect width="160" height="30" rx="4" fill="#2D2755" />
          <text x="10" y="20" fill="#FFFFFF" fontSize="10" fontFamily="Arial">
            Document Added
          </text>
          <text x="150" y="20" fill="#FFFFFF" fontSize="10" fontFamily="Arial" opacity="0.6" textAnchor="end">
            09:12
          </text>
        </g>
        <g transform="translate(20, 170)">
          <rect width="160" height="30" rx="4" fill="#2D2755" />
          <text x="10" y="20" fill="#FFFFFF" fontSize="10" fontFamily="Arial">
            Backup Completed
          </text>
          <text x="150" y="20" fill="#FFFFFF" fontSize="10" fontFamily="Arial" opacity="0.6" textAnchor="end">
            08:30
          </text>
        </g>
      </g>
      {/* Security metrics */}
      <g transform="translate(600, 700)">
        <rect width="400" height="60" rx="8" fill="#2D2755" />
        <g transform="translate(80, 30)">
          <text fill="#FFFFFF" fontSize="14" fontFamily="Arial" fontWeight="bold" textAnchor="middle">
            256-bit
          </text>
          <text y="20" fill="#FFFFFF" fontSize="10" fontFamily="Arial" textAnchor="middle">
            Encryption
          </text>
        </g>
        <g transform="translate(200, 30)">
          <text fill="#FFFFFF" fontSize="14" fontFamily="Arial" fontWeight="bold" textAnchor="middle">
            99.99%
          </text>
          <text y="20" fill="#FFFFFF" fontSize="10" fontFamily="Arial" textAnchor="middle">
            Uptime
          </text>
        </g>
        <g transform="translate(320, 30)">
          <text fill="#FFFFFF" fontSize="14" fontFamily="Arial" fontWeight="bold" textAnchor="middle">
            Multi-Region
          </text>
          <text y="20" fill="#FFFFFF" fontSize="10" fontFamily="Arial" textAnchor="middle">
            Redundancy
          </text>
        </g>
      </g>
      {/* Animated security elements */}
      <g opacity="0.5">
        {Array.from({
        length: 8
      }).map((_, i) => {
        const angle = i * Math.PI / 4;
        const r = 350;
        const x = 600 + r * Math.cos(angle);
        const y = 400 + r * Math.sin(angle);
        return <circle key={`scan-${i}`} cx={x} cy={y} r="3" fill="#EA3A70" />;
      })}
      </g>
    </svg>;
}