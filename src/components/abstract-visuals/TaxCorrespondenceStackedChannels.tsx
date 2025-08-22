import React, { useEffect, useState } from 'react';
export function TaxCorrespondenceStackedChannels() {
  const [animationState, setAnimationState] = useState(0);
  // Auto-play animation sequence
  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimationState(prev => prev < 5 ? prev + 1 : 0);
    }, 2000);
    return () => clearTimeout(timer);
  }, [animationState]);
  return <svg width="1200" height="800" viewBox="0 0 1200 800" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Background */}
      <rect width="1200" height="800" rx="12" fill="#0A0826" />
      <rect x="40" y="40" width="1120" height="720" rx="8" fill="#1B1537" />
      {/* Title */}
      <text x="600" y="90" fontFamily="Arial" fontSize="28" fontWeight="bold" fill="white" textAnchor="middle">
        Stacked Channels for Tax Correspondence
      </text>
      <text x="600" y="130" fontFamily="Arial" fontSize="18" fill="#B794F4" textAnchor="middle">
        Automatically organize documents by context instead of chronology
      </text>
      {/* Inbox System */}
      <rect x="100" y="180" width="1000" height="500" rx="8" fill="#2D2755" fillOpacity="0.6" />
      {/* Left panel - Stacked channels */}
      <rect x="120" y="200" width="300" height="460" rx="8" fill="#1B1537" stroke="#4A2D80" strokeWidth="1" />
      <text x="270" y="230" fontFamily="Arial" fontSize="16" fontWeight="600" fill="white" textAnchor="middle">
        Tax Correspondence Channels
      </text>
      {/* Channel 1 - VAT Returns */}
      <rect x="140" y="250" width="260" height="70" rx="6" fill={animationState >= 2 ? '#10B981' : '#2D2755'} fillOpacity={animationState >= 2 ? '1' : '0.6'} stroke={animationState >= 2 ? '#10B981' : '#4A2D80'} strokeWidth="1" />
      <text x="160" y="280" fontFamily="Arial" fontSize="16" fontWeight="600" fill="white">
        VAT Returns
      </text>
      <text x="160" y="300" fontFamily="Arial" fontSize="12" fill={animationState >= 2 ? 'white' : '#B794F4'}>
        Quarterly filings & correspondence
      </text>
      <circle cx="380" cy="280" r="15" fill={animationState >= 2 ? 'white' : '#2D2755'} />
      <text x="380" y="285" fontFamily="Arial" fontSize="14" fontWeight="bold" fill={animationState >= 2 ? '#10B981' : '#B794F4'} textAnchor="middle">
        {animationState >= 2 ? '1' : '0'}
      </text>
      {/* Channel 2 - Corporate Tax */}
      <rect x="140" y="330" width="260" height="70" rx="6" fill="#2D2755" fillOpacity="0.6" stroke="#4A2D80" strokeWidth="1" />
      <text x="160" y="360" fontFamily="Arial" fontSize="16" fontWeight="600" fill="white">
        Corporate Tax
      </text>
      <text x="160" y="380" fontFamily="Arial" fontSize="12" fill="#B794F4">
        Annual filings & assessments
      </text>
      <circle cx="380" cy="360" r="15" fill="#2D2755" />
      <text x="380" y="365" fontFamily="Arial" fontSize="14" fontWeight="bold" fill="#B794F4" textAnchor="middle">
        0
      </text>
      {/* Channel 3 - Tax Audits */}
      <rect x="140" y="410" width="260" height="70" rx="6" fill="#2D2755" fillOpacity="0.6" stroke="#4A2D80" strokeWidth="1" />
      <text x="160" y="440" fontFamily="Arial" fontSize="16" fontWeight="600" fill="white">
        Tax Audits
      </text>
      <text x="160" y="460" fontFamily="Arial" fontSize="12" fill="#B794F4">
        Audit requests & documentation
      </text>
      <circle cx="380" cy="440" r="15" fill="#2D2755" />
      <text x="380" y="445" fontFamily="Arial" fontSize="14" fontWeight="bold" fill="#B794F4" textAnchor="middle">
        0
      </text>
      {/* Channel 4 - International Tax */}
      <rect x="140" y="490" width="260" height="70" rx="6" fill="#2D2755" fillOpacity="0.6" stroke="#4A2D80" strokeWidth="1" />
      <text x="160" y="520" fontFamily="Arial" fontSize="16" fontWeight="600" fill="white">
        International Tax
      </text>
      <text x="160" y="540" fontFamily="Arial" fontSize="12" fill="#B794F4">
        Cross-border tax matters
      </text>
      <circle cx="380" cy="520" r="15" fill="#2D2755" />
      <text x="380" y="525" fontFamily="Arial" fontSize="14" fontWeight="bold" fill="#B794F4" textAnchor="middle">
        0
      </text>
      {/* Animation for document arrival */}
      <g style={{
      opacity: animationState >= 1 ? 1 : 0,
      transition: 'opacity 0.5s ease-in-out'
    }}>
        <rect x="450" y="200" width="320" height="120" rx="8" fill="#4A2D80" stroke="#EA3A70" strokeWidth={animationState === 1 ? '2' : '0'} />
        <text x="470" y="230" fontFamily="Arial" fontSize="16" fontWeight="600" fill="white">
          New Document Received
        </text>
        <text x="470" y="255" fontFamily="Arial" fontSize="14" fill="#B794F4">
          From: Tax Authority
        </text>
        <text x="470" y="280" fontFamily="Arial" fontSize="14" fill="#B794F4">
          Subject: VAT Return Reminder Q2 2023
        </text>
        <text x="470" y="305" fontFamily="Arial" fontSize="14" fill="#EA3A70">
          Due in 14 days
        </text>
      </g>
      {/* AI Analysis and Categorization */}
      <g style={{
      opacity: animationState === 2 ? 1 : 0,
      transition: 'opacity 0.5s ease-in-out'
    }}>
        <rect x="450" y="330" width="320" height="150" rx="8" fill="#4A2D80" />
        <text x="610" y="360" fontFamily="Arial" fontSize="16" fontWeight="600" fill="white" textAnchor="middle">
          AI Analysis in Progress
        </text>
        {/* AI "Brain" visualization */}
        <circle cx="610" cy="410" r="40" fill="#6B46C1" fillOpacity="0.7" />
        <circle cx="610" cy="410" r="30" fill="#EA3A70" fillOpacity="0.6" />
        <circle cx="610" cy="410" r="20" fill="#10B981" fillOpacity="0.5" />
        {/* Neural connections */}
        <line x1="570" y1="390" x2="650" y2="430" stroke="white" strokeWidth="1" strokeOpacity="0.5" />
        <line x1="570" y1="430" x2="650" y2="390" stroke="white" strokeWidth="1" strokeOpacity="0.5" />
        <line x1="590" y1="380" x2="630" y2="440" stroke="white" strokeWidth="1" strokeOpacity="0.5" />
        <line x1="590" y1="440" x2="630" y2="380" stroke="white" strokeWidth="1" strokeOpacity="0.5" />
        {/* Text labels */}
        <text x="610" y="405" fontFamily="Arial" fontSize="12" fontWeight="bold" fill="white" textAnchor="middle">
          Analyzing
        </text>
        <text x="610" y="420" fontFamily="Arial" fontSize="12" fontWeight="bold" fill="white" textAnchor="middle">
          Content
        </text>
        <text x="610" y="460" fontFamily="Arial" fontSize="12" fill="#B794F4" textAnchor="middle">
          Identifying document type and context...
        </text>
      </g>
      {/* Document Stack View */}
      <g style={{
      opacity: animationState >= 3 ? 1 : 0,
      transition: 'opacity 0.5s ease-in-out'
    }}>
        <rect x="450" y="200" width="630" height="460" rx="8" fill="#1B1537" stroke="#4A2D80" strokeWidth="1" />
        <text x="765" y="230" fontFamily="Arial" fontSize="18" fontWeight="600" fill="white" textAnchor="middle">
          VAT Returns - Contextual Stack
        </text>
        {/* New document */}
        <rect x="480" y="260" width="570" height="80" rx="6" fill="#10B981" fillOpacity="0.2" stroke="#10B981" strokeWidth="2" />
        <rect x="480" y="260" width="8" height="80" rx="4" fill="#EA3A70" />
        <text x="500" y="285" fontFamily="Arial" fontSize="16" fontWeight="600" fill="white">
          VAT Return Reminder Q2 2023
        </text>
        <text x="500" y="310" fontFamily="Arial" fontSize="14" fill="#B794F4">
          Tax Authority • Received today • Due in 14 days
        </text>
        <rect x="950" y="275" width="80" height="24" rx="12" fill="#EA3A70" fillOpacity="0.2" />
        <text x="990" y="291" fontFamily="Arial" fontSize="12" fontWeight="500" fill="#EA3A70" textAnchor="middle">
          New
        </text>
        {/* Connected document 1 */}
        <rect x="480" y="350" width="570" height="80" rx="6" fill={animationState >= 4 ? '#4A2D80' : '#2D2755'} fillOpacity="0.6" stroke={animationState >= 4 ? '#10B981' : '#4A2D80'} strokeWidth="1" />
        <rect x="480" y="350" width="8" height="80" rx="4" fill="#10B981" />
        <text x="500" y="375" fontFamily="Arial" fontSize="16" fontWeight="600" fill="white">
          VAT Return Q1 2023
        </text>
        <text x="500" y="400" fontFamily="Arial" fontSize="14" fill="#B794F4">
          Filed on Apr 15, 2023 • Confirmation #VAT-2023-Q1
        </text>
        <rect x="950" y="365" width="80" height="24" rx="12" fill="#10B981" fillOpacity="0.2" />
        <text x="990" y="381" fontFamily="Arial" fontSize="12" fontWeight="500" fill="#10B981" textAnchor="middle">
          Filed
        </text>
        {/* Connected document 2 */}
        <rect x="480" y="440" width="570" height="80" rx="6" fill={animationState >= 4 ? '#4A2D80' : '#2D2755'} fillOpacity="0.6" stroke={animationState >= 4 ? '#10B981' : '#4A2D80'} strokeWidth="1" />
        <rect x="480" y="440" width="8" height="80" rx="4" fill="#10B981" />
        <text x="500" y="465" fontFamily="Arial" fontSize="16" fontWeight="600" fill="white">
          VAT Calculation Spreadsheet Q2 2023
        </text>
        <text x="500" y="490" fontFamily="Arial" fontSize="14" fill="#B794F4">
          Updated on Jun 10, 2023 • Finance Department
        </text>
        <rect x="950" y="455" width="80" height="24" rx="12" fill="#6B46C1" fillOpacity="0.2" />
        <text x="990" y="471" fontFamily="Arial" fontSize="12" fontWeight="500" fill="#6B46C1" textAnchor="middle">
          Ready
        </text>
        {/* Connected document 3 */}
        <rect x="480" y="530" width="570" height="80" rx="6" fill={animationState >= 4 ? '#4A2D80' : '#2D2755'} fillOpacity="0.6" stroke={animationState >= 4 ? '#10B981' : '#4A2D80'} strokeWidth="1" />
        <rect x="480" y="530" width="8" height="80" rx="4" fill="#10B981" />
        <text x="500" y="555" fontFamily="Arial" fontSize="16" fontWeight="600" fill="white">
          VAT Filing Process Documentation
        </text>
        <text x="500" y="580" fontFamily="Arial" fontSize="14" fill="#B794F4">
          Last updated Jan 5, 2023 • Compliance Team
        </text>
        <rect x="950" y="545" width="80" height="24" rx="12" fill="#0EA5E9" fillOpacity="0.2" />
        <text x="990" y="561" fontFamily="Arial" fontSize="12" fontWeight="500" fill="#0EA5E9" textAnchor="middle">
          Process
        </text>
      </g>
      {/* Connection lines between documents */}
      <g style={{
      opacity: animationState >= 4 ? 1 : 0,
      transition: 'opacity 0.5s ease-in-out'
    }}>
        <line x1="600" y1="340" x2="600" y2="350" stroke="#10B981" strokeWidth="2" strokeDasharray="4 4" />
        <line x1="600" y1="430" x2="600" y2="440" stroke="#10B981" strokeWidth="2" strokeDasharray="4 4" />
        <line x1="600" y1="520" x2="600" y2="530" stroke="#10B981" strokeWidth="2" strokeDasharray="4 4" />
      </g>
      {/* Benefits callouts */}
      <g style={{
      opacity: animationState >= 5 ? 1 : 0,
      transition: 'opacity 0.5s ease-in-out'
    }}>
        <rect x="150" y="600" width="900" height="110" rx="8" fill="#2D2755" fillOpacity="0.7" />
        {/* Benefit 1 */}
        <circle cx="200" cy="630" r="15" fill="#EA3A70" fillOpacity="0.8" />
        <text x="200" y="635" fontFamily="Arial" fontSize="16" fontWeight="bold" fill="white" textAnchor="middle">
          1
        </text>
        <text x="230" y="635" fontFamily="Arial" fontSize="14" fontWeight="600" fill="white">
          70% Faster Retrieval
        </text>
        {/* Benefit 2 */}
        <circle cx="450" cy="630" r="15" fill="#10B981" fillOpacity="0.8" />
        <text x="450" y="635" fontFamily="Arial" fontSize="16" fontWeight="bold" fill="white" textAnchor="middle">
          2
        </text>
        <text x="480" y="635" fontFamily="Arial" fontSize="14" fontWeight="600" fill="white">
          No Missed Deadlines
        </text>
        {/* Benefit 3 */}
        <circle cx="700" cy="630" r="15" fill="#6B46C1" fillOpacity="0.8" />
        <text x="700" y="635" fontFamily="Arial" fontSize="16" fontWeight="bold" fill="white" textAnchor="middle">
          3
        </text>
        <text x="730" y="635" fontFamily="Arial" fontSize="14" fontWeight="600" fill="white">
          Complete Audit Trails
        </text>
        {/* Benefit 4 */}
        <circle cx="200" cy="670" r="15" fill="#0EA5E9" fillOpacity="0.8" />
        <text x="200" y="675" fontFamily="Arial" fontSize="16" fontWeight="bold" fill="white" textAnchor="middle">
          4
        </text>
        <text x="230" y="675" fontFamily="Arial" fontSize="14" fontWeight="600" fill="white">
          Instant Status Visibility
        </text>
        {/* Testimonial */}
        <text x="600" y="675" fontFamily="Arial" fontSize="14" fontStyle="italic" fill="#B794F4" textAnchor="middle">
          "I used to spend Fridays hunting for tax documents. Now I spend that
          time advising clients instead."
        </text>
      </g>
      {/* Animation state indicator */}
      <g transform="translate(600, 730)">
        <circle cx="-40" cy="0" r="5" fill={animationState === 0 ? '#EA3A70' : '#4A2D80'} />
        <circle cx="-20" cy="0" r="5" fill={animationState === 1 ? '#EA3A70' : '#4A2D80'} />
        <circle cx="0" cy="0" r="5" fill={animationState === 2 ? '#EA3A70' : '#4A2D80'} />
        <circle cx="20" cy="0" r="5" fill={animationState === 3 ? '#EA3A70' : '#4A2D80'} />
        <circle cx="40" cy="0" r="5" fill={animationState === 4 ? '#EA3A70' : '#4A2D80'} />
        <circle cx="60" cy="0" r="5" fill={animationState === 5 ? '#EA3A70' : '#4A2D80'} />
      </g>
    </svg>;
}