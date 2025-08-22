import React from 'react';
export function CollaborativeInboxVisual() {
  return <svg width="1200" height="800" viewBox="0 0 1200 800" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Background */}
      <rect width="1200" height="800" rx="12" fill="#1B1537" />
      {/* Decorative elements */}
      <circle cx="600" cy="400" r="350" fill="#2D2755" fillOpacity="0.3" />
      <circle cx="600" cy="400" r="250" fill="#4A2D80" fillOpacity="0.2" />
      {/* Title */}
      <text x="600" y="100" fontFamily="Arial" fontSize="28" fontWeight="bold" fill="white" textAnchor="middle">
        Collaborative Inbox System
      </text>
      <text x="600" y="140" fontFamily="Arial" fontSize="18" fill="#B794F4" textAnchor="middle">
        Team collaboration for document processing and approvals
      </text>
      {/* Main Visualization */}
      {/* Central Document */}
      <g transform="translate(500, 250)">
        <rect x="0" y="0" width="200" height="250" rx="8" fill="white" />
        {/* Document Content */}
        <rect x="20" y="20" width="160" height="20" rx="4" fill="#E2E8F0" />
        <rect x="20" y="50" width="160" height="10" rx="4" fill="#E2E8F0" />
        <rect x="20" y="70" width="160" height="10" rx="4" fill="#E2E8F0" />
        <rect x="20" y="90" width="120" height="10" rx="4" fill="#E2E8F0" />
        <rect x="20" y="120" width="160" height="10" rx="4" fill="#E2E8F0" />
        <rect x="20" y="140" width="160" height="10" rx="4" fill="#E2E8F0" />
        <rect x="20" y="160" width="120" height="10" rx="4" fill="#E2E8F0" />
        <rect x="20" y="190" width="160" height="10" rx="4" fill="#E2E8F0" />
        <rect x="20" y="210" width="120" height="10" rx="4" fill="#E2E8F0" />
        {/* Document Type */}
        <rect x="0" y="-30" width="200" height="30" rx="8" fill="#6B46C1" />
        <text x="100" y="-10" fontFamily="Arial" fontSize="14" fontWeight="bold" fill="white" textAnchor="middle">
          Client Agreement
        </text>
        {/* Status Badge */}
        <rect x="0" y="250" width="200" height="30" rx="8" fill="#0EA5E9" />
        <text x="100" y="270" fontFamily="Arial" fontSize="14" fontWeight="bold" fill="white" textAnchor="middle">
          In Review
        </text>
      </g>
      {/* Team Members */}
      {/* Member 1 - Finance */}
      <g transform="translate(200, 300)">
        <circle cx="50" cy="50" r="50" fill="#EA3A70" />
        <circle cx="50" cy="50" r="40" fill="#1B1537" />
        <text x="50" y="40" fontFamily="Arial" fontSize="30" fontWeight="bold" fill="white" textAnchor="middle">
          JD
        </text>
        <text x="50" y="60" fontFamily="Arial" fontSize="12" fill="white" textAnchor="middle">
          Finance
        </text>
        <rect x="0" y="120" width="100" height="60" rx="8" fill="#2D2755" />
        <text x="50" y="145" fontFamily="Arial" fontSize="12" fill="white" textAnchor="middle">
          Reviewed
        </text>
        <text x="50" y="165" fontFamily="Arial" fontSize="12" fill="#10B981" textAnchor="middle">
          Approved
        </text>
        <circle cx="85" cy="25" r="15" fill="#10B981" />
        <path d="M78 25 L83 30 L93 20" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      {/* Member 2 - Legal */}
      <g transform="translate(200, 500)">
        <circle cx="50" cy="50" r="50" fill="#6B46C1" />
        <circle cx="50" cy="50" r="40" fill="#1B1537" />
        <text x="50" y="40" fontFamily="Arial" fontSize="30" fontWeight="bold" fill="white" textAnchor="middle">
          AK
        </text>
        <text x="50" y="60" fontFamily="Arial" fontSize="12" fill="white" textAnchor="middle">
          Legal
        </text>
        <rect x="0" y="-60" width="100" height="60" rx="8" fill="#2D2755" />
        <text x="50" y="-35" fontFamily="Arial" fontSize="12" fill="white" textAnchor="middle">
          Reviewing
        </text>
        <text x="50" y="-15" fontFamily="Arial" fontSize="12" fill="#0EA5E9" textAnchor="middle">
          In Progress
        </text>
        <circle cx="85" cy="25" r="15" fill="#0EA5E9" />
        <path d="M80 20 L80 30 M75 25 L85 25" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      {/* Member 3 - Tax */}
      <g transform="translate(850, 300)">
        <circle cx="50" cy="50" r="50" fill="#0EA5E9" />
        <circle cx="50" cy="50" r="40" fill="#1B1537" />
        <text x="50" y="40" fontFamily="Arial" fontSize="30" fontWeight="bold" fill="white" textAnchor="middle">
          TS
        </text>
        <text x="50" y="60" fontFamily="Arial" fontSize="12" fill="white" textAnchor="middle">
          Tax
        </text>
        <rect x="0" y="120" width="100" height="60" rx="8" fill="#2D2755" />
        <text x="50" y="145" fontFamily="Arial" fontSize="12" fill="white" textAnchor="middle">
          Pending
        </text>
        <text x="50" y="165" fontFamily="Arial" fontSize="12" fill="#F59E0B" textAnchor="middle">
          Awaiting
        </text>
        <circle cx="85" cy="25" r="15" fill="#F59E0B" />
        <text x="85" y="30" fontFamily="Arial" fontSize="16" fontWeight="bold" fill="white" textAnchor="middle">
          ?
        </text>
      </g>
      {/* Member 4 - Management */}
      <g transform="translate(850, 500)">
        <circle cx="50" cy="50" r="50" fill="#10B981" />
        <circle cx="50" cy="50" r="40" fill="#1B1537" />
        <text x="50" y="40" fontFamily="Arial" fontSize="30" fontWeight="bold" fill="white" textAnchor="middle">
          RB
        </text>
        <text x="50" y="60" fontFamily="Arial" fontSize="12" fill="white" textAnchor="middle">
          Management
        </text>
        <rect x="0" y="-60" width="100" height="60" rx="8" fill="#2D2755" />
        <text x="50" y="-35" fontFamily="Arial" fontSize="12" fill="white" textAnchor="middle">
          Final Approval
        </text>
        <text x="50" y="-15" fontFamily="Arial" fontSize="12" fill="#F59E0B" textAnchor="middle">
          Waiting
        </text>
        <circle cx="85" cy="25" r="15" fill="#F59E0B" />
        <path d="M85 20 L85 30" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="85" cy="17" r="1" fill="white" />
      </g>
      {/* Connection Lines */}
      <path d="M300 350 L500 350" stroke="#EA3A70" strokeWidth="2" />
      <path d="M300 550 L500 450" stroke="#6B46C1" strokeWidth="2" />
      <path d="M700 350 L850 350" stroke="#0EA5E9" strokeWidth="2" />
      <path d="M700 450 L850 550" stroke="#10B981" strokeWidth="2" />
      {/* Comment Bubbles */}
      <g transform="translate(350, 280)">
        <rect x="0" y="0" width="120" height="40" rx="20" fill="#EA3A70" fillOpacity="0.7" />
        <text x="60" y="25" fontFamily="Arial" fontSize="12" fill="white" textAnchor="middle">
          Numbers verified
        </text>
        <path d="M30 40 L20 55 L10 40" fill="#EA3A70" fillOpacity="0.7" />
      </g>
      <g transform="translate(380, 490)">
        <rect x="0" y="0" width="120" height="40" rx="20" fill="#6B46C1" fillOpacity="0.7" />
        <text x="60" y="25" fontFamily="Arial" fontSize="12" fill="white" textAnchor="middle">
          Checking clause 3.2
        </text>
        <path d="M30 0 L20 -15 L10 0" fill="#6B46C1" fillOpacity="0.7" />
      </g>
      <g transform="translate(730, 280)">
        <rect x="0" y="0" width="120" height="40" rx="20" fill="#0EA5E9" fillOpacity="0.7" />
        <text x="60" y="25" fontFamily="Arial" fontSize="12" fill="white" textAnchor="middle">
          Need tax details
        </text>
        <path d="M90 40 L100 55 L110 40" fill="#0EA5E9" fillOpacity="0.7" />
      </g>
      <g transform="translate(700, 490)">
        <rect x="0" y="0" width="120" height="40" rx="20" fill="#10B981" fillOpacity="0.7" />
        <text x="60" y="25" fontFamily="Arial" fontSize="12" fill="white" textAnchor="middle">
          Final review soon
        </text>
        <path d="M90 0 L100 -15 L110 0" fill="#10B981" fillOpacity="0.7" />
      </g>
      {/* Workflow Status */}
      <g transform="translate(300, 650)">
        <rect x="0" y="0" width="600" height="100" rx="8" fill="#2D2755" />
        <text x="300" y="30" fontFamily="Arial" fontSize="18" fontWeight="bold" fill="white" textAnchor="middle">
          Approval Workflow Status
        </text>
        <circle cx="100" cy="60" r="15" fill="#10B981" />
        <path d="M93 60 L98 65 L108 55" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <text x="100" y="90" fontFamily="Arial" fontSize="14" fill="white" textAnchor="middle">
          Finance
        </text>
        <path d="M115 60 L185 60" stroke="white" strokeWidth="2" />
        <circle cx="200" cy="60" r="15" fill="#0EA5E9" />
        <circle cx="200" cy="60" r="10" fill="#2D2755" />
        <text x="200" y="90" fontFamily="Arial" fontSize="14" fill="white" textAnchor="middle">
          Legal
        </text>
        <path d="M215 60 L285 60" stroke="white" strokeWidth="2" strokeDasharray="4 4" />
        <circle cx="300" cy="60" r="15" fill="#F59E0B" strokeDasharray="4 4" stroke="white" strokeWidth="2" />
        <text x="300" y="90" fontFamily="Arial" fontSize="14" fill="white" textAnchor="middle">
          Tax
        </text>
        <path d="M315 60 L385 60" stroke="white" strokeWidth="2" strokeDasharray="4 4" />
        <circle cx="400" cy="60" r="15" fill="#F59E0B" strokeDasharray="4 4" stroke="white" strokeWidth="2" />
        <text x="400" y="90" fontFamily="Arial" fontSize="14" fill="white" textAnchor="middle">
          Management
        </text>
        <path d="M415 60 L485 60" stroke="white" strokeWidth="2" strokeDasharray="4 4" />
        <circle cx="500" cy="60" r="15" fill="#F59E0B" strokeDasharray="4 4" stroke="white" strokeWidth="2" />
        <text x="500" y="90" fontFamily="Arial" fontSize="14" fill="white" textAnchor="middle">
          Client
        </text>
      </g>
    </svg>;
}