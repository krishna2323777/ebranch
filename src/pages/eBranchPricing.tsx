import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRightIcon, CheckCircleIcon, CreditCardIcon, DollarSignIcon, HelpCircleIcon, MinusIcon, PlusIcon } from 'lucide-react';
export function eBranchPricing() {
  const [annualBilling, setAnnualBilling] = useState(false);
  const [employees, setEmployees] = useState(5);
  const [clients, setClients] = useState(50);
  const [documents, setDocuments] = useState(500);
  const calculateSavings = () => {
    const kycOfficerCost = 4500; // Average monthly cost
    const bookkeepingSoftwareCost = 175; // Average monthly cost
    const dataCollectionCost = 3500; // Average monthly cost
    const vatAuditorCost = 4500; // Average monthly cost
    const totalTraditionalCost = kycOfficerCost + bookkeepingSoftwareCost + dataCollectionCost + vatAuditorCost;
    const platformFee = 1750;
    const clientFee = clients * 1; // €1 per client per month
    const documentFee = documents * 0.0022; // €0.22 cents per document
    const workflowFee = clients * 2 * 0.0065; // Assuming 2 workflows per client at €0.65 cents each
    const totaleBranchCost = platformFee + clientFee + documentFee + workflowFee;
    const savings = totalTraditionalCost - totaleBranchCost;
    const savingsPercentage = savings / totalTraditionalCost * 100;
    return {
      traditional: totalTraditionalCost.toFixed(2),
      eBranch: totaleBranchCost.toFixed(2),
      savings: savings.toFixed(2),
      percentage: savingsPercentage.toFixed(1)
    };
  };
  const savings = calculateSavings();
  return <div className="min-h-screen bg-[#0A0826] text-white">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-b from-[#1E1B3F] to-[#0A0826] py-16">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1554224155-6726b3ff858f?ixlib=rb-1.2.1&auto=format&fit=crop&w=1600&q=80')] opacity-10 bg-cover bg-center mix-blend-overlay"></div>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-white mb-4">
              Transparent Pricing for Corporate Service Providers
            </h1>
            <p className="text-xl text-indigo-200/80 max-w-3xl mx-auto mb-8">
              Our cost-effective pricing model helps you reduce operational
              expenses while enhancing service quality.
            </p>
          </div>
        </div>
      </div>
      {/* Pricing Model */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-white mb-4 flex items-center justify-center">
            <CreditCardIcon className="h-7 w-7 text-[#EA3A70] mr-3" />
            Simple, Transparent Pricing
          </h2>
          <p className="text-xl text-indigo-200/80 max-w-3xl mx-auto">
            Our pricing combines a fixed platform fee with scalable per-unit
            pricing to align with your business size.
          </p>
          <div className="mt-6 inline-flex items-center p-1 bg-indigo-900/30 rounded-lg">
            <button onClick={() => setAnnualBilling(false)} className={`px-4 py-2 rounded-md text-sm font-medium ${!annualBilling ? 'bg-[#EA3A70] text-white' : 'text-indigo-200 hover:text-white'}`}>
              Monthly Billing
            </button>
            <button onClick={() => setAnnualBilling(true)} className={`px-4 py-2 rounded-md text-sm font-medium ${annualBilling ? 'bg-[#EA3A70] text-white' : 'text-indigo-200 hover:text-white'}`}>
              Annual Billing (10% discount)
            </button>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          <div className="bg-[#1E1B3F]/70 backdrop-blur-sm rounded-xl p-8 border border-indigo-500/30 hover:border-[#EA3A70]/50 transition-all">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-2xl font-bold text-white">Platform Fee</h3>
                <p className="text-indigo-200/70">
                  Core infrastructure and support
                </p>
              </div>
              <div className="p-3 bg-indigo-900/50 rounded-lg">
                <DollarSignIcon className="h-6 w-6 text-[#EA3A70]" />
              </div>
            </div>
            <div className="mb-6">
              <div className="text-4xl font-bold text-white flex items-baseline">
                €1,750
                <span className="text-indigo-300 text-lg ml-1">/month</span>
              </div>
              {annualBilling && <div className="text-[#EA3A70] text-sm mt-1">
                  €18,900 billed annually (save €2,100)
                </div>}
            </div>
            <div className="space-y-4 mb-8">
              <div className="flex items-start">
                <CheckCircleIcon className="h-5 w-5 text-[#EA3A70] mr-2 flex-shrink-0" />
                <span className="text-indigo-100">
                  Dedicated Account Manager
                </span>
              </div>
              <div className="flex items-start">
                <CheckCircleIcon className="h-5 w-5 text-[#EA3A70] mr-2 flex-shrink-0" />
                <span className="text-indigo-100">Feature-related support</span>
              </div>
              <div className="flex items-start">
                <CheckCircleIcon className="h-5 w-5 text-[#EA3A70] mr-2 flex-shrink-0" />
                <span className="text-indigo-100">
                  White-labeled client portal
                </span>
              </div>
              <div className="flex items-start">
                <CheckCircleIcon className="h-5 w-5 text-[#EA3A70] mr-2 flex-shrink-0" />
                <span className="text-indigo-100">
                  API access and integrations
                </span>
              </div>
              <div className="flex items-start">
                <CheckCircleIcon className="h-5 w-5 text-[#EA3A70] mr-2 flex-shrink-0" />
                <span className="text-indigo-100">
                  Comprehensive knowledge base
                </span>
              </div>
            </div>
          </div>
          <div className="bg-[#1E1B3F]/70 backdrop-blur-sm rounded-xl p-8 border border-indigo-500/30 hover:border-[#EA3A70]/50 transition-all">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-2xl font-bold text-white">
                  Usage-Based Pricing
                </h3>
                <p className="text-indigo-200/70">
                  Scale with your business needs
                </p>
              </div>
              <div className="p-3 bg-indigo-900/50 rounded-lg">
                <CreditCardIcon className="h-6 w-6 text-[#EA3A70]" />
              </div>
            </div>
            <div className="space-y-6 mb-8">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <div className="text-indigo-100">
                    <strong>End User Onboarding</strong>
                  </div>
                  <div className="text-white font-medium">
                    €1.00 per client/month
                  </div>
                </div>
                <p className="text-indigo-200/70 text-sm mb-2">
                  Includes client portal access, onboarding automation, and
                  basic support
                </p>
              </div>
              <div>
                <div className="flex items-center justify-between mb-2">
                  <div className="text-indigo-100">
                    <strong>Document Analysis</strong>
                  </div>
                  <div className="text-white font-medium">
                    €0.22 per document
                  </div>
                </div>
                <p className="text-indigo-200/70 text-sm mb-2">
                  AI-powered document processing, verification, and storage
                </p>
              </div>
              <div>
                <div className="flex items-center justify-between mb-2">
                  <div className="text-indigo-100">
                    <strong>Workflow Activation</strong>
                  </div>
                  <div className="text-white font-medium">
                    €0.65 per workflow
                  </div>
                </div>
                <p className="text-indigo-200/70 text-sm mb-2">
                  Automated process execution with notifications and tracking
                </p>
              </div>
            </div>
            <div className="text-indigo-200 text-sm">
              <div className="flex items-center">
                <HelpCircleIcon className="h-4 w-4 mr-1" />
                Volume discounts available for high-usage clients
              </div>
            </div>
          </div>
        </div>
        {/* ROI Calculator */}
        <div className="bg-gradient-to-br from-indigo-900/50 to-[#1E1B3F]/70 rounded-xl p-8 border border-indigo-500/30 mb-16">
          <h3 className="text-2xl font-bold text-white mb-6">
            Calculate Your Potential Savings
          </h3>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="col-span-1 lg:col-span-2 space-y-8">
              <div>
                <label className="block text-indigo-200 mb-2">
                  Number of Employees
                </label>
                <div className="flex items-center">
                  <button onClick={() => setEmployees(Math.max(1, employees - 1))} className="p-2 bg-indigo-900/50 rounded-l-lg border border-indigo-500/30 text-white hover:bg-indigo-800/50">
                    <MinusIcon className="h-4 w-4" />
                  </button>
                  <input type="number" value={employees} onChange={e => setEmployees(parseInt(e.target.value) || 1)} className="w-full bg-indigo-900/30 border-y border-indigo-500/30 text-center py-2 text-white" />
                  <button onClick={() => setEmployees(employees + 1)} className="p-2 bg-indigo-900/50 rounded-r-lg border border-indigo-500/30 text-white hover:bg-indigo-800/50">
                    <PlusIcon className="h-4 w-4" />
                  </button>
                </div>
              </div>
              <div>
                <label className="block text-indigo-200 mb-2">
                  Number of Clients
                </label>
                <div className="flex items-center">
                  <button onClick={() => setClients(Math.max(10, clients - 10))} className="p-2 bg-indigo-900/50 rounded-l-lg border border-indigo-500/30 text-white hover:bg-indigo-800/50">
                    <MinusIcon className="h-4 w-4" />
                  </button>
                  <input type="number" value={clients} onChange={e => setClients(parseInt(e.target.value) || 10)} className="w-full bg-indigo-900/30 border-y border-indigo-500/30 text-center py-2 text-white" />
                  <button onClick={() => setClients(clients + 10)} className="p-2 bg-indigo-900/50 rounded-r-lg border border-indigo-500/30 text-white hover:bg-indigo-800/50">
                    <PlusIcon className="h-4 w-4" />
                  </button>
                </div>
              </div>
              <div>
                <label className="block text-indigo-200 mb-2">
                  Monthly Document Volume
                </label>
                <div className="flex items-center">
                  <button onClick={() => setDocuments(Math.max(100, documents - 100))} className="p-2 bg-indigo-900/50 rounded-l-lg border border-indigo-500/30 text-white hover:bg-indigo-800/50">
                    <MinusIcon className="h-4 w-4" />
                  </button>
                  <input type="number" value={documents} onChange={e => setDocuments(parseInt(e.target.value) || 100)} className="w-full bg-indigo-900/30 border-y border-indigo-500/30 text-center py-2 text-white" />
                  <button onClick={() => setDocuments(documents + 100)} className="p-2 bg-indigo-900/50 rounded-r-lg border border-indigo-500/30 text-white hover:bg-indigo-800/50">
                    <PlusIcon className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
            <div className="bg-indigo-900/30 rounded-lg p-6 border border-indigo-500/20">
              <h4 className="text-xl font-bold text-white mb-4">
                Your Estimated Savings
              </h4>
              <div className="space-y-4 mb-6">
                <div>
                  <div className="text-indigo-200 text-sm">
                    Traditional Approach Cost
                  </div>
                  <div className="text-2xl font-bold text-white">
                    €{savings.traditional}
                    <span className="text-indigo-300 text-sm">/month</span>
                  </div>
                </div>
                <div>
                  <div className="text-indigo-200 text-sm">
                    eBranch Solution Cost
                  </div>
                  <div className="text-2xl font-bold text-white">
                    €{savings.eBranch}
                    <span className="text-indigo-300 text-sm">/month</span>
                  </div>
                </div>
                <div className="pt-4 border-t border-indigo-500/20">
                  <div className="text-[#EA3A70] text-sm">
                    Total Monthly Savings
                  </div>
                  <div className="text-3xl font-bold text-white">
                    €{savings.savings}
                    <span className="text-[#EA3A70] text-lg ml-2">
                      ({savings.percentage}%)
                    </span>
                  </div>
                </div>
              </div>
              <Link to="/demo" className="w-full bg-[#EA3A70] text-white rounded-lg py-3 hover:bg-[#EA3A70]/90 transition-colors flex items-center justify-center">
                Get Personalized Quote
                <ArrowRightIcon className="h-5 w-5 ml-2" />
              </Link>
            </div>
          </div>
        </div>
        {/* Cost Comparison Table */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-white mb-6">
            Traditional Approach vs. eBranch
          </h3>
          <div className="bg-[#1E1B3F]/30 rounded-xl overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="bg-indigo-900/50">
                  <th className="py-4 px-6 text-left text-indigo-100">Role</th>
                  <th className="py-4 px-6 text-left text-indigo-100">
                    Traditional Cost
                  </th>
                  <th className="py-4 px-6 text-left text-indigo-100">
                    eBranch Solution
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-indigo-500/20">
                <tr>
                  <td className="py-4 px-6 text-white">
                    KYC Compliance Officer
                  </td>
                  <td className="py-4 px-6 text-indigo-200">
                    3,000-6,000 EUR/month
                  </td>
                  <td className="py-4 px-6 text-[#EA3A70]">Eliminated</td>
                </tr>
                <tr>
                  <td className="py-4 px-6 text-white">
                    VAT Bookkeeping Software
                  </td>
                  <td className="py-4 px-6 text-indigo-200">
                    100-250 EUR/month
                  </td>
                  <td className="py-4 px-6 text-[#EA3A70]">Integrated</td>
                </tr>
                <tr>
                  <td className="py-4 px-6 text-white">
                    Accounting Data Collection
                  </td>
                  <td className="py-4 px-6 text-indigo-200">
                    2,500-4,500 EUR/month
                  </td>
                  <td className="py-4 px-6 text-[#EA3A70]">Automated</td>
                </tr>
                <tr>
                  <td className="py-4 px-6 text-white">VAT Auditor</td>
                  <td className="py-4 px-6 text-indigo-200">
                    3,000-6,000 EUR/month
                  </td>
                  <td className="py-4 px-6 text-[#EA3A70]">Streamlined</td>
                </tr>
                <tr className="bg-indigo-900/30">
                  <td className="py-4 px-6 text-white font-bold">
                    Total Potential Savings
                  </td>
                  <td className="py-4 px-6 text-indigo-200">
                    8,600-16,750 EUR/month
                  </td>
                  <td className="py-4 px-6 text-[#EA3A70] font-bold">
                    Up to 13,750 EUR/month
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
        {/* FAQ Section */}
        <div className="bg-[#1E1B3F]/30 rounded-xl p-8 border border-indigo-500/30">
          <h3 className="text-2xl font-bold text-white mb-6">
            Frequently Asked Questions
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="text-lg font-medium text-white mb-2">
                Is there a minimum contract period?
              </h4>
              <p className="text-indigo-200/70">
                Our standard agreement is month-to-month with no long-term
                commitment required. Annual billing options are available with a
                10% discount.
              </p>
            </div>
            <div>
              <h4 className="text-lg font-medium text-white mb-2">
                How does the per-client pricing work?
              </h4>
              <p className="text-indigo-200/70">
                You're only charged for active clients in your system. Clients
                who are inactive or archived don't count toward your monthly
                billing.
              </p>
            </div>
            <div>
              <h4 className="text-lg font-medium text-white mb-2">
                Are there any setup fees?
              </h4>
              <p className="text-indigo-200/70">
                There are no setup fees for standard implementations. Custom
                integrations or migrations may require a one-time setup fee
                based on complexity.
              </p>
            </div>
            <div>
              <h4 className="text-lg font-medium text-white mb-2">
                Can I change my plan as my business grows?
              </h4>
              <p className="text-indigo-200/70">
                Yes, our usage-based model automatically scales with your
                business. The platform fee remains constant while usage fees
                adjust based on your actual usage.
              </p>
            </div>
          </div>
        </div>
      </div>
      {/* CTA Section */}
      <div className="bg-[#1E1B3F]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-white mb-6">
                Ready to Transform Your Business Economics?
              </h2>
              <p className="text-indigo-200/80 mb-6">
                Our team can provide a detailed cost analysis based on your
                specific business needs and current operational costs.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/demo" className="px-6 py-3 bg-[#EA3A70] text-white rounded-lg hover:bg-[#EA3A70]/90 transition-colors flex items-center">
                  Request Custom Quote
                  <ArrowRightIcon className="h-5 w-5 ml-2" />
                </Link>
                <Link to="/contact" className="px-6 py-3 bg-indigo-900/50 text-white rounded-lg border border-indigo-500/30 hover:bg-indigo-800/50 transition-colors">
                  Talk to Sales
                </Link>
              </div>
            </div>
            <div className="bg-indigo-900/20 backdrop-blur-sm rounded-xl p-6 border border-indigo-500/30">
              <h3 className="text-xl font-bold text-white mb-4">
                Additional Benefits Beyond Cost Savings
              </h3>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <CheckCircleIcon className="h-5 w-5 text-[#EA3A70] mr-2 flex-shrink-0" />
                  <span className="text-indigo-100">
                    Consistent workflow quality regardless of staff changes
                  </span>
                </li>
                <li className="flex items-start">
                  <CheckCircleIcon className="h-5 w-5 text-[#EA3A70] mr-2 flex-shrink-0" />
                  <span className="text-indigo-100">
                    Improved customer support response times
                  </span>
                </li>
                <li className="flex items-start">
                  <CheckCircleIcon className="h-5 w-5 text-[#EA3A70] mr-2 flex-shrink-0" />
                  <span className="text-indigo-100">
                    Elimination of HR recruitment challenges
                  </span>
                </li>
                <li className="flex items-start">
                  <CheckCircleIcon className="h-5 w-5 text-[#EA3A70] mr-2 flex-shrink-0" />
                  <span className="text-indigo-100">
                    Scalable infrastructure that grows with your business
                  </span>
                </li>
                <li className="flex items-start">
                  <CheckCircleIcon className="h-5 w-5 text-[#EA3A70] mr-2 flex-shrink-0" />
                  <span className="text-indigo-100">
                    Exponential growth potential without proportional cost
                    increases
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>;
}