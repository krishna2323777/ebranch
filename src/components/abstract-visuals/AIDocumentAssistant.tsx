import React from 'react';
export function AIDocumentAssistant() {
  return <svg width="1200" height="800" viewBox="0 0 1200 800" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Background */}
      <rect width="1200" height="800" rx="12" fill="#0A0826" />
      <rect x="40" y="40" width="1120" height="720" rx="8" fill="#1B1537" />
      {/* Header */}
      <rect x="40" y="40" width="1120" height="60" rx="8" fill="#2D2755" />
      <text x="80" y="75" fill="#FFFFFF" fontSize="18" fontFamily="Arial" fontWeight="bold">
        AI Document Assistant
      </text>
      {/* Main content layout */}
      <g>
        {/* Left panel - Document view */}
        <rect x="60" y="120" width="540" height="620" rx="8" fill="#0A0826" />
        {/* Document preview */}
        <rect x="80" y="140" width="500" height="580" rx="4" fill="#FFFFFF" />
        {/* Document content */}
        <g transform="translate(100, 160)">
          <rect width="460" height="30" rx="2" fill="#6366F1" fillOpacity="0.1" />
          <text x="10" y="20" fill="#0A0826" fontSize="16" fontFamily="Arial" fontWeight="bold">
            Service Agreement
          </text>
          <rect y="40" width="460" height="2" fill="#0A0826" fillOpacity="0.1" />
          {/* Paragraphs */}
          {Array.from({
          length: 5
        }).map((_, i) => <g key={`para-${i}`} transform={`translate(0, ${i * 80 + 60})`}>
              <rect width="460" height="10" rx="2" fill="#0A0826" fillOpacity="0.1" />
              <rect y="20" width="460" height="10" rx="2" fill="#0A0826" fillOpacity="0.1" />
              <rect y="40" width="300" height="10" rx="2" fill="#0A0826" fillOpacity="0.1" />
              {/* Highlighted text */}
              {i === 1 && <rect y="20" width="150" height="10" rx="2" fill="#EA3A70" fillOpacity="0.3" />}
              {i === 3 && <rect y="0" width="200" height="10" rx="2" fill="#10B981" fillOpacity="0.3" />}
            </g>)}
        </g>
        {/* Document toolbar */}
        <g transform="translate(80, 730)">
          <rect width="500" height="40" rx="4" fill="#2D2755" />
          <g transform="translate(20, 20)">
            <circle r="10" fill="#0A0826" />
            <path d="M-4 0L0 4L4 0" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </g>
          <g transform="translate(60, 20)">
            <circle r="10" fill="#0A0826" />
            <path d="M-4 0L0 -4L4 0" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </g>
          <text x="100" y="25" fill="#FFFFFF" fontSize="14" fontFamily="Arial">
            Page 1 of 5
          </text>
          <g transform="translate(420, 20)">
            <circle r="10" fill="#0A0826" />
            <path d="M-5 -5L5 5M-5 5L5 -5" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </g>
          <g transform="translate(460, 20)">
            <circle r="10" fill="#0A0826" />
            <path d="M-5 0L5 0M0 -5L0 5" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        </g>
      </g>
      {/* Right panel - AI Assistant */}
      <g transform="translate(620, 120)">
        <rect width="520" height="620" rx="8" fill="#0A0826" />
        {/* Assistant header */}
        <g>
          <rect width="520" height="60" rx="8" fill="#2D2755" />
          <circle cx="40" cy="30" r="20" fill="#EA3A70" />
          <path d="M32 30L40 38L48 30" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <text x="80" y="35" fill="#FFFFFF" fontSize="16" fontFamily="Arial" fontWeight="bold">
            AI Document Assistant
          </text>
        </g>
        {/* Chat messages */}
        <g transform="translate(20, 80)">
          {/* System message */}
          <rect width="480" height="60" rx="8" fill="#2D2755" />
          <text x="20" y="25" fill="#FFFFFF" fontSize="14" fontFamily="Arial" fontWeight="medium">
            How can I help you with this document?
          </text>
          <text x="20" y="45" fill="#FFFFFF" fontSize="12" fontFamily="Arial" opacity="0.6">
            I can summarize, extract key points, or answer questions.
          </text>
          {/* User message */}
          <g transform="translate(0, 80)">
            <rect width="480" height="40" rx="8" fill="#4A2D80" />
            <text x="20" y="25" fill="#FFFFFF" fontSize="14" fontFamily="Arial">
              Explain the highlighted payment terms in section 2.
            </text>
          </g>
          {/* AI response */}
          <g transform="translate(0, 140)">
            <rect width="480" height="120" rx="8" fill="#2D2755" />
            <text x="20" y="25" fill="#FFFFFF" fontSize="14" fontFamily="Arial" fontWeight="medium">
              Payment Terms Analysis:
            </text>
            <text x="20" y="50" fill="#FFFFFF" fontSize="12" fontFamily="Arial">
              The highlighted payment terms specify that payment is due within
              30 days of invoice receipt. Late payments incur a 2% monthly
              interest charge.
            </text>
            <text x="20" y="75" fill="#FFFFFF" fontSize="12" fontFamily="Arial">
              This is a standard Net-30 arrangement, though the late fee is
              slightly higher than the industry average of 1.5%.
            </text>
            <text x="20" y="100" fill="#FFFFFF" fontSize="12" fontFamily="Arial">
              Would you like me to suggest alternative payment terms?
            </text>
          </g>
          {/* User message */}
          <g transform="translate(0, 280)">
            <rect width="480" height="40" rx="8" fill="#4A2D80" />
            <text x="20" y="25" fill="#FFFFFF" fontSize="14" fontFamily="Arial">
              What are the termination conditions?
            </text>
          </g>
          {/* AI response */}
          <g transform="translate(0, 340)">
            <rect width="480" height="100" rx="8" fill="#2D2755" />
            <text x="20" y="25" fill="#FFFFFF" fontSize="14" fontFamily="Arial" fontWeight="medium">
              Termination Conditions:
            </text>
            <text x="20" y="50" fill="#FFFFFF" fontSize="12" fontFamily="Arial">
              The termination conditions are in section 4 (highlighted in
              green). Either party may terminate with 60 days written notice.
            </text>
            <text x="20" y="75" fill="#FFFFFF" fontSize="12" fontFamily="Arial">
              Immediate termination is allowed in case of material breach or
              insolvency.
            </text>
          </g>
        </g>
        {/* Input area */}
        <g transform="translate(20, 560)">
          <rect width="480" height="40" rx="20" fill="#1B1537" stroke="#4A2D80" strokeWidth="1" />
          <text x="20" y="25" fill="#FFFFFF" fontSize="14" fontFamily="Arial" opacity="0.5">
            Ask a question about this document...
          </text>
          <circle cx="460" cy="20" r="15" fill="#EA3A70" />
          <path d="M455 20L465 20M465 20L460 15M465 20L460 25" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </g>
      {/* AI visualization elements */}
      <g opacity="0.4">
        {/* Brain connections */}
        <g transform="translate(600, 400)">
          <circle r="100" fill="none" stroke="#EA3A70" strokeWidth="1" strokeDasharray="4 4" />
          {Array.from({
          length: 8
        }).map((_, i) => {
          const angle = i * Math.PI / 4;
          const x1 = 70 * Math.cos(angle);
          const y1 = 70 * Math.sin(angle);
          const x2 = 100 * Math.cos(angle);
          const y2 = 100 * Math.sin(angle);
          return <line key={`brain-${i}`} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#EA3A70" strokeWidth="1" />;
        })}
          {Array.from({
          length: 12
        }).map((_, i) => {
          const angle = i * Math.PI / 6;
          const x = 70 * Math.cos(angle);
          const y = 70 * Math.sin(angle);
          return <circle key={`node-${i}`} cx={x} cy={y} r="3" fill="#EA3A70" />;
        })}
        </g>
        {/* Document connections */}
        <line x1="330" y1="180" x2="600" y2="330" stroke="#6366F1" strokeWidth="1" strokeDasharray="2 2" />
        <line x1="330" y1="260" x2="600" y2="360" stroke="#EA3A70" strokeWidth="1" strokeDasharray="2 2" />
        <line x1="330" y1="340" x2="600" y2="390" stroke="#10B981" strokeWidth="1" strokeDasharray="2 2" />
        <line x1="330" y1="420" x2="600" y2="420" stroke="#F59E0B" strokeWidth="1" strokeDasharray="2 2" />
        <line x1="330" y1="500" x2="600" y2="450" stroke="#4A2D80" strokeWidth="1" strokeDasharray="2 2" />
        {/* Chat connections */}
        <line x1="600" y1="330" x2="870" y2="180" stroke="#6366F1" strokeWidth="1" strokeDasharray="2 2" />
        <line x1="600" y1="360" x2="870" y2="260" stroke="#EA3A70" strokeWidth="1" strokeDasharray="2 2" />
        <line x1="600" y1="390" x2="870" y2="340" stroke="#10B981" strokeWidth="1" strokeDasharray="2 2" />
        <line x1="600" y1="420" x2="870" y2="420" stroke="#F59E0B" strokeWidth="1" strokeDasharray="2 2" />
        <line x1="600" y1="450" x2="870" y2="500" stroke="#4A2D80" strokeWidth="1" strokeDasharray="2 2" />
      </g>
    </svg>;
}