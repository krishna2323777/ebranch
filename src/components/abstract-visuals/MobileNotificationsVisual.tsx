import React from 'react';
export function MobileNotificationsVisual() {
  return <svg width="800" height="1200" viewBox="0 0 800 1200" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Background */}
      <rect width="800" height="1200" rx="12" fill="#1B1537" />
      {/* Decorative elements */}
      <circle cx="400" cy="600" r="350" fill="#2D2755" fillOpacity="0.3" />
      <circle cx="400" cy="600" r="250" fill="#4A2D80" fillOpacity="0.2" />
      {/* Title */}
      <text x="400" y="100" fontFamily="Arial" fontSize="28" fontWeight="bold" fill="white" textAnchor="middle">
        Mobile Notifications
      </text>
      <text x="400" y="140" fontFamily="Arial" fontSize="18" fill="#B794F4" textAnchor="middle">
        Priority alerts on mobile devices
      </text>
      {/* Mobile Phone Outline */}
      <rect x="250" y="200" width="300" height="600" rx="30" fill="#0A0826" stroke="#4A2D80" strokeWidth="8" />
      <rect x="250" y="250" width="300" height="500" rx="4" fill="#1B1537" />
      {/* Status Bar */}
      <rect x="250" y="200" width="300" height="50" rx="4" fill="#0A0826" />
      <text x="270" y="230" fontFamily="Arial" fontSize="14" fill="white">
        9:41 AM
      </text>
      <text x="530" y="230" fontFamily="Arial" fontSize="14" fill="white" textAnchor="end">
        100%
      </text>
      {/* App Header */}
      <rect x="250" y="250" width="300" height="60" rx="4" fill="#2D2755" />
      <text x="400" y="288" fontFamily="Arial" fontSize="18" fontWeight="600" fill="white" textAnchor="middle">
        House of Companies
      </text>
      {/* Notification 1 - Urgent */}
      <g transform="translate(270, 330)">
        <rect x="0" y="0" width="260" height="80" rx="8" fill="#EA3A70" fillOpacity="0.9" />
        <text x="10" y="20" fontFamily="Arial" fontSize="12" fill="white" fontWeight="600">
          URGENT ACTION REQUIRED
        </text>
        <text x="10" y="40" fontFamily="Arial" fontSize="14" fill="white">
          Tax Authority Notice
        </text>
        <text x="10" y="60" fontFamily="Arial" fontSize="12" fill="white" opacity="0.8">
          VAT filing deadline tomorrow
        </text>
        <circle cx="240" cy="20" r="8" fill="white" />
        <text x="240" y="24" fontFamily="Arial" fontSize="12" fontWeight="bold" fill="#EA3A70" textAnchor="middle">
          !
        </text>
      </g>
      {/* Notification 2 - High Priority */}
      <g transform="translate(270, 430)">
        <rect x="0" y="0" width="260" height="80" rx="8" fill="#6B46C1" fillOpacity="0.9" />
        <text x="10" y="20" fontFamily="Arial" fontSize="12" fill="white" fontWeight="600">
          HIGH PRIORITY
        </text>
        <text x="10" y="40" fontFamily="Arial" fontSize="14" fill="white">
          Client Request
        </text>
        <text x="10" y="60" fontFamily="Arial" fontSize="12" fill="white" opacity="0.8">
          Documents requested for audit
        </text>
        <circle cx="240" cy="20" r="8" fill="white" />
        <text x="240" y="24" fontFamily="Arial" fontSize="12" fontWeight="bold" fill="#6B46C1" textAnchor="middle">
          2
        </text>
      </g>
      {/* Notification 3 - Medium Priority */}
      <g transform="translate(270, 530)">
        <rect x="0" y="0" width="260" height="80" rx="8" fill="#0EA5E9" fillOpacity="0.9" />
        <text x="10" y="20" fontFamily="Arial" fontSize="12" fill="white" fontWeight="600">
          NEW MESSAGE
        </text>
        <text x="10" y="40" fontFamily="Arial" fontSize="14" fill="white">
          Director Appointment
        </text>
        <text x="10" y="60" fontFamily="Arial" fontSize="12" fill="white" opacity="0.8">
          Signature required for filing
        </text>
      </g>
      {/* Notification 4 - Standard */}
      <g transform="translate(270, 630)">
        <rect x="0" y="0" width="260" height="80" rx="8" fill="#2D2755" fillOpacity="0.9" />
        <text x="10" y="20" fontFamily="Arial" fontSize="12" fill="white" fontWeight="600">
          INFORMATION
        </text>
        <text x="10" y="40" fontFamily="Arial" fontSize="14" fill="white">
          Payment Received
        </text>
        <text x="10" y="60" fontFamily="Arial" fontSize="12" fill="white" opacity="0.8">
          Invoice #INV-2023-042 paid
        </text>
      </g>
      {/* Home Button */}
      <circle cx="400" cy="850" r="30" fill="none" stroke="#4A2D80" strokeWidth="2" />
      <rect x="385" y="835" width="30" height="30" rx="4" fill="none" stroke="#4A2D80" strokeWidth="2" />
      {/* Notification Settings Panel */}
      <g transform="translate(200, 900)">
        <rect x="0" y="0" width="400" height="200" rx="8" fill="#2D2755" />
        <text x="200" y="30" fontFamily="Arial" fontSize="18" fontWeight="bold" fill="white" textAnchor="middle">
          Notification Settings
        </text>
        <rect x="20" y="50" width="360" height="40" rx="4" fill="#1B1537" />
        <text x="40" y="75" fontFamily="Arial" fontSize="14" fill="white">
          Tax & Regulatory Alerts
        </text>
        <rect x="320" y="60" width="40" height="20" rx="10" fill="#EA3A70" />
        <circle cx="350" cy="70" r="8" fill="white" />
        <rect x="20" y="100" width="360" height="40" rx="4" fill="#1B1537" />
        <text x="40" y="125" fontFamily="Arial" fontSize="14" fill="white">
          Client Communications
        </text>
        <rect x="320" y="110" width="40" height="20" rx="10" fill="#EA3A70" />
        <circle cx="350" cy="120" r="8" fill="white" />
        <rect x="20" y="150" width="360" height="40" rx="4" fill="#1B1537" />
        <text x="40" y="175" fontFamily="Arial" fontSize="14" fill="white">
          Standard Notifications
        </text>
        <rect x="320" y="160" width="40" height="20" rx="10" fill="#4A2D80" />
        <circle cx="330" cy="170" r="8" fill="white" />
      </g>
      {/* Legend */}
      <rect x="200" y="1120" width="400" height="40" rx="8" fill="#4A2D80" fillOpacity="0.7" />
      <text x="400" y="1145" fontFamily="Arial" fontSize="14" fill="#B794F4" textAnchor="middle">
        Priority-based mobile notifications with context awareness
      </text>
    </svg>;
}