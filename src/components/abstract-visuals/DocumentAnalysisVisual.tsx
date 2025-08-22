import React from 'react';
export function DocumentAnalysisVisual() {
  return <svg width="1200" height="800" viewBox="0 0 1200 800" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Background */}
      <rect width="1200" height="800" rx="12" fill="#F8F9FC" />
      {/* Header */}
      <rect width="1200" height="70" rx="12" fill="#1B1537" />
      <circle cx="45" cy="35" r="20" fill="#EA3A70" />
      <path d="M40 30C40 27.5 42.5 25 45 25C47.5 25 50 27.5 50 30C50 32.5 47.5 35 45 35V40M45 45V45.01" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <text x="75" y="42" fontFamily="Arial" fontSize="18" fontWeight="600" fill="white">
        AI Document Analysis
      </text>
      <circle cx="1150" cy="35" r="6" fill="#4ADE80" />
      <text x="1110" y="40" fontFamily="Arial" fontSize="14" fill="white" opacity="0.8">
        Processing
      </text>
      {/* Main Content */}
      <rect x="40" y="100" width="1120" height="660" rx="8" fill="white" stroke="#E2E8F0" strokeWidth="1" />
      {/* Document Information */}
      <text x="80" y="150" fontFamily="Arial" fontSize="20" fontWeight="600" fill="#1B1537">
        Service Agreement Analysis
      </text>
      <text x="80" y="180" fontFamily="Arial" fontSize="14" fill="#64748B">
        Document: TechVision_Service_Agreement_2023.pdf
      </text>
      <rect x="80" y="200" width="120" height="30" rx="15" fill="#EEF2FF" />
      <text x="140" y="220" fontFamily="Arial" fontSize="12" fontWeight="500" fill="#4F46E5" textAnchor="middle">
        Contract
      </text>
      <rect x="210" y="200" width="120" height="30" rx="15" fill="#FECDD3" />
      <text x="270" y="220" fontFamily="Arial" fontSize="12" fontWeight="500" fill="#EA3A70" textAnchor="middle">
        12 pages
      </text>
      {/* Document Preview and AI Analysis Split */}
      <div className="flex">
        {/* Left Side - Document Preview */}
        <rect x="80" y="260" width="500" height="460" rx="8" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="1" />
        {/* Document content preview */}
        <rect x="100" y="280" width="460" height="40" rx="4" fill="#F1F5F9" />
        <text x="120" y="305" fontFamily="Arial" fontSize="14" fontWeight="600" fill="#1B1537">
          SERVICE AGREEMENT
        </text>
        <rect x="100" y="330" width="460" height="370" rx="4" fill="#F1F5F9" />
        {/* Document text lines */}
        <rect x="120" y="350" width="420" height="4" rx="2" fill="#CBD5E1" />
        <rect x="120" y="364" width="380" height="4" rx="2" fill="#CBD5E1" />
        <rect x="120" y="378" width="400" height="4" rx="2" fill="#CBD5E1" />
        <rect x="120" y="392" width="390" height="4" rx="2" fill="#CBD5E1" />
        <rect x="120" y="416" width="420" height="4" rx="2" fill="#CBD5E1" />
        <rect x="120" y="430" width="380" height="4" rx="2" fill="#CBD5E1" />
        <rect x="120" y="444" width="400" height="4" rx="2" fill="#CBD5E1" />
        <rect x="120" y="458" width="390" height="4" rx="2" fill="#CBD5E1" />
        {/* Highlighted clause */}
        <rect x="120" y="482" width="420" height="30" rx="4" fill="#FECDD3" fillOpacity="0.3" />
        <rect x="120" y="482" width="4" height="30" rx="2" fill="#EA3A70" />
        <text x="134" y="501" fontFamily="Arial" fontSize="12" fill="#1B1537">
          Section 7.2: Termination clause with 90-day notice period
        </text>
        <rect x="120" y="522" width="420" height="4" rx="2" fill="#CBD5E1" />
        <rect x="120" y="536" width="380" height="4" rx="2" fill="#CBD5E1" />
        <rect x="120" y="550" width="400" height="4" rx="2" fill="#CBD5E1" />
        <rect x="120" y="564" width="390" height="4" rx="2" fill="#CBD5E1" />
        {/* Highlighted clause */}
        <rect x="120" y="588" width="420" height="30" rx="4" fill="#E0E7FF" fillOpacity="0.3" />
        <rect x="120" y="588" width="4" height="30" rx="2" fill="#6366F1" />
        <text x="134" y="607" fontFamily="Arial" fontSize="12" fill="#1B1537">
          Section 9.1: Jurisdiction clause specifying Dutch law
        </text>
        <rect x="120" y="628" width="420" height="4" rx="2" fill="#CBD5E1" />
        <rect x="120" y="642" width="380" height="4" rx="2" fill="#CBD5E1" />
        <rect x="120" y="656" width="400" height="4" rx="2" fill="#CBD5E1" />
        <rect x="120" y="670" width="200" height="4" rx="2" fill="#CBD5E1" />
        {/* Right Side - AI Analysis */}
        <rect x="620" y="260" width="500" height="460" rx="8" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="1" />
        <text x="650" y="290" fontFamily="Arial" fontSize="16" fontWeight="600" fill="#1B1537">
          AI Analysis Results
        </text>
        {/* Key Clauses */}
        <text x="650" y="330" fontFamily="Arial" fontSize="14" fontWeight="500" fill="#1B1537">
          Key Contract Clauses
        </text>
        <rect x="650" y="345" width="440" height="60" rx="6" fill="white" stroke="#E2E8F0" strokeWidth="1" />
        <rect x="650" y="345" width="6" height="60" rx="3" fill="#EA3A70" />
        <text x="670" y="365" fontFamily="Arial" fontSize="14" fontWeight="500" fill="#1B1537">
          Termination Clause (Section 7.2)
        </text>
        <text x="670" y="385" fontFamily="Arial" fontSize="12" fill="#64748B">
          90-day notice period exceeds industry standard (60 days)
        </text>
        <rect x="650" y="415" width="440" height="60" rx="6" fill="white" stroke="#E2E8F0" strokeWidth="1" />
        <rect x="650" y="415" width="6" height="60" rx="3" fill="#6366F1" />
        <text x="670" y="435" fontFamily="Arial" fontSize="14" fontWeight="500" fill="#1B1537">
          Jurisdiction Clause (Section 9.1)
        </text>
        <text x="670" y="455" fontFamily="Arial" fontSize="12" fill="#64748B">
          Dutch law applies; consider impact on cross-border operations
        </text>
        <rect x="650" y="485" width="440" height="60" rx="6" fill="white" stroke="#E2E8F0" strokeWidth="1" />
        <rect x="650" y="485" width="6" height="60" rx="3" fill="#10B981" />
        <text x="670" y="505" fontFamily="Arial" fontSize="14" fontWeight="500" fill="#1B1537">
          Payment Terms (Section 4.1)
        </text>
        <text x="670" y="525" fontFamily="Arial" fontSize="12" fill="#64748B">
          30-day payment terms with 2% late fee
        </text>
        {/* Risk Assessment */}
        <text x="650" y="575" fontFamily="Arial" fontSize="14" fontWeight="500" fill="#1B1537">
          Risk Assessment
        </text>
        <rect x="650" y="590" width="440" height="100" rx="6" fill="#FECDD3" fillOpacity="0.2" />
        <text x="670" y="615" fontFamily="Arial" fontSize="14" fontWeight="500" fill="#EA3A70">
          Medium Risk (Score: 65/100)
        </text>
        <text x="670" y="645" fontFamily="Arial" fontSize="12" fill="#64748B">
          • Extended termination notice period may limit flexibility
        </text>
        <text x="670" y="665" fontFamily="Arial" fontSize="12" fill="#64748B">
          • Missing clause for intellectual property protection
        </text>
      </div>
      {/* Action Buttons */}
      <rect x="80" y="740" width="200" height="50" rx="6" fill="#F1F5F9" stroke="#CBD5E1" strokeWidth="1" />
      <text x="180" y="770" fontFamily="Arial" fontSize="14" fontWeight="500" fill="#64748B" textAnchor="middle">
        Download Analysis
      </text>
      <rect x="300" y="740" width="200" height="50" rx="6" fill="#F1F5F9" stroke="#CBD5E1" strokeWidth="1" />
      <text x="400" y="770" fontFamily="Arial" fontSize="14" fontWeight="500" fill="#64748B" textAnchor="middle">
        Ask AI Assistant
      </text>
      <rect x="920" y="740" width="200" height="50" rx="6" fill="#EA3A70" />
      <text x="1020" y="770" fontFamily="Arial" fontSize="14" fontWeight="500" fill="white" textAnchor="middle">
        Request Revisions
      </text>
    </svg>;
}