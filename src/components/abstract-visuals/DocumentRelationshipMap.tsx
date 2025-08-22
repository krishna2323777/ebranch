import React from 'react';
export function DocumentRelationshipMap() {
  return <svg width="1200" height="800" viewBox="0 0 1200 800" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Background */}
      <rect width="1200" height="800" rx="12" fill="#0A0826" />
      <rect x="40" y="40" width="1120" height="720" rx="8" fill="#1B1537" />
      {/* Subtle grid */}
      <g opacity="0.05">
        {Array.from({
        length: 40
      }).map((_, i) => <line key={`grid-v-${i}`} x1={40 + i * 30} y1="40" x2={40 + i * 30} y2="760" stroke="#FFFFFF" strokeWidth="1" />)}
        {Array.from({
        length: 25
      }).map((_, i) => <line key={`grid-h-${i}`} x1="40" y1={40 + i * 30} x2="1160" y2={40 + i * 30} stroke="#FFFFFF" strokeWidth="1" />)}
      </g>
      {/* Main network */}
      <g>
        {/* Connection lines */}
        <line x1="600" y1="400" x2="450" y2="250" stroke="#6366F1" strokeWidth="2" strokeDasharray="4 4" />
        <line x1="600" y1="400" x2="750" y2="250" stroke="#EA3A70" strokeWidth="2" strokeDasharray="4 4" />
        <line x1="600" y1="400" x2="450" y2="550" stroke="#10B981" strokeWidth="2" strokeDasharray="4 4" />
        <line x1="600" y1="400" x2="750" y2="550" stroke="#F59E0B" strokeWidth="2" strokeDasharray="4 4" />
        <line x1="450" y1="250" x2="300" y2="200" stroke="#6366F1" strokeWidth="2" />
        <line x1="450" y1="250" x2="350" y2="150" stroke="#6366F1" strokeWidth="2" />
        <line x1="450" y1="250" x2="400" y2="120" stroke="#6366F1" strokeWidth="2" />
        <line x1="750" y1="250" x2="850" y2="150" stroke="#EA3A70" strokeWidth="2" />
        <line x1="750" y1="250" x2="900" y2="200" stroke="#EA3A70" strokeWidth="2" />
        <line x1="750" y1="250" x2="950" y2="250" stroke="#EA3A70" strokeWidth="2" />
        <line x1="450" y1="550" x2="350" y2="650" stroke="#10B981" strokeWidth="2" />
        <line x1="450" y1="550" x2="400" y2="680" stroke="#10B981" strokeWidth="2" />
        <line x1="450" y1="550" x2="300" y2="600" stroke="#10B981" strokeWidth="2" />
        <line x1="750" y1="550" x2="850" y2="650" stroke="#F59E0B" strokeWidth="2" />
        <line x1="750" y1="550" x2="900" y2="600" stroke="#F59E0B" strokeWidth="2" />
        <line x1="750" y1="550" x2="950" y2="550" stroke="#F59E0B" strokeWidth="2" />
        {/* Cross connections */}
        <line x1="300" y1="200" x2="350" y2="150" stroke="#6366F1" strokeWidth="1" strokeOpacity="0.6" />
        <line x1="350" y1="150" x2="400" y2="120" stroke="#6366F1" strokeWidth="1" strokeOpacity="0.6" />
        <line x1="850" y1="150" x2="900" y2="200" stroke="#EA3A70" strokeWidth="1" strokeOpacity="0.6" />
        <line x1="900" y1="200" x2="950" y2="250" stroke="#EA3A70" strokeWidth="1" strokeOpacity="0.6" />
        <line x1="350" y1="650" x2="400" y2="680" stroke="#10B981" strokeWidth="1" strokeOpacity="0.6" />
        <line x1="300" y1="600" x2="350" y2="650" stroke="#10B981" strokeWidth="1" strokeOpacity="0.6" />
        <line x1="850" y1="650" x2="900" y2="600" stroke="#F59E0B" strokeWidth="1" strokeOpacity="0.6" />
        <line x1="900" y1="600" x2="950" y2="550" stroke="#F59E0B" strokeWidth="1" strokeOpacity="0.6" />
        {/* Contextual connections */}
        <line x1="400" y1="120" x2="850" y2="150" stroke="#FFFFFF" strokeWidth="1" strokeOpacity="0.2" strokeDasharray="4 4" />
        <line x1="300" y1="200" x2="950" y2="250" stroke="#FFFFFF" strokeWidth="1" strokeOpacity="0.2" strokeDasharray="4 4" />
        <line x1="300" y1="600" x2="950" y2="550" stroke="#FFFFFF" strokeWidth="1" strokeOpacity="0.2" strokeDasharray="4 4" />
        <line x1="400" y1="680" x2="850" y2="650" stroke="#FFFFFF" strokeWidth="1" strokeOpacity="0.2" strokeDasharray="4 4" />
      </g>
      {/* Document nodes */}
      <g>
        {/* Central document */}
        <rect x="580" y="380" width="40" height="40" rx="4" fill="#FFFFFF" />
        <rect x="585" y="390" width="30" height="4" rx="1" fill="#4A2D80" />
        <rect x="585" y="398" width="30" height="4" rx="1" fill="#4A2D80" />
        <rect x="585" y="406" width="20" height="4" rx="1" fill="#4A2D80" />
        <circle cx="600" cy="400" r="50" fill="#4A2D80" fillOpacity="0.2" />
        {/* Financial documents */}
        <rect x="430" y="230" width="40" height="40" rx="4" fill="#FFFFFF" />
        <rect x="435" y="240" width="30" height="4" rx="1" fill="#6366F1" />
        <rect x="435" y="248" width="30" height="4" rx="1" fill="#6366F1" />
        <rect x="435" y="256" width="20" height="4" rx="1" fill="#6366F1" />
        <circle cx="450" cy="250" r="30" fill="#6366F1" fillOpacity="0.2" />
        <rect x="280" y="180" width="40" height="40" rx="4" fill="#FFFFFF" />
        <rect x="285" y="190" width="30" height="4" rx="1" fill="#6366F1" />
        <rect x="285" y="198" width="30" height="4" rx="1" fill="#6366F1" />
        <rect x="285" y="206" width="20" height="4" rx="1" fill="#6366F1" />
        <rect x="330" y="130" width="40" height="40" rx="4" fill="#FFFFFF" />
        <rect x="335" y="140" width="30" height="4" rx="1" fill="#6366F1" />
        <rect x="335" y="148" width="30" height="4" rx="1" fill="#6366F1" />
        <rect x="335" y="156" width="20" height="4" rx="1" fill="#6366F1" />
        <rect x="380" y="100" width="40" height="40" rx="4" fill="#FFFFFF" />
        <rect x="385" y="110" width="30" height="4" rx="1" fill="#6366F1" />
        <rect x="385" y="118" width="30" height="4" rx="1" fill="#6366F1" />
        <rect x="385" y="126" width="20" height="4" rx="1" fill="#6366F1" />
        {/* Legal documents */}
        <rect x="730" y="230" width="40" height="40" rx="4" fill="#FFFFFF" />
        <rect x="735" y="240" width="30" height="4" rx="1" fill="#EA3A70" />
        <rect x="735" y="248" width="30" height="4" rx="1" fill="#EA3A70" />
        <rect x="735" y="256" width="20" height="4" rx="1" fill="#EA3A70" />
        <circle cx="750" cy="250" r="30" fill="#EA3A70" fillOpacity="0.2" />
        <rect x="830" y="130" width="40" height="40" rx="4" fill="#FFFFFF" />
        <rect x="835" y="140" width="30" height="4" rx="1" fill="#EA3A70" />
        <rect x="835" y="148" width="30" height="4" rx="1" fill="#EA3A70" />
        <rect x="835" y="156" width="20" height="4" rx="1" fill="#EA3A70" />
        <rect x="880" y="180" width="40" height="40" rx="4" fill="#FFFFFF" />
        <rect x="885" y="190" width="30" height="4" rx="1" fill="#EA3A70" />
        <rect x="885" y="198" width="30" height="4" rx="1" fill="#EA3A70" />
        <rect x="885" y="206" width="20" height="4" rx="1" fill="#EA3A70" />
        <rect x="930" y="230" width="40" height="40" rx="4" fill="#FFFFFF" />
        <rect x="935" y="240" width="30" height="4" rx="1" fill="#EA3A70" />
        <rect x="935" y="248" width="30" height="4" rx="1" fill="#EA3A70" />
        <rect x="935" y="256" width="20" height="4" rx="1" fill="#EA3A70" />
        {/* HR documents */}
        <rect x="430" y="530" width="40" height="40" rx="4" fill="#FFFFFF" />
        <rect x="435" y="540" width="30" height="4" rx="1" fill="#10B981" />
        <rect x="435" y="548" width="30" height="4" rx="1" fill="#10B981" />
        <rect x="435" y="556" width="20" height="4" rx="1" fill="#10B981" />
        <circle cx="450" cy="550" r="30" fill="#10B981" fillOpacity="0.2" />
        <rect x="330" y="630" width="40" height="40" rx="4" fill="#FFFFFF" />
        <rect x="335" y="640" width="30" height="4" rx="1" fill="#10B981" />
        <rect x="335" y="648" width="30" height="4" rx="1" fill="#10B981" />
        <rect x="335" y="656" width="20" height="4" rx="1" fill="#10B981" />
        <rect x="380" y="660" width="40" height="40" rx="4" fill="#FFFFFF" />
        <rect x="385" y="670" width="30" height="4" rx="1" fill="#10B981" />
        <rect x="385" y="678" width="30" height="4" rx="1" fill="#10B981" />
        <rect x="385" y="686" width="20" height="4" rx="1" fill="#10B981" />
        <rect x="280" y="580" width="40" height="40" rx="4" fill="#FFFFFF" />
        <rect x="285" y="590" width="30" height="4" rx="1" fill="#10B981" />
        <rect x="285" y="598" width="30" height="4" rx="1" fill="#10B981" />
        <rect x="285" y="606" width="20" height="4" rx="1" fill="#10B981" />
        {/* Tax documents */}
        <rect x="730" y="530" width="40" height="40" rx="4" fill="#FFFFFF" />
        <rect x="735" y="540" width="30" height="4" rx="1" fill="#F59E0B" />
        <rect x="735" y="548" width="30" height="4" rx="1" fill="#F59E0B" />
        <rect x="735" y="556" width="20" height="4" rx="1" fill="#F59E0B" />
        <circle cx="750" cy="550" r="30" fill="#F59E0B" fillOpacity="0.2" />
        <rect x="830" y="630" width="40" height="40" rx="4" fill="#FFFFFF" />
        <rect x="835" y="640" width="30" height="4" rx="1" fill="#F59E0B" />
        <rect x="835" y="648" width="30" height="4" rx="1" fill="#F59E0B" />
        <rect x="835" y="656" width="20" height="4" rx="1" fill="#F59E0B" />
        <rect x="880" y="580" width="40" height="40" rx="4" fill="#FFFFFF" />
        <rect x="885" y="590" width="30" height="4" rx="1" fill="#F59E0B" />
        <rect x="885" y="598" width="30" height="4" rx="1" fill="#F59E0B" />
        <rect x="885" y="606" width="20" height="4" rx="1" fill="#F59E0B" />
        <rect x="930" y="530" width="40" height="40" rx="4" fill="#FFFFFF" />
        <rect x="935" y="540" width="30" height="4" rx="1" fill="#F59E0B" />
        <rect x="935" y="548" width="30" height="4" rx="1" fill="#F59E0B" />
        <rect x="935" y="556" width="20" height="4" rx="1" fill="#F59E0B" />
      </g>
      {/* Animated particles (shown as static here) */}
      <g>
        <circle cx="520" cy="325" r="3" fill="#6366F1" opacity="0.8" />
        <circle cx="680" cy="325" r="3" fill="#EA3A70" opacity="0.8" />
        <circle cx="520" cy="475" r="3" fill="#10B981" opacity="0.8" />
        <circle cx="680" cy="475" r="3" fill="#F59E0B" opacity="0.8" />
      </g>
      {/* Labels */}
      <g fill="#FFFFFF" fontFamily="Arial" fontWeight="medium" textAnchor="middle">
        <text x="600" y="460" fontSize="14">
          Master Contract
        </text>
        <text x="450" y="290" fontSize="14">
          Financial Documents
        </text>
        <text x="750" y="290" fontSize="14">
          Legal Contracts
        </text>
        <text x="450" y="590" fontSize="14">
          HR Documents
        </text>
        <text x="750" y="590" fontSize="14">
          Tax Documents
        </text>
      </g>
      {/* Legend */}
      <g transform="translate(80, 80)">
        <rect width="200" height="120" rx="4" fill="#2D2755" fillOpacity="0.7" />
        <text x="10" y="25" fill="#FFFFFF" fontSize="14" fontFamily="Arial" fontWeight="bold">
          Relationship Types
        </text>
        <line x1="10" y1="45" x2="30" y2="45" stroke="#6366F1" strokeWidth="2" />
        <text x="40" y="48" fill="#FFFFFF" fontSize="12" fontFamily="Arial">
          Financial
        </text>
        <line x1="10" y1="65" x2="30" y2="65" stroke="#EA3A70" strokeWidth="2" />
        <text x="40" y="68" fill="#FFFFFF" fontSize="12" fontFamily="Arial">
          Legal
        </text>
        <line x1="10" y1="85" x2="30" y2="85" stroke="#10B981" strokeWidth="2" />
        <text x="40" y="88" fill="#FFFFFF" fontSize="12" fontFamily="Arial">
          HR
        </text>
        <line x1="10" y1="105" x2="30" y2="105" stroke="#F59E0B" strokeWidth="2" />
        <text x="40" y="108" fill="#FFFFFF" fontSize="12" fontFamily="Arial">
          Tax
        </text>
        <line x1="100" y1="45" x2="120" y2="45" stroke="#FFFFFF" strokeWidth="1" strokeOpacity="0.2" strokeDasharray="4 4" />
        <text x="130" y="48" fill="#FFFFFF" fontSize="12" fontFamily="Arial">
          Context
        </text>
      </g>
    </svg>;
}