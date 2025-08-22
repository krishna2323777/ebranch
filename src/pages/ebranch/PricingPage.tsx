import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { EBranchLayout } from '../../components/ebranch/layout/EBranchLayout';
import { ArrowRightIcon, CheckCircleIcon, CreditCardIcon, DollarSignIcon, HelpCircleIcon, InfoIcon, MessageCircleIcon, ShieldIcon, UserIcon } from 'lucide-react';
export function PricingPage() {
  const [billingPeriod, setBillingPeriod] = useState('monthly');
  return <EBranchLayout>
      {/* Hero Section */}
      <div className="relative bg-gradient-to-b from-[#1E1B3F] to-[#0A0826] py-16">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-1.2.1&auto=format&fit=crop&w=1600&q=80')] opacity-10 bg-cover bg-center mix-blend-overlay"></div>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-white mb-4">
              Transparent Pricing for Real Value
            </h1>
            <p className="text-xl text-indigo-200/80 max-w-3xl mx-auto mb-8">
              Our pricing model is designed to scale with your business,
              providing maximum value at every stage of growth.
            </p>
          </div>
        </div>
      </div>
      {/* Pricing Model */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-[#1E1B3F]/50 rounded-xl p-8 border border-indigo-500/30 mb-16">
          <div className="flex flex-col md:flex-row justify-between items-center mb-8">
            <div>
              <h2 className="text-3xl font-bold text-white mb-2">
                Simple, Predictable Pricing
              </h2>
              <p className="text-indigo-200/80">
                A flexible model that combines a base platform fee with
                usage-based pricing
              </p>
            </div>
            <div className="mt-4 md:mt-0">
              <div className="bg-indigo-900/30 rounded-lg p-1 inline-flex">
                <button onClick={() => setBillingPeriod('monthly')} className={`px-4 py-2 text-sm font-medium rounded-md ${billingPeriod === 'monthly' ? 'bg-[#EA3A70] text-white' : 'text-indigo-200 hover:text-white'}`}>
                  Monthly
                </button>
                <button onClick={() => setBillingPeriod('annual')} className={`px-4 py-2 text-sm font-medium rounded-md ${billingPeriod === 'annual' ? 'bg-[#EA3A70] text-white' : 'text-indigo-200 hover:text-white'}`}>
                  Annual (10% off)
                </button>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-indigo-900/30 rounded-xl p-6 border border-indigo-500/30">
              <div className="flex items-center mb-4">
                <div className="p-3 bg-indigo-900/50 rounded-lg mr-4">
                  <CreditCardIcon className="h-6 w-6 text-[#EA3A70]" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">Platform Fee</h3>
                  <p className="text-indigo-200/70 text-sm">
                    Monthly base subscription
                  </p>
                </div>
              </div>
              <div className="mb-6">
                <div className="flex items-end">
                  <span className="text-4xl font-bold text-white">
                    {billingPeriod === 'monthly' ? '€1,750' : '€1,575'}
                  </span>
                  <span className="text-indigo-300 ml-2 mb-1">/ month</span>
                </div>
                {billingPeriod === 'annual' && <p className="text-[#EA3A70] text-sm mt-1">
                    Save €2,100 annually
                  </p>}
              </div>
              <ul className="space-y-3 mb-6">
                <li className="flex items-start">
                  <CheckCircleIcon className="h-5 w-5 text-[#EA3A70] mr-2 flex-shrink-0" />
                  <span className="text-indigo-100">
                    Dedicated Account Manager
                  </span>
                </li>
                <li className="flex items-start">
                  <CheckCircleIcon className="h-5 w-5 text-[#EA3A70] mr-2 flex-shrink-0" />
                  <span className="text-indigo-100">
                    Unlimited AI Agent Access
                  </span>
                </li>
                <li className="flex items-start">
                  <CheckCircleIcon className="h-5 w-5 text-[#EA3A70] mr-2 flex-shrink-0" />
                  <span className="text-indigo-100">
                    CRM Integration Setup & Maintenance
                  </span>
                </li>
                <li className="flex items-start">
                  <CheckCircleIcon className="h-5 w-5 text-[#EA3A70] mr-2 flex-shrink-0" />
                  <span className="text-indigo-100">
                    Comprehensive Support Knowledge Base
                  </span>
                </li>
                <li className="flex items-start">
                  <CheckCircleIcon className="h-5 w-5 text-[#EA3A70] mr-2 flex-shrink-0" />
                  <span className="text-indigo-100">
                    Regular Platform Updates & Improvements
                  </span>
                </li>
              </ul>
            </div>
            <div className="bg-indigo-900/30 rounded-xl p-6 border border-indigo-500/30">
              <div className="flex items-center mb-4">
                <div className="p-3 bg-indigo-900/50 rounded-lg mr-4">
                  <DollarSignIcon className="h-6 w-6 text-[#EA3A70]" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">
                    Usage-Based Pricing
                  </h3>
                  <p className="text-indigo-200/70 text-sm">
                    Pay only for what you use
                  </p>
                </div>
              </div>
              <div className="space-y-6 mb-6">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center">
                      <UserIcon className="h-5 w-5 text-[#EA3A70] mr-2" />
                      <span className="text-white font-medium">
                        End User Onboarding
                      </span>
                    </div>
                    <div className="text-white font-bold">€1.00</div>
                  </div>
                  <p className="text-indigo-200/70 text-sm">
                    Per end user per month
                  </p>
                </div>
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center">
                      <ShieldIcon className="h-5 w-5 text-[#EA3A70] mr-2" />
                      <span className="text-white font-medium">
                        Document Analysis
                      </span>
                    </div>
                    <div className="text-white font-bold">€0.22</div>
                  </div>
                  <p className="text-indigo-200/70 text-sm">
                    Per document processed
                  </p>
                </div>
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center">
                      <MessageCircleIcon className="h-5 w-5 text-[#EA3A70] mr-2" />
                      <span className="text-white font-medium">
                        Workflow Activation
                      </span>
                    </div>
                    <div className="text-white font-bold">€0.65</div>
                  </div>
                  <p className="text-indigo-200/70 text-sm">
                    Per workflow initiated
                  </p>
                </div>
              </div>
              <div className="bg-indigo-900/50 rounded-lg p-4 flex items-start">
                <InfoIcon className="h-5 w-5 text-[#EA3A70] mr-2 flex-shrink-0" />
                <p className="text-indigo-200/70 text-sm">
                  Volume discounts available for high-usage customers. Contact
                  our sales team for custom pricing.
                </p>
              </div>
            </div>
          </div>
        </div>
        {/* Cost Savings Comparison */}
        <div>
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">
              Real-World Cost Savings
            </h2>
            <p className="text-xl text-indigo-200/80 max-w-3xl mx-auto">
              See how eBranch compares to traditional approaches
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr>
                  <th className="px-6 py-4 bg-indigo-900/50 text-left text-white font-bold rounded-tl-xl">
                    Role / Service
                  </th>
                  <th className="px-6 py-4 bg-indigo-900/50 text-right text-white font-bold">
                    Traditional Cost
                  </th>
                  <th className="px-6 py-4 bg-indigo-900/50 text-right text-white font-bold rounded-tr-xl">
                    eBranch Solution
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-indigo-500/20">
                <tr>
                  <td className="px-6 py-4 bg-indigo-900/30 text-indigo-100">
                    KYC Compliance Officer
                  </td>
                  <td className="px-6 py-4 bg-indigo-900/30 text-right text-indigo-100">
                    €3,000-6,000 / month
                  </td>
                  <td className="px-6 py-4 bg-indigo-900/30 text-right text-[#EA3A70] font-medium">
                    Eliminated
                  </td>
                </tr>
                <tr>
                  <td className="px-6 py-4 bg-indigo-900/30 text-indigo-100">
                    VAT Bookkeeping Software
                  </td>
                  <td className="px-6 py-4 bg-indigo-900/30 text-right text-indigo-100">
                    €100-250 / month
                  </td>
                  <td className="px-6 py-4 bg-indigo-900/30 text-right text-[#EA3A70] font-medium">
                    Integrated
                  </td>
                </tr>
                <tr>
                  <td className="px-6 py-4 bg-indigo-900/30 text-indigo-100">
                    Accounting Data Collection
                  </td>
                  <td className="px-6 py-4 bg-indigo-900/30 text-right text-indigo-100">
                    €2,500-4,500 / month
                  </td>
                  <td className="px-6 py-4 bg-indigo-900/30 text-right text-[#EA3A70] font-medium">
                    Automated
                  </td>
                </tr>
                <tr>
                  <td className="px-6 py-4 bg-indigo-900/30 text-indigo-100">
                    VAT Auditor
                  </td>
                  <td className="px-6 py-4 bg-indigo-900/30 text-right text-indigo-100">
                    €3,000-6,000 / month
                  </td>
                  <td className="px-6 py-4 bg-indigo-900/30 text-right text-[#EA3A70] font-medium">
                    Streamlined
                  </td>
                </tr>
                <tr>
                  <td className="px-6 py-4 bg-indigo-900/30 font-bold text-white rounded-bl-xl">
                    Total Potential Savings
                  </td>
                  <td className="px-6 py-4 bg-indigo-900/30 text-right font-bold text-white">
                    Up to €13,750 / month
                  </td>
                  <td className="px-6 py-4 bg-indigo-900/30 text-right font-bold text-[#EA3A70] rounded-br-xl">
                    Significant ROI
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
      {/* ROI Calculator */}
      <div className="bg-[#1E1B3F]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-white mb-6">
                Additional Benefits Beyond Cost Savings
              </h2>
              <p className="text-indigo-200/80 mb-6">
                The value of eBranch extends far beyond direct cost reduction,
                providing strategic advantages for your business.
              </p>
              <ul className="space-y-4">
                <li className="flex items-start">
                  <CheckCircleIcon className="h-6 w-6 text-[#EA3A70] mr-2 flex-shrink-0" />
                  <span className="text-indigo-100">
                    <strong className="font-medium">
                      Consistent Workflow:
                    </strong>{' '}
                    Standardized processes ensure consistent quality regardless
                    of volume
                  </span>
                </li>
                <li className="flex items-start">
                  <CheckCircleIcon className="h-6 w-6 text-[#EA3A70] mr-2 flex-shrink-0" />
                  <span className="text-indigo-100">
                    <strong className="font-medium">
                      Improved Customer Support:
                    </strong>{' '}
                    Faster response times and 24/7 availability
                  </span>
                </li>
                <li className="flex items-start">
                  <CheckCircleIcon className="h-6 w-6 text-[#EA3A70] mr-2 flex-shrink-0" />
                  <span className="text-indigo-100">
                    <strong className="font-medium">
                      Zero HR Recruitment Challenges:
                    </strong>{' '}
                    Eliminate the struggle to find qualified compliance
                    specialists
                  </span>
                </li>
                <li className="flex items-start">
                  <CheckCircleIcon className="h-6 w-6 text-[#EA3A70] mr-2 flex-shrink-0" />
                  <span className="text-indigo-100">
                    <strong className="font-medium">
                      Scalable Infrastructure:
                    </strong>{' '}
                    Easily handle growth without proportional cost increases
                  </span>
                </li>
                <li className="flex items-start">
                  <CheckCircleIcon className="h-6 w-6 text-[#EA3A70] mr-2 flex-shrink-0" />
                  <span className="text-indigo-100">
                    <strong className="font-medium">
                      Exponential Growth Potential:
                    </strong>{' '}
                    Focus resources on business development rather than
                    operations
                  </span>
                </li>
              </ul>
            </div>
            <div className="bg-indigo-900/20 backdrop-blur-sm rounded-xl p-6 border border-indigo-500/30">
              <h3 className="text-xl font-bold text-white mb-6">
                Frequently Asked Questions
              </h3>
              <div className="space-y-6">
                <div>
                  <h4 className="flex items-center text-white font-medium mb-2">
                    <HelpCircleIcon className="h-5 w-5 text-[#EA3A70] mr-2" />
                    Are there any setup or onboarding fees?
                  </h4>
                  <p className="text-indigo-200/70 text-sm">
                    There are no additional setup fees. The platform fee
                    includes initial integration with your CRM system and
                    comprehensive onboarding support.
                  </p>
                </div>
                <div>
                  <h4 className="flex items-center text-white font-medium mb-2">
                    <HelpCircleIcon className="h-5 w-5 text-[#EA3A70] mr-2" />
                    How does billing work for usage-based components?
                  </h4>
                  <p className="text-indigo-200/70 text-sm">
                    Usage is calculated monthly and billed alongside your
                    platform fee. You'll receive detailed reports showing
                    exactly what you've used.
                  </p>
                </div>
                <div>
                  <h4 className="flex items-center text-white font-medium mb-2">
                    <HelpCircleIcon className="h-5 w-5 text-[#EA3A70] mr-2" />
                    Can I customize the solution for my specific needs?
                  </h4>
                  <p className="text-indigo-200/70 text-sm">
                    Yes, we offer customization options for enterprise clients.
                    Contact our sales team to discuss your specific requirements
                    and receive a tailored quote.
                  </p>
                </div>
                <div>
                  <h4 className="flex items-center text-white font-medium mb-2">
                    <HelpCircleIcon className="h-5 w-5 text-[#EA3A70] mr-2" />
                    Is there a minimum contract period?
                  </h4>
                  <p className="text-indigo-200/70 text-sm">
                    Monthly plans require a 3-month minimum commitment. Annual
                    plans are paid upfront for the full year with a 10% discount
                    applied.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* CTA Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-gradient-to-br from-indigo-900/50 to-[#1E1B3F]/70 rounded-xl p-8 border border-indigo-500/30 text-center">
          <h2 className="text-3xl font-bold text-white mb-6">
            Ready to Transform Your Operations?
          </h2>
          <p className="text-xl text-indigo-200/80 mb-8 max-w-3xl mx-auto">
            Schedule a personalized demo to see how our AI agent platform can
            work for your specific business needs.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link to="/ebranch/demo" className="px-8 py-4 bg-[#EA3A70] text-white rounded-lg hover:bg-[#EA3A70]/90 transition-colors text-lg font-medium flex items-center">
              Schedule a Demo
              <ArrowRightIcon className="h-5 w-5 ml-2" />
            </Link>
            <Link to="/ebranch/contact" className="px-8 py-4 bg-indigo-900/50 text-white rounded-lg border border-indigo-500/30 hover:bg-indigo-800/50 transition-colors text-lg font-medium">
              Contact Sales
            </Link>
          </div>
        </div>
      </div>
    </EBranchLayout>;
}