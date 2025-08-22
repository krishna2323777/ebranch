import React from 'react';
export function WorkflowAutomationComparisonVisual() {
  return <svg width="1200" height="800" viewBox="0 0 1200 800" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Background */}
      <rect width="1200" height="800" rx="12" fill="#F8F9FC" />
      {/* Header */}
      <rect width="1200" height="70" rx="12" fill="#1B1537" />
      <text x="40" y="42" fontFamily="Arial" fontSize="22" fontWeight="600" fill="white">
        Workflow Automation Comparison
      </text>
      <text x="1160" y="42" fontFamily="Arial" fontSize="16" fill="white" opacity="0.8" textAnchor="end">
        Traditional vs Automated
      </text>
      {/* Main Content */}
      <rect x="40" y="100" width="1120" height="660" rx="8" fill="white" stroke="#E2E8F0" strokeWidth="1" />
      {/* Section Title */}
      <text x="80" y="150" fontFamily="Arial" fontSize="24" fontWeight="600" fill="#1B1537">
        Client Onboarding Process
      </text>
      {/* Traditional Process - Left Side */}
      <g transform="translate(80, 180)">
        <text x="0" y="0" fontFamily="Arial" fontSize="20" fontWeight="600" fill="#EA3A70">
          Traditional Process
        </text>
        <text x="0" y="30" fontFamily="Arial" fontSize="14" fill="#64748B">
          7-10 days completion time
        </text>
        {/* Process Steps */}
        <rect x="0" y="60" width="200" height="80" rx="8" fill="#FECDD3" fillOpacity="0.3" stroke="#EA3A70" strokeWidth="1" />
        <text x="100" y="90" fontFamily="Arial" fontSize="16" fontWeight="600" fill="#1B1537" textAnchor="middle">
          Initial Client Contact
        </text>
        <text x="100" y="115" fontFamily="Arial" fontSize="14" fill="#64748B" textAnchor="middle">
          Account Manager
        </text>
        <text x="200" y="130" fontFamily="Arial" fontSize="12" fill="#64748B" textAnchor="end">
          1-2 days
        </text>
        {/* Arrow 1 */}
        <path d="M100 140 L100 160" stroke="#EA3A70" strokeWidth="2" />
        <path d="M95 155 L100 160 L105 155" stroke="#EA3A70" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="0" y="160" width="200" height="80" rx="8" fill="#FECDD3" fillOpacity="0.3" stroke="#EA3A70" strokeWidth="1" />
        <text x="100" y="190" fontFamily="Arial" fontSize="16" fontWeight="600" fill="#1B1537" textAnchor="middle">
          Document Collection
        </text>
        <text x="100" y="215" fontFamily="Arial" fontSize="14" fill="#64748B" textAnchor="middle">
          Client + Admin Staff
        </text>
        <text x="200" y="230" fontFamily="Arial" fontSize="12" fill="#64748B" textAnchor="end">
          3-5 days
        </text>
        {/* Arrow 2 */}
        <path d="M100 240 L100 260" stroke="#EA3A70" strokeWidth="2" />
        <path d="M95 255 L100 260 L105 255" stroke="#EA3A70" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="0" y="260" width="200" height="80" rx="8" fill="#FECDD3" fillOpacity="0.3" stroke="#EA3A70" strokeWidth="1" />
        <text x="100" y="290" fontFamily="Arial" fontSize="16" fontWeight="600" fill="#1B1537" textAnchor="middle">
          KYC Verification
        </text>
        <text x="100" y="315" fontFamily="Arial" fontSize="14" fill="#64748B" textAnchor="middle">
          KYC Officer
        </text>
        <text x="200" y="330" fontFamily="Arial" fontSize="12" fill="#64748B" textAnchor="end">
          1-2 days
        </text>
        {/* Arrow 3 */}
        <path d="M100 340 L100 360" stroke="#EA3A70" strokeWidth="2" />
        <path d="M95 355 L100 360 L105 355" stroke="#EA3A70" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="0" y="360" width="200" height="80" rx="8" fill="#FECDD3" fillOpacity="0.3" stroke="#EA3A70" strokeWidth="1" />
        <text x="100" y="390" fontFamily="Arial" fontSize="16" fontWeight="600" fill="#1B1537" textAnchor="middle">
          Service Agreement
        </text>
        <text x="100" y="415" fontFamily="Arial" fontSize="14" fill="#64748B" textAnchor="middle">
          Legal + Admin
        </text>
        <text x="200" y="430" fontFamily="Arial" fontSize="12" fill="#64748B" textAnchor="end">
          1-2 days
        </text>
        {/* Arrow 4 */}
        <path d="M100 440 L100 460" stroke="#EA3A70" strokeWidth="2" />
        <path d="M95 455 L100 460 L105 455" stroke="#EA3A70" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="0" y="460" width="200" height="80" rx="8" fill="#FECDD3" fillOpacity="0.3" stroke="#EA3A70" strokeWidth="1" />
        <text x="100" y="490" fontFamily="Arial" fontSize="16" fontWeight="600" fill="#1B1537" textAnchor="middle">
          System Setup
        </text>
        <text x="100" y="515" fontFamily="Arial" fontSize="14" fill="#64748B" textAnchor="middle">
          IT + Admin Staff
        </text>
        <text x="200" y="530" fontFamily="Arial" fontSize="12" fill="#64748B" textAnchor="end">
          1 day
        </text>
        {/* Issues */}
        <rect x="0" y="560" width="200" height="120" rx="8" fill="#FEF2F2" stroke="#EA3A70" strokeWidth="1" />
        <text x="100" y="585" fontFamily="Arial" fontSize="16" fontWeight="600" fill="#1B1537" textAnchor="middle">
          Key Issues
        </text>
        <circle cx="20" cy="610" r="4" fill="#EA3A70" />
        <text x="35" y="615" fontFamily="Arial" fontSize="14" fill="#64748B">
          Multiple handoffs
        </text>
        <circle cx="20" cy="635" r="4" fill="#EA3A70" />
        <text x="35" y="640" fontFamily="Arial" fontSize="14" fill="#64748B">
          Error-prone data entry
        </text>
        <circle cx="20" cy="660" r="4" fill="#EA3A70" />
        <text x="35" y="665" fontFamily="Arial" fontSize="14" fill="#64748B">
          Poor client experience
        </text>
      </g>
      {/* Automated Process - Right Side */}
      <g transform="translate(600, 180)">
        <text x="0" y="0" fontFamily="Arial" fontSize="20" fontWeight="600" fill="#10B981">
          Automated Process
        </text>
        <text x="0" y="30" fontFamily="Arial" fontSize="14" fill="#64748B">
          &lt;2 hours completion time
        </text>
        {/* Process Steps */}
        <rect x="0" y="60" width="200" height="80" rx="8" fill="#DCFCE7" fillOpacity="0.3" stroke="#10B981" strokeWidth="1" />
        <text x="100" y="90" fontFamily="Arial" fontSize="16" fontWeight="600" fill="#1B1537" textAnchor="middle">
          Self-Service Portal
        </text>
        <text x="100" y="115" fontFamily="Arial" fontSize="14" fill="#64748B" textAnchor="middle">
          Client
        </text>
        <text x="200" y="130" fontFamily="Arial" fontSize="12" fill="#64748B" textAnchor="end">
          10-15 min
        </text>
        {/* Arrow 1 */}
        <path d="M100 140 L100 160" stroke="#10B981" strokeWidth="2" />
        <path d="M95 155 L100 160 L105 155" stroke="#10B981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="0" y="160" width="200" height="80" rx="8" fill="#DCFCE7" fillOpacity="0.3" stroke="#10B981" strokeWidth="1" />
        <text x="100" y="190" fontFamily="Arial" fontSize="16" fontWeight="600" fill="#1B1537" textAnchor="middle">
          Automated ID Verification
        </text>
        <text x="100" y="215" fontFamily="Arial" fontSize="14" fill="#64748B" textAnchor="middle">
          AI System
        </text>
        <text x="200" y="230" fontFamily="Arial" fontSize="12" fill="#64748B" textAnchor="end">
          30-60 sec
        </text>
        {/* Arrow 2 */}
        <path d="M100 240 L100 260" stroke="#10B981" strokeWidth="2" />
        <path d="M95 255 L100 260 L105 255" stroke="#10B981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="0" y="260" width="200" height="80" rx="8" fill="#DCFCE7" fillOpacity="0.3" stroke="#10B981" strokeWidth="1" />
        <text x="100" y="290" fontFamily="Arial" fontSize="16" fontWeight="600" fill="#1B1537" textAnchor="middle">
          Digital Document Collection
        </text>
        <text x="100" y="315" fontFamily="Arial" fontSize="14" fill="#64748B" textAnchor="middle">
          Client + System
        </text>
        <text x="200" y="330" fontFamily="Arial" fontSize="12" fill="#64748B" textAnchor="end">
          15-30 min
        </text>
        {/* Arrow 3 */}
        <path d="M100 340 L100 360" stroke="#10B981" strokeWidth="2" />
        <path d="M95 355 L100 360 L105 355" stroke="#10B981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="0" y="360" width="200" height="80" rx="8" fill="#DCFCE7" fillOpacity="0.3" stroke="#10B981" strokeWidth="1" />
        <text x="100" y="390" fontFamily="Arial" fontSize="16" fontWeight="600" fill="#1B1537" textAnchor="middle">
          Digital Agreement
        </text>
        <text x="100" y="415" fontFamily="Arial" fontSize="14" fill="#64748B" textAnchor="middle">
          Automated Generation
        </text>
        <text x="200" y="430" fontFamily="Arial" fontSize="12" fill="#64748B" textAnchor="end">
          5 min
        </text>
        {/* Arrow 4 */}
        <path d="M100 440 L100 460" stroke="#10B981" strokeWidth="2" />
        <path d="M95 455 L100 460 L105 455" stroke="#10B981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="0" y="460" width="200" height="80" rx="8" fill="#DCFCE7" fillOpacity="0.3" stroke="#10B981" strokeWidth="1" />
        <text x="100" y="490" fontFamily="Arial" fontSize="16" fontWeight="600" fill="#1B1537" textAnchor="middle">
          Instant Account Activation
        </text>
        <text x="100" y="515" fontFamily="Arial" fontSize="14" fill="#64748B" textAnchor="middle">
          Automated System
        </text>
        <text x="200" y="530" fontFamily="Arial" fontSize="12" fill="#64748B" textAnchor="end">
          &lt;1 min
        </text>
        {/* Benefits */}
        <rect x="0" y="560" width="200" height="120" rx="8" fill="#ECFDF5" stroke="#10B981" strokeWidth="1" />
        <text x="100" y="585" fontFamily="Arial" fontSize="16" fontWeight="600" fill="#1B1537" textAnchor="middle">
          Key Benefits
        </text>
        <circle cx="20" cy="610" r="4" fill="#10B981" />
        <text x="35" y="615" fontFamily="Arial" fontSize="14" fill="#64748B">
          91% client satisfaction
        </text>
        <circle cx="20" cy="635" r="4" fill="#10B981" />
        <text x="35" y="640" fontFamily="Arial" fontSize="14" fill="#64748B">
          Zero data entry errors
        </text>
        <circle cx="20" cy="660" r="4" fill="#10B981" />
        <text x="35" y="665" fontFamily="Arial" fontSize="14" fill="#64748B">
          €65,000 annual savings
        </text>
      </g>
      {/* Comparison Arrow */}
      <g transform="translate(400, 400)">
        <circle cx="50" cy="0" r="40" fill="#6B46C1" fillOpacity="0.2" />
        <circle cx="50" cy="0" r="30" fill="#6B46C1" fillOpacity="0.4" />
        <path d="M30 0 L70 0 M60 -10 L70 0 L60 10" stroke="#6B46C1" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      {/* Bottom Summary */}
      <rect x="80" y="700" width="1040" height="50" rx="8" fill="#EEF2FF" stroke="#6B46C1" strokeWidth="1" />
      <text x="600" y="730" fontFamily="Arial" fontSize="16" fontWeight="600" fill="#1B1537" textAnchor="middle">
        Automation reduces onboarding time by 97% while improving quality and
        client experience
      </text>
    </svg>;
}