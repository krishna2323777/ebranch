import React from 'react';
export function EntityHealthMonitoringVisual() {
  return <svg width="1200" height="800" viewBox="0 0 1200 800" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Background */}
      <rect width="1200" height="800" rx="12" fill="#F8F9FC" />
      {/* Header */}
      <rect width="1200" height="70" rx="12" fill="#1B1537" />
      <text x="40" y="42" fontFamily="Arial" fontSize="20" fontWeight="600" fill="white">
        Entity Health Monitoring
      </text>
      {/* Main Content */}
      <rect x="40" y="100" width="1120" height="660" rx="8" fill="white" stroke="#E2E8F0" strokeWidth="1" />
      {/* Health Score Overview */}
      <rect x="80" y="140" width="300" height="160" rx="8" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="1" />
      <text x="100" y="170" fontFamily="Arial" fontSize="16" fontWeight="600" fill="#1B1537">
        Overall Health Score
      </text>
      {/* Circular Progress */}
      <circle cx="220" cy="220" r="50" fill="#F1F5F9" />
      <circle cx="220" cy="220" r="50" fill="transparent" stroke="#10B981" strokeWidth="10" strokeDasharray="250 314" />
      <text x="220" y="220" fontFamily="Arial" fontSize="28" fontWeight="700" fill="#1B1537" textAnchor="middle" dominantBaseline="middle">
        80%
      </text>
      <text x="220" y="260" fontFamily="Arial" fontSize="14" fill="#64748B" textAnchor="middle">
        Good Standing
      </text>
      {/* Compliance Score */}
      <rect x="400" y="140" width="300" height="160" rx="8" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="1" />
      <text x="420" y="170" fontFamily="Arial" fontSize="16" fontWeight="600" fill="#1B1537">
        Compliance Score
      </text>
      {/* Circular Progress */}
      <circle cx="540" cy="220" r="50" fill="#F1F5F9" />
      <circle cx="540" cy="220" r="50" fill="transparent" stroke="#2563EB" strokeWidth="10" strokeDasharray="282 314" />
      <text x="540" y="220" fontFamily="Arial" fontSize="28" fontWeight="700" fill="#1B1537" textAnchor="middle" dominantBaseline="middle">
        90%
      </text>
      <text x="540" y="260" fontFamily="Arial" fontSize="14" fill="#64748B" textAnchor="middle">
        Fully Compliant
      </text>
      {/* Financial Health */}
      <rect x="720" y="140" width="300" height="160" rx="8" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="1" />
      <text x="740" y="170" fontFamily="Arial" fontSize="16" fontWeight="600" fill="#1B1537">
        Financial Health
      </text>
      {/* Circular Progress */}
      <circle cx="860" cy="220" r="50" fill="#F1F5F9" />
      <circle cx="860" cy="220" r="50" fill="transparent" stroke="#F59E0B" strokeWidth="10" strokeDasharray="220 314" />
      <text x="860" y="220" fontFamily="Arial" fontSize="28" fontWeight="700" fill="#1B1537" textAnchor="middle" dominantBaseline="middle">
        70%
      </text>
      <text x="860" y="260" fontFamily="Arial" fontSize="14" fill="#64748B" textAnchor="middle">
        Satisfactory
      </text>
      {/* Health Monitoring Chart */}
      <rect x="80" y="320" width="940" height="300" rx="8" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="1" />
      <text x="100" y="350" fontFamily="Arial" fontSize="16" fontWeight="600" fill="#1B1537">
        Entity Health Trend (Last 12 Months)
      </text>
      {/* Chart Grid */}
      <line x1="100" y1="570" x2="900" y2="570" stroke="#E2E8F0" strokeWidth="1" />
      <line x1="100" y1="510" x2="900" y2="510" stroke="#E2E8F0" strokeWidth="1" strokeDasharray="4 4" />
      <line x1="100" y1="450" x2="900" y2="450" stroke="#E2E8F0" strokeWidth="1" strokeDasharray="4 4" />
      <line x1="100" y1="390" x2="900" y2="390" stroke="#E2E8F0" strokeWidth="1" strokeDasharray="4 4" />
      {/* X-Axis Labels */}
      <text x="100" y="590" fontFamily="Arial" fontSize="12" fill="#64748B" textAnchor="middle">
        Apr
      </text>
      <text x="170" y="590" fontFamily="Arial" fontSize="12" fill="#64748B" textAnchor="middle">
        May
      </text>
      <text x="240" y="590" fontFamily="Arial" fontSize="12" fill="#64748B" textAnchor="middle">
        Jun
      </text>
      <text x="310" y="590" fontFamily="Arial" fontSize="12" fill="#64748B" textAnchor="middle">
        Jul
      </text>
      <text x="380" y="590" fontFamily="Arial" fontSize="12" fill="#64748B" textAnchor="middle">
        Aug
      </text>
      <text x="450" y="590" fontFamily="Arial" fontSize="12" fill="#64748B" textAnchor="middle">
        Sep
      </text>
      <text x="520" y="590" fontFamily="Arial" fontSize="12" fill="#64748B" textAnchor="middle">
        Oct
      </text>
      <text x="590" y="590" fontFamily="Arial" fontSize="12" fill="#64748B" textAnchor="middle">
        Nov
      </text>
      <text x="660" y="590" fontFamily="Arial" fontSize="12" fill="#64748B" textAnchor="middle">
        Dec
      </text>
      <text x="730" y="590" fontFamily="Arial" fontSize="12" fill="#64748B" textAnchor="middle">
        Jan
      </text>
      <text x="800" y="590" fontFamily="Arial" fontSize="12" fill="#64748B" textAnchor="middle">
        Feb
      </text>
      <text x="870" y="590" fontFamily="Arial" fontSize="12" fill="#64748B" textAnchor="middle">
        Mar
      </text>
      {/* Y-Axis Labels */}
      <text x="80" y="570" fontFamily="Arial" fontSize="12" fill="#64748B" textAnchor="end">
        50%
      </text>
      <text x="80" y="510" fontFamily="Arial" fontSize="12" fill="#64748B" textAnchor="end">
        65%
      </text>
      <text x="80" y="450" fontFamily="Arial" fontSize="12" fill="#64748B" textAnchor="end">
        80%
      </text>
      <text x="80" y="390" fontFamily="Arial" fontSize="12" fill="#64748B" textAnchor="end">
        95%
      </text>
      {/* Chart Lines */}
      {/* Overall Health Line */}
      <path d="M100 480 L170 490 L240 470 L310 450 L380 460 L450 440 L520 450 L590 430 L660 440 L730 420 L800 430 L870 420" stroke="#10B981" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      {/* Compliance Line */}
      <path d="M100 440 L170 430 L240 420 L310 410 L380 420 L450 400 L520 410 L590 400 L660 410 L730 400 L800 390 L870 400" stroke="#2563EB" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      {/* Financial Health Line */}
      <path d="M100 520 L170 530 L240 510 L310 520 L380 530 L450 510 L520 500 L590 490 L660 500 L730 480 L800 490 L870 470" stroke="#F59E0B" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      {/* Chart Legend */}
      <circle cx="120" cy="620" r="6" fill="#10B981" />
      <text x="140" y="625" fontFamily="Arial" fontSize="14" fill="#1B1537">
        Overall Health
      </text>
      <circle cx="280" cy="620" r="6" fill="#2563EB" />
      <text x="300" y="625" fontFamily="Arial" fontSize="14" fill="#1B1537">
        Compliance
      </text>
      <circle cx="420" cy="620" r="6" fill="#F59E0B" />
      <text x="440" y="625" fontFamily="Arial" fontSize="14" fill="#1B1537">
        Financial Health
      </text>
      {/* Risk Factors */}
      <rect x="1040" y="140" width="120" height="480" rx="8" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="1" />
      <text x="1060" y="170" fontFamily="Arial" fontSize="16" fontWeight="600" fill="#1B1537">
        Risk Factors
      </text>
      <rect x="1060" y="190" width="80" height="50" rx="4" fill="#DCFCE7" />
      <text x="1100" y="220" fontFamily="Arial" fontSize="12" fontWeight="500" fill="#10B981" textAnchor="middle">
        Low Risk
      </text>
      <rect x="1060" y="250" width="80" height="80" rx="4" fill="#FEF3C7" />
      <text x="1100" y="290" fontFamily="Arial" fontSize="12" fontWeight="500" fill="#F59E0B" textAnchor="middle">
        Medium
      </text>
      <text x="1100" y="310" fontFamily="Arial" fontSize="12" fontWeight="500" fill="#F59E0B" textAnchor="middle">
        Risk
      </text>
      <rect x="1060" y="340" width="80" height="50" rx="4" fill="#FEE2E2" />
      <text x="1100" y="370" fontFamily="Arial" fontSize="12" fontWeight="500" fill="#EF4444" textAnchor="middle">
        High Risk
      </text>
      {/* Risk Indicators */}
      <rect x="1060" y="410" width="80" height="30" rx="4" fill="#F1F5F9" />
      <rect x="1060" y="410" width="60" height="30" rx="4" fill="#DCFCE7" />
      <text x="1100" y="430" fontFamily="Arial" fontSize="10" fill="#1B1537" textAnchor="middle">
        Compliance
      </text>
      <rect x="1060" y="450" width="80" height="30" rx="4" fill="#F1F5F9" />
      <rect x="1060" y="450" width="55" height="30" rx="4" fill="#FEF3C7" />
      <text x="1100" y="470" fontFamily="Arial" fontSize="10" fill="#1B1537" textAnchor="middle">
        Financial
      </text>
      <rect x="1060" y="490" width="80" height="30" rx="4" fill="#F1F5F9" />
      <rect x="1060" y="490" width="70" height="30" rx="4" fill="#DCFCE7" />
      <text x="1100" y="510" fontFamily="Arial" fontSize="10" fill="#1B1537" textAnchor="middle">
        Regulatory
      </text>
      <rect x="1060" y="530" width="80" height="30" rx="4" fill="#F1F5F9" />
      <rect x="1060" y="530" width="65" height="30" rx="4" fill="#DCFCE7" />
      <text x="1100" y="550" fontFamily="Arial" fontSize="10" fill="#1B1537" textAnchor="middle">
        Operational
      </text>
      {/* Health Improvement Recommendations */}
      <rect x="80" y="640" width="1080" height="100" rx="8" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="1" />
      <text x="100" y="670" fontFamily="Arial" fontSize="16" fontWeight="600" fill="#1B1537">
        Health Improvement Recommendations
      </text>
      <rect x="100" y="690" width="320" height="30" rx="4" fill="#FEF3C7" fillOpacity="0.3" />
      <circle cx="115" cy="705" r="6" fill="#F59E0B" />
      <text x="130" y="710" fontFamily="Arial" fontSize="12" fill="#1B1537">
        Update financial projections for Q3 2023
      </text>
      <rect x="430" y="690" width="320" height="30" rx="4" fill="#FEF3C7" fillOpacity="0.3" />
      <circle cx="445" cy="705" r="6" fill="#F59E0B" />
      <text x="460" y="710" fontFamily="Arial" fontSize="12" fill="#1B1537">
        Complete director KYC verification (2 pending)
      </text>
      <rect x="760" y="690" width="320" height="30" rx="4" fill="#FEF3C7" fillOpacity="0.3" />
      <circle cx="775" cy="705" r="6" fill="#F59E0B" />
      <text x="790" y="710" fontFamily="Arial" fontSize="12" fill="#1B1537">
        Review and update shareholder agreements
      </text>
    </svg>;
}