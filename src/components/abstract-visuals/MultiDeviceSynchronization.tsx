import React from 'react';
export function MultiDeviceSynchronization() {
  return <svg width="1600" height="900" viewBox="0 0 1600 900" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Background */}
      <rect width="1600" height="900" rx="12" fill="#0A0826" />
      <rect x="40" y="40" width="1520" height="820" rx="8" fill="#1B1537" />
      {/* Header */}
      <rect x="40" y="40" width="1520" height="60" rx="8" fill="#2D2755" />
      <text x="80" y="75" fill="#FFFFFF" fontSize="18" fontFamily="Arial" fontWeight="bold">
        Multi-Device Synchronization
      </text>
      {/* Devices */}
      <g>
        {/* Desktop */}
        <g transform="translate(400, 300)">
          <rect x="-150" y="-100" width="300" height="200" rx="8" fill="#2D2755" />
          <rect x="-140" y="-90" width="280" height="160" rx="4" fill="#0A0826" />
          <rect x="-50" y="80" width="100" height="20" rx="4" fill="#2D2755" />
          {/* Screen content */}
          <g transform="translate(-120, -70) scale(0.8)">
            <rect width="240" height="160" rx="4" fill="#1B1537" />
            <rect x="10" y="10" width="220" height="30" rx="4" fill="#2D2755" />
            <rect x="10" y="50" width="140" height="90" rx="4" fill="#2D2755" />
            <rect x="160" y="50" width="70" height="90" rx="4" fill="#2D2755" />
          </g>
          <text y="140" fill="#FFFFFF" fontSize="14" fontFamily="Arial" fontWeight="bold" textAnchor="middle">
            Desktop
          </text>
        </g>
        {/* Laptop */}
        <g transform="translate(800, 300)">
          <rect x="-120" y="-80" width="240" height="160" rx="8" fill="#2D2755" />
          <rect x="-110" y="-70" width="220" height="140" rx="4" fill="#0A0826" />
          <rect x="-140" y="80" width="280" height="10" rx="4" fill="#2D2755" />
          {/* Screen content */}
          <g transform="translate(-90, -50) scale(0.6)">
            <rect width="240" height="160" rx="4" fill="#1B1537" />
            <rect x="10" y="10" width="220" height="30" rx="4" fill="#2D2755" />
            <rect x="10" y="50" width="140" height="90" rx="4" fill="#2D2755" />
            <rect x="160" y="50" width="70" height="90" rx="4" fill="#2D2755" />
          </g>
          <text y="140" fill="#FFFFFF" fontSize="14" fontFamily="Arial" fontWeight="bold" textAnchor="middle">
            Laptop
          </text>
        </g>
        {/* Tablet */}
        <g transform="translate(1200, 300)">
          <rect x="-80" y="-100" width="160" height="200" rx="8" fill="#2D2755" />
          <rect x="-70" y="-90" width="140" height="180" rx="4" fill="#0A0826" />
          <circle cy="100" r="10" fill="#2D2755" />
          {/* Screen content */}
          <g transform="translate(-50, -50) scale(0.5)">
            <rect width="240" height="160" rx="4" fill="#1B1537" />
            <rect x="10" y="10" width="220" height="30" rx="4" fill="#2D2755" />
            <rect x="10" y="50" width="140" height="90" rx="4" fill="#2D2755" />
            <rect x="160" y="50" width="70" height="90" rx="4" fill="#2D2755" />
          </g>
          <text y="140" fill="#FFFFFF" fontSize="14" fontFamily="Arial" fontWeight="bold" textAnchor="middle">
            Tablet
          </text>
        </g>
        {/* Mobile */}
        <g transform="translate(800, 600)">
          <rect x="-50" y="-100" width="100" height="200" rx="12" fill="#2D2755" />
          <rect x="-40" y="-90" width="80" height="180" rx="8" fill="#0A0826" />
          <circle cy="100" r="10" fill="#2D2755" />
          {/* Screen content */}
          <g transform="translate(-30, -50) scale(0.3)">
            <rect width="240" height="160" rx="4" fill="#1B1537" />
            <rect x="10" y="10" width="220" height="30" rx="4" fill="#2D2755" />
            <rect x="10" y="50" width="140" height="90" rx="4" fill="#2D2755" />
            <rect x="160" y="50" width="70" height="90" rx="4" fill="#2D2755" />
          </g>
          <text y="140" fill="#FFFFFF" fontSize="14" fontFamily="Arial" fontWeight="bold" textAnchor="middle">
            Mobile
          </text>
        </g>
      </g>
      {/* Cloud */}
      <g transform="translate(800, 450)">
        <circle r="80" fill="#4A2D80" fillOpacity="0.3" />
        <circle r="60" fill="#4A2D80" fillOpacity="0.5" />
        <g transform="translate(-30, -15)">
          <path d="M0 0 C10 -20, 40 -20, 50 0 C60 -10, 80 0, 70 20 C80 30, 60 40, 40 30 C30 40, 10 40, 0 30 C-10 40, -30 30, -20 10 C-30 0, -20 -10, 0 0 Z" fill="#6366F1" fillOpacity="0.7" />
        </g>
        <text y="50" fill="#FFFFFF" fontSize="14" fontFamily="Arial" fontWeight="bold" textAnchor="middle">
          Cloud Sync
        </text>
      </g>
      {/* Sync connections */}
      <g>
        {/* Desktop to cloud */}
        <line x1="450" y1="350" x2="750" y2="430" stroke="#6366F1" strokeWidth="3" strokeDasharray="10 5" />
        {/* Laptop to cloud */}
        <line x1="800" y1="350" x2="800" y2="400" stroke="#EA3A70" strokeWidth="3" strokeDasharray="10 5" />
        {/* Tablet to cloud */}
        <line x1="1150" y1="350" x2="850" y2="430" stroke="#10B981" strokeWidth="3" strokeDasharray="10 5" />
        {/* Mobile to cloud */}
        <line x1="800" y1="550" x2="800" y2="500" stroke="#F59E0B" strokeWidth="3" strokeDasharray="10 5" />
      </g>
      {/* Sync data packets */}
      <g>
        {/* Desktop to cloud */}
        <g transform="translate(600, 390)">
          <rect x="-15" y="-15" width="30" height="30" rx="4" fill="#6366F1" />
          <rect x="-10" y="-5" width="20" height="3" rx="1" fill="#FFFFFF" />
          <rect x="-10" y="0" width="20" height="3" rx="1" fill="#FFFFFF" />
          <rect x="-10" y="5" width="15" height="3" rx="1" fill="#FFFFFF" />
        </g>
        {/* Laptop to cloud */}
        <g transform="translate(800, 375)">
          <rect x="-15" y="-15" width="30" height="30" rx="4" fill="#EA3A70" />
          <rect x="-10" y="-5" width="20" height="3" rx="1" fill="#FFFFFF" />
          <rect x="-10" y="0" width="20" height="3" rx="1" fill="#FFFFFF" />
          <rect x="-10" y="5" width="15" height="3" rx="1" fill="#FFFFFF" />
        </g>
        {/* Tablet to cloud */}
        <g transform="translate(1000, 390)">
          <rect x="-15" y="-15" width="30" height="30" rx="4" fill="#10B981" />
          <rect x="-10" y="-5" width="20" height="3" rx="1" fill="#FFFFFF" />
          <rect x="-10" y="0" width="20" height="3" rx="1" fill="#FFFFFF" />
          <rect x="-10" y="5" width="15" height="3" rx="1" fill="#FFFFFF" />
        </g>
        {/* Mobile to cloud */}
        <g transform="translate(800, 525)">
          <rect x="-15" y="-15" width="30" height="30" rx="4" fill="#F59E0B" />
          <rect x="-10" y="-5" width="20" height="3" rx="1" fill="#FFFFFF" />
          <rect x="-10" y="0" width="20" height="3" rx="1" fill="#FFFFFF" />
          <rect x="-10" y="5" width="15" height="3" rx="1" fill="#FFFFFF" />
        </g>
      </g>
      {/* Sync status panel */}
      <g transform="translate(150, 450)">
        <rect width="300" height="300" rx="8" fill="#0A0826" />
        <text x="20" y="40" fill="#FFFFFF" fontSize="16" fontFamily="Arial" fontWeight="bold">
          Sync Status
        </text>
        <g transform="translate(20, 70)">
          <rect width="260" height="40" rx="4" fill="#2D2755" />
          <circle cx="20" cy="20" r="10" fill="#6366F1" />
          <text x="40" y="25" fill="#FFFFFF" fontSize="14" fontFamily="Arial">
            Desktop
          </text>
          <text x="240" y="25" fill="#10B981" fontSize="14" fontFamily="Arial" textAnchor="end">
            Synced
          </text>
        </g>
        <g transform="translate(20, 120)">
          <rect width="260" height="40" rx="4" fill="#2D2755" />
          <circle cx="20" cy="20" r="10" fill="#EA3A70" />
          <text x="40" y="25" fill="#FFFFFF" fontSize="14" fontFamily="Arial">
            Laptop
          </text>
          <text x="240" y="25" fill="#10B981" fontSize="14" fontFamily="Arial" textAnchor="end">
            Synced
          </text>
        </g>
        <g transform="translate(20, 170)">
          <rect width="260" height="40" rx="4" fill="#2D2755" />
          <circle cx="20" cy="20" r="10" fill="#10B981" />
          <text x="40" y="25" fill="#FFFFFF" fontSize="14" fontFamily="Arial">
            Tablet
          </text>
          <text x="240" y="25" fill="#F59E0B" fontSize="14" fontFamily="Arial" textAnchor="end">
            Syncing...
          </text>
        </g>
        <g transform="translate(20, 220)">
          <rect width="260" height="40" rx="4" fill="#2D2755" />
          <circle cx="20" cy="20" r="10" fill="#F59E0B" />
          <text x="40" y="25" fill="#FFFFFF" fontSize="14" fontFamily="Arial">
            Mobile
          </text>
          <text x="240" y="25" fill="#10B981" fontSize="14" fontFamily="Arial" textAnchor="end">
            Synced
          </text>
        </g>
      </g>
      {/* Document list */}
      <g transform="translate(1250, 450)">
        <rect width="300" height="300" rx="8" fill="#0A0826" />
        <text x="20" y="40" fill="#FFFFFF" fontSize="16" fontFamily="Arial" fontWeight="bold">
          Recent Documents
        </text>
        <g transform="translate(20, 70)">
          <rect width="260" height="40" rx="4" fill="#2D2755" />
          <rect x="10" y="10" width="20" height="20" rx="2" fill="#FFFFFF" />
          <rect x="15" y="15" width="10" height="2" rx="1" fill="#6366F1" />
          <rect x="15" y="19" width="10" height="2" rx="1" fill="#6366F1" />
          <rect x="15" y="23" width="7" height="2" rx="1" fill="#6366F1" />
          <text x="40" y="25" fill="#FFFFFF" fontSize="12" fontFamily="Arial">
            Q2 Financial Report
          </text>
          <text x="240" y="25" fill="#FFFFFF" fontSize="10" fontFamily="Arial" opacity="0.6" textAnchor="end">
            5 min ago
          </text>
        </g>
        <g transform="translate(20, 120)">
          <rect width="260" height="40" rx="4" fill="#2D2755" />
          <rect x="10" y="10" width="20" height="20" rx="2" fill="#FFFFFF" />
          <rect x="15" y="15" width="10" height="2" rx="1" fill="#EA3A70" />
          <rect x="15" y="19" width="10" height="2" rx="1" fill="#EA3A70" />
          <rect x="15" y="23" width="7" height="2" rx="1" fill="#EA3A70" />
          <text x="40" y="25" fill="#FFFFFF" fontSize="12" fontFamily="Arial">
            Service Agreement
          </text>
          <text x="240" y="25" fill="#FFFFFF" fontSize="10" fontFamily="Arial" opacity="0.6" textAnchor="end">
            20 min ago
          </text>
        </g>
        <g transform="translate(20, 170)">
          <rect width="260" height="40" rx="4" fill="#2D2755" />
          <rect x="10" y="10" width="20" height="20" rx="2" fill="#FFFFFF" />
          <rect x="15" y="15" width="10" height="2" rx="1" fill="#10B981" />
          <rect x="15" y="19" width="10" height="2" rx="1" fill="#10B981" />
          <rect x="15" y="23" width="7" height="2" rx="1" fill="#10B981" />
          <text x="40" y="25" fill="#FFFFFF" fontSize="12" fontFamily="Arial">
            Employee Contract
          </text>
          <text x="240" y="25" fill="#FFFFFF" fontSize="10" fontFamily="Arial" opacity="0.6" textAnchor="end">
            1 hour ago
          </text>
        </g>
        <g transform="translate(20, 220)">
          <rect width="260" height="40" rx="4" fill="#2D2755" />
          <rect x="10" y="10" width="20" height="20" rx="2" fill="#FFFFFF" />
          <rect x="15" y="15" width="10" height="2" rx="1" fill="#F59E0B" />
          <rect x="15" y="19" width="10" height="2" rx="1" fill="#F59E0B" />
          <rect x="15" y="23" width="7" height="2" rx="1" fill="#F59E0B" />
          <text x="40" y="25" fill="#FFFFFF" fontSize="12" fontFamily="Arial">
            VAT Return 2023
          </text>
          <text x="240" y="25" fill="#FFFFFF" fontSize="10" fontFamily="Arial" opacity="0.6" textAnchor="end">
            3 hours ago
          </text>
        </g>
      </g>
      {/* Animated sync waves */}
      <g opacity="0.2">
        <circle cx="800" cy="450" r="100" stroke="#6366F1" strokeWidth="1" strokeDasharray="5 5" fill="none" />
        <circle cx="800" cy="450" r="130" stroke="#EA3A70" strokeWidth="1" strokeDasharray="5 5" fill="none" />
        <circle cx="800" cy="450" r="160" stroke="#10B981" strokeWidth="1" strokeDasharray="5 5" fill="none" />
        <circle cx="800" cy="450" r="190" stroke="#F59E0B" strokeWidth="1" strokeDasharray="5 5" fill="none" />
      </g>
      {/* Sync stats */}
      <g transform="translate(800, 750)">
        <rect width="600" height="60" rx="8" fill="#2D2755" />
        <g transform="translate(75, 30)">
          <text fill="#FFFFFF" fontSize="14" fontFamily="Arial" fontWeight="bold" textAnchor="middle">
            4
          </text>
          <text y="20" fill="#FFFFFF" fontSize="10" fontFamily="Arial" textAnchor="middle">
            Devices
          </text>
        </g>
        <g transform="translate(225, 30)">
          <text fill="#FFFFFF" fontSize="14" fontFamily="Arial" fontWeight="bold" textAnchor="middle">
            24
          </text>
          <text y="20" fill="#FFFFFF" fontSize="10" fontFamily="Arial" textAnchor="middle">
            Documents
          </text>
        </g>
        <g transform="translate(375, 30)">
          <text fill="#FFFFFF" fontSize="14" fontFamily="Arial" fontWeight="bold" textAnchor="middle">
            100%
          </text>
          <text y="20" fill="#FFFFFF" fontSize="10" fontFamily="Arial" textAnchor="middle">
            Sync Rate
          </text>
        </g>
        <g transform="translate(525, 30)">
          <text fill="#FFFFFF" fontSize="14" fontFamily="Arial" fontWeight="bold" textAnchor="middle">
            5 min
          </text>
          <text y="20" fill="#FFFFFF" fontSize="10" fontFamily="Arial" textAnchor="middle">
            Last Sync
          </text>
        </g>
      </g>
    </svg>;
}