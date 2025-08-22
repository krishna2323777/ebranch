import React from 'react';
export function TaxFilingWorkflowVisual() {
  return <svg width="1200" height="800" viewBox="0 0 1200 800" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Background */}
      <rect width="1200" height="800" rx="12" fill="#1B1537" />
      {/* Decorative elements */}
      <circle cx="600" cy="400" r="350" fill="#2D2755" fillOpacity="0.3" />
      <circle cx="600" cy="400" r="250" fill="#4A2D80" fillOpacity="0.2" />
      {/* Title */}
      <text x="600" y="100" fontFamily="Arial" fontSize="28" fontWeight="bold" fill="white" textAnchor="middle">
        Tax Filing Automation
      </text>
      <text x="600" y="140" fontFamily="Arial" fontSize="18" fill="#B794F4" textAnchor="middle">
        End-to-end tax filing process with compliance checks
      </text>
      {/* Main Workflow */}
      <g transform="translate(200, 200)">
        {/* Process Nodes */}
        {/* Data Collection */}
        <rect x="0" y="0" width="150" height="80" rx="8" fill="#6B46C1" />
        <text x="75" y="30" fontFamily="Arial" fontSize="14" fontWeight="bold" fill="white" textAnchor="middle">
          Data Collection
        </text>
        <text x="75" y="50" fontFamily="Arial" fontSize="12" fill="white" textAnchor="middle">
          Financial Data
        </text>
        <circle cx="130" cy="20" r="12" fill="#10B981" />
        <path d="M123 20 L128 25 L138 15" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        {/* Data Validation */}
        <rect x="200" y="0" width="150" height="80" rx="8" fill="#6B46C1" />
        <text x="275" y="30" fontFamily="Arial" fontSize="14" fontWeight="bold" fill="white" textAnchor="middle">
          Data Validation
        </text>
        <text x="275" y="50" fontFamily="Arial" fontSize="12" fill="white" textAnchor="middle">
          Consistency Checks
        </text>
        <circle cx="330" cy="20" r="12" fill="#10B981" />
        <path d="M323 20 L328 25 L338 15" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        {/* Tax Calculation */}
        <rect x="400" y="0" width="150" height="80" rx="8" fill="#6B46C1" />
        <text x="475" y="30" fontFamily="Arial" fontSize="14" fontWeight="bold" fill="white" textAnchor="middle">
          Tax Calculation
        </text>
        <text x="475" y="50" fontFamily="Arial" fontSize="12" fill="white" textAnchor="middle">
          Automated Formulas
        </text>
        <circle cx="530" cy="20" r="12" fill="#10B981" />
        <path d="M523 20 L528 25 L538 15" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        {/* Form Generation */}
        <rect x="600" y="0" width="150" height="80" rx="8" fill="#0EA5E9" />
        <text x="675" y="30" fontFamily="Arial" fontSize="14" fontWeight="bold" fill="white" textAnchor="middle">
          Form Generation
        </text>
        <text x="675" y="50" fontFamily="Arial" fontSize="12" fill="white" textAnchor="middle">
          Official Tax Forms
        </text>
        <circle cx="730" cy="20" r="12" fill="#0EA5E9" />
        <circle cx="730" cy="20" r="6" fill="#1B1537" />
        {/* Compliance Check */}
        <rect x="300" y="130" width="150" height="80" rx="8" fill="#EA3A70" />
        <text x="375" y="160" fontFamily="Arial" fontSize="14" fontWeight="bold" fill="white" textAnchor="middle">
          Compliance Check
        </text>
        <text x="375" y="180" fontFamily="Arial" fontSize="12" fill="white" textAnchor="middle">
          Regulatory Validation
        </text>
        <circle cx="430" cy="150" r="12" fill="#EA3A70" />
        <text x="430" cy="154" fontFamily="Arial" fontSize="12" fontWeight="bold" fill="white" textAnchor="middle">
          !
        </text>
        {/* Review & Approval */}
        <rect x="500" y="130" width="150" height="80" rx="8" fill="#F59E0B" />
        <text x="575" y="160" fontFamily="Arial" fontSize="14" fontWeight="bold" fill="white" textAnchor="middle">
          Review & Approval
        </text>
        <text x="575" y="180" fontFamily="Arial" fontSize="12" fill="white" textAnchor="middle">
          Accountant Check
        </text>
        <circle cx="630" cy="150" r="12" fill="#F59E0B" strokeDasharray="3 3" stroke="white" strokeWidth="1" />
        {/* E-Filing */}
        <rect x="700" y="130" width="150" height="80" rx="8" fill="#F59E0B" />
        <text x="775" y="160" fontFamily="Arial" fontSize="14" fontWeight="bold" fill="white" textAnchor="middle">
          E-Filing
        </text>
        <text x="775" y="180" fontFamily="Arial" fontSize="12" fill="white" textAnchor="middle">
          Tax Authority Portal
        </text>
        <circle cx="830" cy="150" r="12" fill="#F59E0B" strokeDasharray="3 3" stroke="white" strokeWidth="1" />
        {/* Payment Processing */}
        <rect x="400" y="260" width="150" height="80" rx="8" fill="#F59E0B" />
        <text x="475" y="290" fontFamily="Arial" fontSize="14" fontWeight="bold" fill="white" textAnchor="middle">
          Payment Processing
        </text>
        <text x="475" y="310" fontFamily="Arial" fontSize="12" fill="white" textAnchor="middle">
          Tax Payment
        </text>
        <circle cx="530" cy="280" r="12" fill="#F59E0B" strokeDasharray="3 3" stroke="white" strokeWidth="1" />
        {/* Confirmation & Storage */}
        <rect x="600" y="260" width="150" height="80" rx="8" fill="#F59E0B" />
        <text x="675" y="290" fontFamily="Arial" fontSize="14" fontWeight="bold" fill="white" textAnchor="middle">
          Confirmation
        </text>
        <text x="675" y="310" fontFamily="Arial" fontSize="12" fill="white" textAnchor="middle">
          Filing Proof Storage
        </text>
        <circle cx="730" cy="280" r="12" fill="#F59E0B" strokeDasharray="3 3" stroke="white" strokeWidth="1" />
        {/* Connection Lines */}
        <path d="M150 40 L200 40" stroke="white" strokeWidth="2" />
        <path d="M350 40 L400 40" stroke="white" strokeWidth="2" />
        <path d="M550 40 L600 40" stroke="white" strokeWidth="2" />
        <path d="M675 80 L675 100 L375 100 L375 130" stroke="white" strokeWidth="2" />
        <path d="M450 170 L500 170" stroke="white" strokeWidth="2" />
        <path d="M650 170 L700 170" stroke="white" strokeWidth="2" />
        <path d="M775 210 L775 230 L475 230 L475 260" stroke="white" strokeWidth="2" />
        <path d="M550 300 L600 300" stroke="white" strokeWidth="2" />
        {/* Connection Arrows */}
        <path d="M190 40 L200 40 L195 35" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M190 40 L200 40 L195 45" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M390 40 L400 40 L395 35" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M390 40 L400 40 L395 45" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M590 40 L600 40 L595 35" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M590 40 L600 40 L595 45" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M375 120 L375 130 L380 125" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M375 120 L375 130 L370 125" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M490 170 L500 170 L495 165" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M490 170 L500 170 L495 175" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M690 170 L700 170 L695 165" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M690 170 L700 170 L695 175" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M475 250 L475 260 L480 255" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M475 250 L475 260 L470 255" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M590 300 L600 300 L595 295" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M590 300 L600 300 L595 305" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      {/* Current Step Focus */}
      <g transform="translate(250, 500)">
        <rect x="0" y="0" width="700" height="200" rx="8" fill="#2D2755" />
        <text x="350" y="30" fontFamily="Arial" fontSize="18" fontWeight="bold" fill="white" textAnchor="middle">
          Current Step: Compliance Check
        </text>
        {/* Compliance Check Details */}
        <g transform="translate(50, 60)">
          {/* Check 1 */}
          <rect x="0" y="0" width="140" height="40" rx="4" fill="#EA3A70" fillOpacity="0.7" />
          <text x="70" y="25" fontFamily="Arial" fontSize="12" fill="white" textAnchor="middle">
            Jurisdiction Rules
          </text>
          <circle cx="15" cy="20" r="8" fill="#10B981" />
          <path d="M11 20 L14 23 L19 18" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          {/* Check 2 */}
          <rect x="160" y="0" width="140" height="40" rx="4" fill="#EA3A70" fillOpacity="0.7" />
          <text x="230" y="25" fontFamily="Arial" fontSize="12" fill="white" textAnchor="middle">
            Deduction Limits
          </text>
          <circle cx="175" cy="20" r="8" fill="#10B981" />
          <path d="M171 20 L174 23 L179 18" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          {/* Check 3 */}
          <rect x="320" y="0" width="140" height="40" rx="4" fill="#EA3A70" fillOpacity="0.7" />
          <text x="390" y="25" fontFamily="Arial" fontSize="12" fill="white" textAnchor="middle">
            Filing Deadlines
          </text>
          <circle cx="335" cy="20" r="8" fill="#10B981" />
          <path d="M331 20 L334 23 L339 18" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          {/* Check 4 */}
          <rect x="480" y="0" width="140" height="40" rx="4" fill="#EA3A70" fillOpacity="0.7" />
          <text x="550" y="25" fontFamily="Arial" fontSize="12" fill="white" textAnchor="middle">
            Tax Rate Validation
          </text>
          <circle cx="495" cy="20" r="8" fill="#0EA5E9" />
          <circle cx="495" cy="20" r="4" fill="#1B1537" />
          {/* Check 5 */}
          <rect x="0" y="60" width="140" height="40" rx="4" fill="#EA3A70" fillOpacity="0.7" />
          <text x="70" y="85" fontFamily="Arial" fontSize="12" fill="white" textAnchor="middle">
            Required Attachments
          </text>
          <circle cx="15" cy="80" r="8" fill="#EA3A70" />
          <text x="15" cy="84" fontFamily="Arial" fontSize="10" fontWeight="bold" fill="white" textAnchor="middle">
            !
          </text>
          {/* Check 6 */}
          <rect x="160" y="60" width="140" height="40" rx="4" fill="#EA3A70" fillOpacity="0.7" />
          <text x="230" y="85" fontFamily="Arial" fontSize="12" fill="white" textAnchor="middle">
            Digital Signature
          </text>
          <circle cx="175" cy="80" r="8" fill="#EA3A70" />
          <text x="175" cy="84" fontFamily="Arial" fontSize="10" fontWeight="bold" fill="white" textAnchor="middle">
            !
          </text>
          {/* Check 7 */}
          <rect x="320" y="60" width="140" height="40" rx="4" fill="#EA3A70" fillOpacity="0.7" />
          <text x="390" y="85" fontFamily="Arial" fontSize="12" fill="white" textAnchor="middle">
            Format Compliance
          </text>
          <circle cx="335" cy="80" r="8" fill="#0EA5E9" />
          <circle cx="335" cy="80" r="4" fill="#1B1537" />
          {/* Check 8 */}
          <rect x="480" y="60" width="140" height="40" rx="4" fill="#EA3A70" fillOpacity="0.7" />
          <text x="550" y="85" fontFamily="Arial" fontSize="12" fill="white" textAnchor="middle">
            Cross-Reference Check
          </text>
          <circle cx="495" cy="80" r="8" fill="#F59E0B" strokeDasharray="2 2" stroke="white" strokeWidth="1" />
        </g>
      </g>
      {/* Legend */}
      <rect x="300" y="720" width="600" height="50" rx="8" fill="#2D2755" fillOpacity="0.7" />
      <circle cx="340" cy="745" r="8" fill="#10B981" />
      <text x="360" y="748" fontFamily="Arial" fontSize="14" fill="white">
        Completed
      </text>
      <circle cx="460" cy="745" r="8" fill="#0EA5E9" />
      <circle cx="460" cy="745" r="4" fill="#1B1537" />
      <text x="480" y="748" fontFamily="Arial" fontSize="14" fill="white">
        In Progress
      </text>
      <circle cx="580" cy="745" r="8" fill="#EA3A70" />
      <text x="580" cy="745" fontFamily="Arial" fontSize="10" fontWeight="bold" fill="white" textAnchor="middle">
        !
      </text>
      <text x="600" y="748" fontFamily="Arial" fontSize="14" fill="white">
        Action Required
      </text>
      <circle cx="720" cy="745" r="8" fill="#F59E0B" strokeDasharray="2 2" stroke="white" strokeWidth="1" />
      <text x="740" y="748" fontFamily="Arial" fontSize="14" fill="white">
        Pending
      </text>
    </svg>;
}