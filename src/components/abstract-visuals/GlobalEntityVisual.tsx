import React from 'react';
export function GlobalEntityVisual() {
  return <svg width="1200" height="800" viewBox="0 0 1200 800" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Background */}
      <rect width="1200" height="800" rx="12" fill="#F8F9FC" />
      {/* Header */}
      <rect width="1200" height="70" rx="12" fill="#1B1537" />
      <text x="40" y="42" fontFamily="Arial" fontSize="20" fontWeight="600" fill="white">
        Global Entity Structure
      </text>
      {/* Main Content */}
      <rect x="40" y="100" width="1120" height="660" rx="8" fill="white" stroke="#E2E8F0" strokeWidth="1" />
      {/* World Map Background */}
      <path d="M100 250 L1100 250 L1100 600 L100 600 Z" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="1" />
      {/* Simplified World Map Outlines */}
      {/* Europe */}
      <path d="M600 350 Q620 330 640 340 Q660 350 680 345 Q700 340 710 350 Q720 360 730 355 Q740 350 750 360 Q760 370 750 380 Q740 390 730 400 Q720 410 700 405 Q680 400 660 410 Q640 420 620 410 Q600 400 590 390 Q580 380 590 370 Q600 360 600 350 Z" fill="#DBEAFE" stroke="#94A3B8" strokeWidth="1" />
      {/* North America */}
      <path d="M250 320 Q280 310 310 320 Q340 330 370 325 Q400 320 430 330 Q460 340 450 360 Q440 380 420 390 Q400 400 380 410 Q360 420 340 410 Q320 400 300 410 Q280 420 260 410 Q240 400 230 380 Q220 360 230 340 Q240 320 250 320 Z" fill="#E0E7FF" stroke="#94A3B8" strokeWidth="1" />
      {/* Asia */}
      <path d="M800 320 Q830 310 860 320 Q890 330 920 325 Q950 320 980 330 Q1010 340 1000 360 Q990 380 970 390 Q950 400 930 410 Q910 420 890 410 Q870 400 850 410 Q830 420 810 410 Q790 400 780 380 Q770 360 780 340 Q790 320 800 320 Z" fill="#FFEDD5" stroke="#94A3B8" strokeWidth="1" />
      {/* Entity Nodes */}
      {/* Headquarters - Netherlands */}
      <circle cx="650" cy="360" r="30" fill="#EA3A70" />
      <text x="650" y="365" fontFamily="Arial" fontSize="12" fontWeight="600" fill="white" textAnchor="middle">
        HQ
      </text>
      <text x="650" y="330" fontFamily="Arial" fontSize="14" fontWeight="600" fill="#1B1537" textAnchor="middle">
        Holding B.V.
      </text>
      <text x="650" y="310" fontFamily="Arial" fontSize="12" fill="#64748B" textAnchor="middle">
        Netherlands
      </text>
      {/* UK Entity */}
      <circle cx="600" cy="380" r="20" fill="#4A2D80" />
      <text x="600" y="385" fontFamily="Arial" fontSize="10" fontWeight="600" fill="white" textAnchor="middle">
        UK
      </text>
      <text x="600" y="410" fontFamily="Arial" fontSize="12" fill="#1B1537" textAnchor="middle">
        UK Ltd
      </text>
      {/* German Entity */}
      <circle cx="680" cy="390" r="20" fill="#4A2D80" />
      <text x="680" y="395" fontFamily="Arial" fontSize="10" fontWeight="600" fill="white" textAnchor="middle">
        DE
      </text>
      <text x="680" y="420" fontFamily="Arial" fontSize="12" fill="#1B1537" textAnchor="middle">
        GmbH
      </text>
      {/* US Entity */}
      <circle cx="350" cy="370" r="20" fill="#4A2D80" />
      <text x="350" y="375" fontFamily="Arial" fontSize="10" fontWeight="600" fill="white" textAnchor="middle">
        US
      </text>
      <text x="350" y="400" fontFamily="Arial" fontSize="12" fill="#1B1537" textAnchor="middle">
        LLC
      </text>
      {/* Singapore Entity */}
      <circle cx="900" cy="380" r="20" fill="#4A2D80" />
      <text x="900" y="385" fontFamily="Arial" fontSize="10" fontWeight="600" fill="white" textAnchor="middle">
        SG
      </text>
      <text x="900" y="410" fontFamily="Arial" fontSize="12" fill="#1B1537" textAnchor="middle">
        Pte Ltd
      </text>
      {/* Connection Lines */}
      <line x1="650" y1="390" x2="620" y2="380" stroke="#94A3B8" strokeWidth="1.5" />
      <line x1="650" y1="390" x2="680" y2="390" stroke="#94A3B8" strokeWidth="1.5" />
      <line x1="650" y1="390" x2="370" y2="370" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="5,5" />
      <line x1="650" y1="390" x2="880" y2="380" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="5,5" />
      {/* Entity Details */}
      <rect x="100" y="140" width="1000" height="80" rx="8" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="1" />
      <text x="120" y="170" fontFamily="Arial" fontSize="16" fontWeight="600" fill="#1B1537">
        Global Corporate Structure
      </text>
      <text x="120" y="195" fontFamily="Arial" fontSize="14" fill="#64748B">
        5 Active Entities • 3 Jurisdictions • 2 Continents
      </text>
      <rect x="800" y="150" width="120" height="30" rx="15" fill="#DCFCE7" />
      <text x="860" y="170" fontFamily="Arial" fontSize="12" fontWeight="500" fill="#10B981" textAnchor="middle">
        All Compliant
      </text>
      <rect x="940" y="150" width="140" height="30" rx="15" fill="#DBEAFE" />
      <text x="1010" y="170" fontFamily="Arial" fontSize="12" fontWeight="500" fill="#2563EB" textAnchor="middle">
        View Tax Structure
      </text>
      {/* Entity List */}
      <rect x="100" y="620" width="1000" height="120" rx="8" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="1" />
      {/* Entity 1 */}
      <rect x="120" y="640" width="180" height="80" rx="6" fill="white" stroke="#E2E8F0" strokeWidth="1" />
      <circle cx="150" cy="660" r="10" fill="#EA3A70" />
      <text x="170" y="665" fontFamily="Arial" fontSize="14" fontWeight="600" fill="#1B1537">
        Holding B.V.
      </text>
      <text x="170" y="685" fontFamily="Arial" fontSize="12" fill="#64748B">
        Netherlands
      </text>
      <text x="170" y="705" fontFamily="Arial" fontSize="12" fill="#64748B">
        Established: 2018
      </text>
      {/* Entity 2 */}
      <rect x="320" y="640" width="180" height="80" rx="6" fill="white" stroke="#E2E8F0" strokeWidth="1" />
      <circle cx="350" cy="660" r="10" fill="#4A2D80" />
      <text x="370" y="665" fontFamily="Arial" fontSize="14" fontWeight="600" fill="#1B1537">
        UK Ltd
      </text>
      <text x="370" y="685" fontFamily="Arial" fontSize="12" fill="#64748B">
        United Kingdom
      </text>
      <text x="370" y="705" fontFamily="Arial" fontSize="12" fill="#64748B">
        Established: 2019
      </text>
      {/* Entity 3 */}
      <rect x="520" y="640" width="180" height="80" rx="6" fill="white" stroke="#E2E8F0" strokeWidth="1" />
      <circle cx="550" cy="660" r="10" fill="#4A2D80" />
      <text x="570" y="665" fontFamily="Arial" fontSize="14" fontWeight="600" fill="#1B1537">
        GmbH
      </text>
      <text x="570" y="685" fontFamily="Arial" fontSize="12" fill="#64748B">
        Germany
      </text>
      <text x="570" y="705" fontFamily="Arial" fontSize="12" fill="#64748B">
        Established: 2020
      </text>
      {/* Entity 4 */}
      <rect x="720" y="640" width="180" height="80" rx="6" fill="white" stroke="#E2E8F0" strokeWidth="1" />
      <circle cx="750" cy="660" r="10" fill="#4A2D80" />
      <text x="770" y="665" fontFamily="Arial" fontSize="14" fontWeight="600" fill="#1B1537">
        LLC
      </text>
      <text x="770" y="685" fontFamily="Arial" fontSize="12" fill="#64748B">
        United States
      </text>
      <text x="770" y="705" fontFamily="Arial" fontSize="12" fill="#64748B">
        Established: 2021
      </text>
      {/* Entity 5 */}
      <rect x="920" y="640" width="180" height="80" rx="6" fill="white" stroke="#E2E8F0" strokeWidth="1" />
      <circle cx="950" cy="660" r="10" fill="#4A2D80" />
      <text x="970" y="665" fontFamily="Arial" fontSize="14" fontWeight="600" fill="#1B1537">
        Pte Ltd
      </text>
      <text x="970" y="685" fontFamily="Arial" fontSize="12" fill="#64748B">
        Singapore
      </text>
      <text x="970" y="705" fontFamily="Arial" fontSize="12" fill="#64748B">
        Established: 2022
      </text>
    </svg>;
}