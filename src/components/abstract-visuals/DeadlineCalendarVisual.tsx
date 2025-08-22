import React from 'react';
export function DeadlineCalendarVisual() {
  return <svg width="1200" height="800" viewBox="0 0 1200 800" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Background */}
      <rect width="1200" height="800" rx="12" fill="#F8F9FC" />
      {/* Header */}
      <rect width="1200" height="70" rx="12" fill="#1B1537" />
      <circle cx="45" cy="35" r="20" fill="#EA3A70" />
      <path d="M35 35H55M45 25V45" stroke="white" strokeWidth="2" strokeLinecap="round" />
      <text x="75" y="42" fontFamily="Arial" fontSize="18" fontWeight="600" fill="white">
        Tax Filing Deadlines
      </text>
      <rect x="1000" y="20" width="150" height="30" rx="6" fill="#1E1B3F" />
      <text x="1075" y="40" fontFamily="Arial" fontSize="14" fill="white" textAnchor="middle">
        Q2 2023
      </text>
      {/* Main Content */}
      <rect x="40" y="100" width="1120" height="660" rx="8" fill="white" stroke="#E2E8F0" strokeWidth="1" />
      {/* Month Navigation */}
      <rect x="80" y="130" width="1040" height="50" rx="8" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="1" />
      <text x="160" y="160" fontFamily="Arial" fontSize="14" fontWeight="500" fill="#64748B" textAnchor="middle">
        April
      </text>
      <text x="280" y="160" fontFamily="Arial" fontSize="14" fontWeight="500" fill="#64748B" textAnchor="middle">
        May
      </text>
      <text x="400" y="160" fontFamily="Arial" fontSize="16" fontWeight="600" fill="#EA3A70" textAnchor="middle">
        June
      </text>
      <text x="520" y="160" fontFamily="Arial" fontSize="14" fontWeight="500" fill="#64748B" textAnchor="middle">
        July
      </text>
      <text x="640" y="160" fontFamily="Arial" fontSize="14" fontWeight="500" fill="#64748B" textAnchor="middle">
        August
      </text>
      <text x="760" y="160" fontFamily="Arial" fontSize="14" fontWeight="500" fill="#64748B" textAnchor="middle">
        September
      </text>
      <text x="880" y="160" fontFamily="Arial" fontSize="14" fontWeight="500" fill="#64748B" textAnchor="middle">
        October
      </text>
      <text x="1000" y="160" fontFamily="Arial" fontSize="14" fontWeight="500" fill="#64748B" textAnchor="middle">
        November
      </text>
      <rect x="390" y="130" width="20" height="50" rx="4" fill="#EA3A70" fillOpacity="0.2" />
      {/* June Calendar */}
      <text x="80" y="220" fontFamily="Arial" fontSize="20" fontWeight="600" fill="#1B1537">
        June 2023
      </text>
      <text x="80" y="250" fontFamily="Arial" fontSize="14" fill="#64748B">
        5 upcoming deadlines
      </text>
      {/* Calendar Grid */}
      <rect x="80" y="280" width="1040" height="360" rx="8" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="1" />
      {/* Calendar Headers */}
      <text x="130" y="310" fontFamily="Arial" fontSize="12" fontWeight="500" fill="#64748B" textAnchor="middle">
        Mon
      </text>
      <text x="280" y="310" fontFamily="Arial" fontSize="12" fontWeight="500" fill="#64748B" textAnchor="middle">
        Tue
      </text>
      <text x="430" y="310" fontFamily="Arial" fontSize="12" fontWeight="500" fill="#64748B" textAnchor="middle">
        Wed
      </text>
      <text x="580" y="310" fontFamily="Arial" fontSize="12" fontWeight="500" fill="#64748B" textAnchor="middle">
        Thu
      </text>
      <text x="730" y="310" fontFamily="Arial" fontSize="12" fontWeight="500" fill="#64748B" textAnchor="middle">
        Fri
      </text>
      <text x="880" y="310" fontFamily="Arial" fontSize="12" fontWeight="500" fill="#64748B" textAnchor="middle">
        Sat
      </text>
      <text x="1030" y="310" fontFamily="Arial" fontSize="12" fontWeight="500" fill="#64748B" textAnchor="middle">
        Sun
      </text>
      <line x1="80" y1="325" x2="1120" y2="325" stroke="#E2E8F0" strokeWidth="1" />
      {/* Calendar Dates - Week 1 */}
      {/* Empty cells for previous month */}
      <rect x="80" y="325" width="100" height="80" rx="0" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="1" />
      <text x="100" y="355" fontFamily="Arial" fontSize="16" fill="#94A3B8">
        29
      </text>
      <rect x="180" y="325" width="100" height="80" rx="0" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="1" />
      <text x="200" y="355" fontFamily="Arial" fontSize="16" fill="#94A3B8">
        30
      </text>
      <rect x="280" y="325" width="100" height="80" rx="0" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="1" />
      <text x="300" y="355" fontFamily="Arial" fontSize="16" fill="#94A3B8">
        31
      </text>
      {/* June dates */}
      <rect x="380" y="325" width="100" height="80" rx="0" fill="white" stroke="#E2E8F0" strokeWidth="1" />
      <text x="400" y="355" fontFamily="Arial" fontSize="16" fill="#1B1537">
        1
      </text>
      <rect x="480" y="325" width="100" height="80" rx="0" fill="white" stroke="#E2E8F0" strokeWidth="1" />
      <text x="500" y="355" fontFamily="Arial" fontSize="16" fill="#1B1537">
        2
      </text>
      <rect x="580" y="325" width="100" height="80" rx="0" fill="white" stroke="#E2E8F0" strokeWidth="1" />
      <text x="600" y="355" fontFamily="Arial" fontSize="16" fill="#1B1537">
        3
      </text>
      <rect x="680" y="325" width="100" height="80" rx="0" fill="white" stroke="#E2E8F0" strokeWidth="1" />
      <text x="700" y="355" fontFamily="Arial" fontSize="16" fill="#1B1537">
        4
      </text>
      {/* Week 2 */}
      <rect x="80" y="405" width="100" height="80" rx="0" fill="white" stroke="#E2E8F0" strokeWidth="1" />
      <text x="100" y="435" fontFamily="Arial" fontSize="16" fill="#1B1537">
        5
      </text>
      <rect x="180" y="405" width="100" height="80" rx="0" fill="white" stroke="#E2E8F0" strokeWidth="1" />
      <text x="200" y="435" fontFamily="Arial" fontSize="16" fill="#1B1537">
        6
      </text>
      <rect x="280" y="405" width="100" height="80" rx="0" fill="white" stroke="#E2E8F0" strokeWidth="1" />
      <text x="300" y="435" fontFamily="Arial" fontSize="16" fill="#1B1537">
        7
      </text>
      <rect x="380" y="405" width="100" height="80" rx="0" fill="white" stroke="#E2E8F0" strokeWidth="1" />
      <text x="400" y="435" fontFamily="Arial" fontSize="16" fill="#1B1537">
        8
      </text>
      <rect x="480" y="405" width="100" height="80" rx="0" fill="white" stroke="#E2E8F0" strokeWidth="1" />
      <text x="500" y="435" fontFamily="Arial" fontSize="16" fill="#1B1537">
        9
      </text>
      <rect x="580" y="405" width="100" height="80" rx="0" fill="white" stroke="#E2E8F0" strokeWidth="1" />
      <text x="600" y="435" fontFamily="Arial" fontSize="16" fill="#1B1537">
        10
      </text>
      <rect x="680" y="405" width="100" height="80" rx="0" fill="white" stroke="#E2E8F0" strokeWidth="1" />
      <text x="700" y="435" fontFamily="Arial" fontSize="16" fill="#1B1537">
        11
      </text>
      {/* Week 3 */}
      <rect x="80" y="485" width="100" height="80" rx="0" fill="white" stroke="#E2E8F0" strokeWidth="1" />
      <text x="100" y="515" fontFamily="Arial" fontSize="16" fill="#1B1537">
        12
      </text>
      <rect x="180" y="485" width="100" height="80" rx="0" fill="white" stroke="#E2E8F0" strokeWidth="1" />
      <text x="200" y="515" fontFamily="Arial" fontSize="16" fill="#1B1537">
        13
      </text>
      <rect x="280" y="485" width="100" height="80" rx="0" fill="white" stroke="#E2E8F0" strokeWidth="1" />
      <text x="300" y="515" fontFamily="Arial" fontSize="16" fill="#1B1537">
        14
      </text>
      <rect x="380" y="485" width="100" height="80" rx="0" fill="white" stroke="#E2E8F0" strokeWidth="1" />
      <text x="400" y="515" fontFamily="Arial" fontSize="16" fill="#1B1537">
        15
      </text>
      <rect x="390" y="445" width="80" height="24" rx="12" fill="#FEE2E2" />
      <text x="430" y="461" fontFamily="Arial" fontSize="10" fontWeight="500" fill="#EF4444" textAnchor="middle">
        VAT Returns
      </text>
      <rect x="480" y="485" width="100" height="80" rx="0" fill="white" stroke="#E2E8F0" strokeWidth="1" />
      <text x="500" y="515" fontFamily="Arial" fontSize="16" fill="#1B1537">
        16
      </text>
      <rect x="580" y="485" width="100" height="80" rx="0" fill="white" stroke="#E2E8F0" strokeWidth="1" />
      <text x="600" y="515" fontFamily="Arial" fontSize="16" fill="#1B1537">
        17
      </text>
      <rect x="680" y="485" width="100" height="80" rx="0" fill="white" stroke="#E2E8F0" strokeWidth="1" />
      <text x="700" y="515" fontFamily="Arial" fontSize="16" fill="#1B1537">
        18
      </text>
      {/* Additional weeks and deadline indicators */}
      <rect x="780" y="325" width="100" height="80" rx="0" fill="white" stroke="#E2E8F0" strokeWidth="1" />
      <text x="800" y="355" fontFamily="Arial" fontSize="16" fill="#1B1537">
        5
      </text>
      <rect x="880" y="325" width="100" height="80" rx="0" fill="white" stroke="#E2E8F0" strokeWidth="1" />
      <text x="900" y="355" fontFamily="Arial" fontSize="16" fill="#1B1537">
        6
      </text>
      <rect x="980" y="325" width="100" height="80" rx="0" fill="white" stroke="#E2E8F0" strokeWidth="1" />
      <text x="1000" y="355" fontFamily="Arial" fontSize="16" fill="#1B1537">
        7
      </text>
      <rect x="780" y="405" width="100" height="80" rx="0" fill="white" stroke="#E2E8F0" strokeWidth="1" />
      <text x="800" y="435" fontFamily="Arial" fontSize="16" fill="#1B1537">
        12
      </text>
      <rect x="880" y="405" width="100" height="80" rx="0" fill="white" stroke="#E2E8F0" strokeWidth="1" />
      <text x="900" y="435" fontFamily="Arial" fontSize="16" fill="#1B1537">
        13
      </text>
      <rect x="980" y="405" width="100" height="80" rx="0" fill="white" stroke="#E2E8F0" strokeWidth="1" />
      <text x="1000" y="435" fontFamily="Arial" fontSize="16" fill="#1B1537">
        14
      </text>
      <rect x="780" y="485" width="100" height="80" rx="0" fill="white" stroke="#E2E8F0" strokeWidth="1" />
      <text x="800" y="515" fontFamily="Arial" fontSize="16" fill="#1B1537">
        19
      </text>
      <rect x="880" y="485" width="100" height="80" rx="0" fill="white" stroke="#E2E8F0" strokeWidth="1" />
      <text x="900" y="515" fontFamily="Arial" fontSize="16" fill="#1B1537">
        20
      </text>
      <rect x="980" y="485" width="100" height="80" rx="0" fill="white" stroke="#E2E8F0" strokeWidth="1" />
      <text x="1000" y="515" fontFamily="Arial" fontSize="16" fill="#1B1537">
        21
      </text>
      {/* Week 4 */}
      <rect x="80" y="565" width="100" height="80" rx="0" fill="white" stroke="#E2E8F0" strokeWidth="1" />
      <text x="100" y="595" fontFamily="Arial" fontSize="16" fill="#1B1537">
        22
      </text>
      <rect x="180" y="565" width="100" height="80" rx="0" fill="white" stroke="#E2E8F0" strokeWidth="1" />
      <text x="200" y="595" fontFamily="Arial" fontSize="16" fill="#1B1537">
        23
      </text>
      <rect x="280" y="565" width="100" height="80" rx="0" fill="white" stroke="#E2E8F0" strokeWidth="1" />
      <text x="300" y="595" fontFamily="Arial" fontSize="16" fill="#1B1537">
        24
      </text>
      <rect x="380" y="565" width="100" height="80" rx="0" fill="white" stroke="#E2E8F0" strokeWidth="1" />
      <text x="400" y="595" fontFamily="Arial" fontSize="16" fill="#1B1537">
        25
      </text>
      <rect x="480" y="565" width="100" height="80" rx="0" fill="white" stroke="#E2E8F0" strokeWidth="1" />
      <text x="500" y="595" fontFamily="Arial" fontSize="16" fill="#1B1537">
        26
      </text>
      <rect x="580" y="565" width="100" height="80" rx="0" fill="white" stroke="#E2E8F0" strokeWidth="1" />
      <text x="600" y="595" fontFamily="Arial" fontSize="16" fill="#1B1537">
        27
      </text>
      <rect x="680" y="565" width="100" height="80" rx="0" fill="white" stroke="#E2E8F0" strokeWidth="1" />
      <text x="700" y="595" fontFamily="Arial" fontSize="16" fill="#1B1537">
        28
      </text>
      <rect x="780" y="565" width="100" height="80" rx="0" fill="white" stroke="#E2E8F0" strokeWidth="1" />
      <text x="800" y="595" fontFamily="Arial" fontSize="16" fill="#1B1537">
        29
      </text>
      <rect x="880" y="565" width="100" height="80" rx="0" fill="white" stroke="#E2E8F0" strokeWidth="1" />
      <text x="900" y="595" fontFamily="Arial" fontSize="16" fill="#1B1537">
        30
      </text>
      <rect x="890" y="525" width="80" height="24" rx="12" fill="#FEF3C7" />
      <text x="930" y="541" fontFamily="Arial" fontSize="10" fontWeight="500" fill="#F59E0B" textAnchor="middle">
        Corp. Tax
      </text>
      {/* Empty cell for next month */}
      <rect x="980" y="565" width="100" height="80" rx="0" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="1" />
      <text x="1000" y="595" fontFamily="Arial" fontSize="16" fill="#94A3B8">
        1
      </text>
      {/* Upcoming Deadlines Section */}
      <text x="80" y="680" fontFamily="Arial" fontSize="16" fontWeight="600" fill="#1B1537">
        Upcoming Deadlines
      </text>
      <rect x="80" y="700" width="340" height="60" rx="6" fill="white" stroke="#E2E8F0" strokeWidth="1" />
      <rect x="80" y="700" width="6" height="60" rx="3" fill="#EF4444" />
      <text x="100" y="725" fontFamily="Arial" fontSize="14" fontWeight="500" fill="#1B1537">
        VAT Returns Q1 2023
      </text>
      <text x="100" y="745" fontFamily="Arial" fontSize="12" fill="#64748B">
        Due: June 15, 2023
      </text>
      <rect x="280" y="720" width="120" height="24" rx="12" fill="#FEE2E2" />
      <text x="340" y="736" fontFamily="Arial" fontSize="12" fontWeight="500" fill="#EF4444" textAnchor="middle">
        3 days left
      </text>
      <rect x="440" y="700" width="340" height="60" rx="6" fill="white" stroke="#E2E8F0" strokeWidth="1" />
      <rect x="440" y="700" width="6" height="60" rx="3" fill="#F59E0B" />
      <text x="460" y="725" fontFamily="Arial" fontSize="14" fontWeight="500" fill="#1B1537">
        Corporate Tax Payment Q2
      </text>
      <text x="460" y="745" fontFamily="Arial" fontSize="12" fill="#64748B">
        Due: June 30, 2023
      </text>
      <rect x="640" y="720" width="120" height="24" rx="12" fill="#FEF3C7" />
      <text x="700" y="736" fontFamily="Arial" fontSize="12" fontWeight="500" fill="#F59E0B" textAnchor="middle">
        18 days left
      </text>
      <rect x="800" y="700" width="340" height="60" rx="6" fill="white" stroke="#E2E8F0" strokeWidth="1" />
      <rect x="800" y="700" width="6" height="60" rx="3" fill="#10B981" />
      <text x="820" y="725" fontFamily="Arial" fontSize="14" fontWeight="500" fill="#1B1537">
        Annual Accounts Filing
      </text>
      <text x="820" y="745" fontFamily="Arial" fontSize="12" fill="#64748B">
        Due: July 31, 2023
      </text>
      <rect x="1000" y="720" width="120" height="24" rx="12" fill="#DCFCE7" />
      <text x="1060" y="736" fontFamily="Arial" fontSize="12" fontWeight="500" fill="#10B981" textAnchor="middle">
        49 days left
      </text>
    </svg>;
}