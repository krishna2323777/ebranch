import React from 'react';
export function AIAgentOverview() {
  return <svg width="1200" height="800" viewBox="0 0 1200 800" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Background */}
      <rect width="1200" height="800" rx="12" fill="#F8F9FC" />
      {/* Header */}
      <rect width="1200" height="70" rx="12" fill="#1B1537" />
      <circle cx="45" cy="35" r="20" fill="#EA3A70" />
      <path d="M40 30C40 27.5 42.5 25 45 25C47.5 25 50 27.5 50 30C50 32.5 47.5 35 45 35V40M45 45V45.01" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <text x="75" y="42" fontFamily="Arial" fontSize="18" fontWeight="600" fill="white">
        Support Chat
      </text>
      <circle cx="1150" cy="35" r="6" fill="#4ADE80" />
      <text x="1110" y="40" fontFamily="Arial" fontSize="14" fill="white" opacity="0.8">
        Online
      </text>
      {/* Chat Container */}
      <rect x="100" y="100" width="1000" height="650" rx="8" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="1" />
      {/* Chat Messages */}
      <g>
        {/* AI Message 1 */}
        <circle cx="150" cy="150" r="24" fill="#1B1537" />
        <path d="M145 150C145 147.5 147.5 145 150 145C152.5 145 155 147.5 155 150C155 152.5 152.5 155 150 155V160M150 165V165.01" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="190" y="130" width="400" height="80" rx="8" fill="#E0E7FF" />
        <text x="210" y="160" fontFamily="Arial" fontSize="16" fill="#1B1537">
          Hello! I'm your eBranch assistant. How can I help
        </text>
        <text x="210" y="185" fontFamily="Arial" fontSize="16" fill="#1B1537">
          you today with your company administration?
        </text>
      </g>
      {/* User Message */}
      <g>
        <rect x="610" y="230" width="400" height="60" rx="8" fill="#FECDD3" />
        <text x="630" y="265" fontFamily="Arial" fontSize="16" fill="#1B1537">
          I need to update my company's registered address.
        </text>
        <text x="630" y="290" fontFamily="Arial" fontSize="16" fill="#1B1537">
          How do I do that?
        </text>
        <circle cx="1050" cy="260" r="24" fill="#E2E8F0" />
        <path d="M1040 260C1040 255 1045 250 1050 250C1055 250 1060 255 1060 260C1060 265 1055 270 1050 270C1045 270 1040 265 1040 260Z" stroke="#64748B" strokeWidth="2" strokeLinecap="round" />
      </g>
      {/* AI Message 2 */}
      <g>
        <circle cx="150" cy="350" r="24" fill="#1B1537" />
        <path d="M145 350C145 347.5 147.5 345 150 345C152.5 345 155 347.5 155 350C155 352.5 152.5 355 150 355V360M150 365V365.01" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="190" y="310" width="400" height="220" rx="8" fill="#E0E7FF" />
        <text x="210" y="340" fontFamily="Arial" fontSize="16" fill="#1B1537">
          To update your registered address, you'll need to:
        </text>
        <circle cx="220" cy="370" r="4" fill="#1B1537" />
        <text x="235" y="375" fontFamily="Arial" fontSize="16" fill="#1B1537">
          Go to the "Company Details" section
        </text>
        <circle cx="220" cy="400" r="4" fill="#1B1537" />
        <text x="235" y="405" fontFamily="Arial" fontSize="16" fill="#1B1537">
          Click on "Edit Registered Address"
        </text>
        <circle cx="220" cy="430" r="4" fill="#1B1537" />
        <text x="235" y="435" fontFamily="Arial" fontSize="16" fill="#1B1537">
          Enter your new address details
        </text>
        <circle cx="220" cy="460" r="4" fill="#1B1537" />
        <text x="235" y="465" fontFamily="Arial" fontSize="16" fill="#1B1537">
          Upload proof of address (utility bill, lease)
        </text>
        <circle cx="220" cy="490" r="4" fill="#1B1537" />
        <text x="235" y="495" fontFamily="Arial" fontSize="16" fill="#1B1537">
          Submit for approval
        </text>
        <text x="210" y="525" fontFamily="Arial" fontSize="16" fill="#1B1537">
          Would you like me to guide you through this process?
        </text>
      </g>
      {/* User Message 2 */}
      <g>
        <rect x="610" y="550" width="400" height="40" rx="8" fill="#FECDD3" />
        <text x="630" y="575" fontFamily="Arial" fontSize="16" fill="#1B1537">
          Yes, please guide me through it.
        </text>
        <circle cx="1050" cy="560" r="24" fill="#E2E8F0" />
        <path d="M1040 560C1040 555 1045 550 1050 550C1055 550 1060 555 1060 560C1060 565 1055 570 1050 570C1045 570 1040 565 1040 560Z" stroke="#64748B" strokeWidth="2" strokeLinecap="round" />
      </g>
      {/* AI Message 3 */}
      <g>
        <circle cx="150" cy="630" r="24" fill="#1B1537" />
        <path d="M145 630C145 627.5 147.5 625 150 625C152.5 625 155 627.5 155 630C155 632.5 152.5 635 150 635V640M150 645V645.01" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="190" y="610" width="400" height="60" rx="8" fill="#E0E7FF" />
        <text x="210" y="635" fontFamily="Arial" fontSize="16" fill="#1B1537">
          Great! I'll help you update your registered address.
        </text>
        <text x="210" y="660" fontFamily="Arial" fontSize="16" fill="#1B1537">
          First, let me take you to the Company Details section...
        </text>
      </g>
      {/* Message Input */}
      <rect x="150" y="700" width="900" height="50" rx="25" fill="white" stroke="#E2E8F0" strokeWidth="1" />
      <text x="180" y="730" fontFamily="Arial" fontSize="16" fill="#94A3B8">
        Type your message...
      </text>
      <circle cx="1000" cy="725" r="18" fill="#EA3A70" />
      <path d="M995 725L1005 725M1000 720L1000 730" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>;
}