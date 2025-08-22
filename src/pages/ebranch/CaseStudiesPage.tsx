import React from 'react';
import { Link } from 'react-router-dom';
import { EBranchLayout } from '../../components/ebranch/layout/EBranchLayout';
import { ArrowRightIcon, BarChart2Icon, BuildingIcon, CheckCircleIcon, ClockIcon, DollarSignIcon, GlobeIcon, MessageCircleIcon, ShieldIcon, TagIcon, UsersIcon } from 'lucide-react';
export function CaseStudiesPage() {
  return <EBranchLayout>
      {/* Hero Section */}
      <div className="relative bg-gradient-to-b from-[#1E1B3F] to-[#0A0826] py-16">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1521737711867-e3b97375f902?ixlib=rb-1.2.1&auto=format&fit=crop&w=1600&q=80')] opacity-10 bg-cover bg-center mix-blend-overlay"></div>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-white mb-4">
              Sample Case Studies
            </h1>
            <p className="text-xl text-indigo-200/80 max-w-3xl mx-auto mb-8">
              Explore how our AI agent platform transforms operations for
              Corporate Service Providers
            </p>
            <div className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-indigo-500/20 text-indigo-300 mb-4">
              <InfoTag />
              These are sample case studies for demonstration purposes only
            </div>
          </div>
        </div>
      </div>
      {/* Featured Case Study */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-[#1E1B3F]/50 rounded-xl overflow-hidden border border-indigo-500/30">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            <div className="p-8">
              <div className="flex items-center mb-4">
                <div className="bg-indigo-900/50 rounded-full px-3 py-1 text-xs font-medium text-indigo-300 flex items-center">
                  <BuildingIcon className="h-3 w-3 mr-1" />
                  Corporate Service Provider
                </div>
                <div className="bg-[#EA3A70]/20 rounded-full px-3 py-1 text-xs font-medium text-[#EA3A70] flex items-center ml-2">
                  <GlobeIcon className="h-3 w-3 mr-1" />
                  Netherlands
                </div>
              </div>
              <h2 className="text-3xl font-bold text-white mb-4">
                How GlobalTrust Partners Saved €25,000 in Monthly Operations
                Costs
              </h2>
              <p className="text-indigo-200/80 mb-6">
                This sample case study demonstrates how a mid-sized Corporate
                Service Provider transformed their operations with eBranch's AI
                agent platform, resulting in significant cost savings and
                improved client satisfaction.
              </p>
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-indigo-900/30 rounded-lg p-4 border border-indigo-500/20">
                  <div className="flex items-center mb-2">
                    <DollarSignIcon className="h-5 w-5 text-[#EA3A70] mr-2" />
                    <h4 className="text-white font-medium">Cost Reduction</h4>
                  </div>
                  <p className="text-3xl font-bold text-white">€25,000</p>
                  <p className="text-indigo-300 text-sm">Monthly savings</p>
                </div>
                <div className="bg-indigo-900/30 rounded-lg p-4 border border-indigo-500/20">
                  <div className="flex items-center mb-2">
                    <UsersIcon className="h-5 w-5 text-[#EA3A70] mr-2" />
                    <h4 className="text-white font-medium">Client Base</h4>
                  </div>
                  <p className="text-3xl font-bold text-white">250+</p>
                  <p className="text-indigo-300 text-sm">Active clients</p>
                </div>
              </div>
              <Link to="/ebranch/case-studies/globaltrust" className="inline-flex items-center px-4 py-2 bg-[#EA3A70] text-white rounded-lg hover:bg-[#EA3A70]/90 transition-colors">
                Read Full Case Study
                <ArrowRightIcon className="h-4 w-4 ml-2" />
              </Link>
            </div>
            <div className="relative">
              <img src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80" alt="GlobalTrust Partners Office" className="h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-r from-[#1E1B3F] via-[#1E1B3F]/50 to-transparent lg:bg-gradient-to-l"></div>
            </div>
          </div>
        </div>
      </div>
      {/* Case Studies Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 mb-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-[#1E1B3F]/70 backdrop-blur-sm rounded-xl p-6 border border-indigo-500/30 hover:border-[#EA3A70]/50 transition-all group">
            <div className="flex items-center mb-4">
              <div className="bg-indigo-900/50 rounded-full px-3 py-1 text-xs font-medium text-indigo-300 flex items-center">
                <TagIcon className="h-3 w-3 mr-1" />
                Fintech
              </div>
              <div className="bg-[#EA3A70]/20 rounded-full px-3 py-1 text-xs font-medium text-[#EA3A70] flex items-center ml-2">
                <GlobeIcon className="h-3 w-3 mr-1" />
                Singapore
              </div>
            </div>
            <h3 className="text-xl font-bold text-white mb-3 group-hover:text-[#EA3A70] transition-colors">
              How QuantumPay Saved €25,000 in Setup Costs
            </h3>
            <p className="text-indigo-200/70 mb-6">
              Learn how this fintech startup used our AI agent platform to
              establish their Dutch entity and regulatory compliance without
              traditional consultants.
            </p>
            <div className="flex flex-wrap gap-3 mb-6">
              <div className="bg-indigo-900/30 rounded-full px-3 py-1 text-xs font-medium text-indigo-300 flex items-center">
                <ShieldIcon className="h-3 w-3 mr-1" />
                KYC Automation
              </div>
              <div className="bg-indigo-900/30 rounded-full px-3 py-1 text-xs font-medium text-indigo-300 flex items-center">
                <MessageCircleIcon className="h-3 w-3 mr-1" />
                AI Support
              </div>
              <div className="bg-indigo-900/30 rounded-full px-3 py-1 text-xs font-medium text-indigo-300 flex items-center">
                <ClockIcon className="h-3 w-3 mr-1" />
                Rapid Setup
              </div>
            </div>
            <div className="flex justify-between items-center">
              <div className="flex items-center">
                <BarChart2Icon className="h-4 w-4 text-[#EA3A70] mr-2" />
                <span className="text-indigo-300 text-sm">ROI: 300%</span>
              </div>
              <Link to="/ebranch/case-studies/quantumpay" className="text-[#EA3A70] font-medium text-sm hover:underline flex items-center">
                Read Case Study
                <ArrowRightIcon className="h-4 w-4 ml-1" />
              </Link>
            </div>
          </div>
          <div className="bg-[#1E1B3F]/70 backdrop-blur-sm rounded-xl p-6 border border-indigo-500/30 hover:border-[#EA3A70]/50 transition-all group">
            <div className="flex items-center mb-4">
              <div className="bg-indigo-900/50 rounded-full px-3 py-1 text-xs font-medium text-indigo-300 flex items-center">
                <TagIcon className="h-3 w-3 mr-1" />
                E-commerce
              </div>
              <div className="bg-[#EA3A70]/20 rounded-full px-3 py-1 text-xs font-medium text-[#EA3A70] flex items-center ml-2">
                <GlobeIcon className="h-3 w-3 mr-1" />
                United States
              </div>
            </div>
            <h3 className="text-xl font-bold text-white mb-3 group-hover:text-[#EA3A70] transition-colors">
              Amazon Seller Expands to EU Market in 72 Hours
            </h3>
            <p className="text-indigo-200/70 mb-6">
              See how an e-commerce business quickly established EU operations
              through our platform, enabling them to scale across Europe with
              minimal overhead.
            </p>
            <div className="flex flex-wrap gap-3 mb-6">
              <div className="bg-indigo-900/30 rounded-full px-3 py-1 text-xs font-medium text-indigo-300 flex items-center">
                <BuildingIcon className="h-3 w-3 mr-1" />
                Entity Formation
              </div>
              <div className="bg-indigo-900/30 rounded-full px-3 py-1 text-xs font-medium text-indigo-300 flex items-center">
                <MessageCircleIcon className="h-3 w-3 mr-1" />
                CRM Integration
              </div>
              <div className="bg-indigo-900/30 rounded-full px-3 py-1 text-xs font-medium text-indigo-300 flex items-center">
                <ClockIcon className="h-3 w-3 mr-1" />
                72-Hour Setup
              </div>
            </div>
            <div className="flex justify-between items-center">
              <div className="flex items-center">
                <BarChart2Icon className="h-4 w-4 text-[#EA3A70] mr-2" />
                <span className="text-indigo-300 text-sm">Time Saved: 95%</span>
              </div>
              <Link to="/ebranch/case-studies/amazon-seller" className="text-[#EA3A70] font-medium text-sm hover:underline flex items-center">
                Read Case Study
                <ArrowRightIcon className="h-4 w-4 ml-1" />
              </Link>
            </div>
          </div>
          <div className="bg-[#1E1B3F]/70 backdrop-blur-sm rounded-xl p-6 border border-indigo-500/30 hover:border-[#EA3A70]/50 transition-all group">
            <div className="flex items-center mb-4">
              <div className="bg-indigo-900/50 rounded-full px-3 py-1 text-xs font-medium text-indigo-300 flex items-center">
                <TagIcon className="h-3 w-3 mr-1" />
                Legal Services
              </div>
              <div className="bg-[#EA3A70]/20 rounded-full px-3 py-1 text-xs font-medium text-[#EA3A70] flex items-center ml-2">
                <GlobeIcon className="h-3 w-3 mr-1" />
                United Kingdom
              </div>
            </div>
            <h3 className="text-xl font-bold text-white mb-3 group-hover:text-[#EA3A70] transition-colors">
              LegalEdge Partners Automates Client Onboarding
            </h3>
            <p className="text-indigo-200/70 mb-6">
              Discover how a boutique legal services firm automated their KYC
              and client onboarding processes, reducing time-to-service by 87%.
            </p>
            <div className="flex flex-wrap gap-3 mb-6">
              <div className="bg-indigo-900/30 rounded-full px-3 py-1 text-xs font-medium text-indigo-300 flex items-center">
                <ShieldIcon className="h-3 w-3 mr-1" />
                KYC Automation
              </div>
              <div className="bg-indigo-900/30 rounded-full px-3 py-1 text-xs font-medium text-indigo-300 flex items-center">
                <MessageCircleIcon className="h-3 w-3 mr-1" />
                Document Workflows
              </div>
              <div className="bg-indigo-900/30 rounded-full px-3 py-1 text-xs font-medium text-indigo-300 flex items-center">
                <ClockIcon className="h-3 w-3 mr-1" />
                87% Time Reduction
              </div>
            </div>
            <div className="flex justify-between items-center">
              <div className="flex items-center">
                <BarChart2Icon className="h-4 w-4 text-[#EA3A70] mr-2" />
                <span className="text-indigo-300 text-sm">
                  Staff Reallocation: 3 FTE
                </span>
              </div>
              <Link to="/ebranch/case-studies/legaledge" className="text-[#EA3A70] font-medium text-sm hover:underline flex items-center">
                Read Case Study
                <ArrowRightIcon className="h-4 w-4 ml-1" />
              </Link>
            </div>
          </div>
          <div className="bg-[#1E1B3F]/70 backdrop-blur-sm rounded-xl p-6 border border-indigo-500/30 hover:border-[#EA3A70]/50 transition-all group">
            <div className="flex items-center mb-4">
              <div className="bg-indigo-900/50 rounded-full px-3 py-1 text-xs font-medium text-indigo-300 flex items-center">
                <TagIcon className="h-3 w-3 mr-1" />
                Accounting
              </div>
              <div className="bg-[#EA3A70]/20 rounded-full px-3 py-1 text-xs font-medium text-[#EA3A70] flex items-center ml-2">
                <GlobeIcon className="h-3 w-3 mr-1" />
                Germany
              </div>
            </div>
            <h3 className="text-xl font-bold text-white mb-3 group-hover:text-[#EA3A70] transition-colors">
              Fischer & Partners Transforms VAT Compliance
            </h3>
            <p className="text-indigo-200/70 mb-6">
              See how this accounting firm automated VAT returns for 200+
              clients while maintaining 100% compliance and reducing processing
              time by 92%.
            </p>
            <div className="flex flex-wrap gap-3 mb-6">
              <div className="bg-indigo-900/30 rounded-full px-3 py-1 text-xs font-medium text-indigo-300 flex items-center">
                <ShieldIcon className="h-3 w-3 mr-1" />
                VAT Automation
              </div>
              <div className="bg-indigo-900/30 rounded-full px-3 py-1 text-xs font-medium text-indigo-300 flex items-center">
                <MessageCircleIcon className="h-3 w-3 mr-1" />
                AI Verification
              </div>
              <div className="bg-indigo-900/30 rounded-full px-3 py-1 text-xs font-medium text-indigo-300 flex items-center">
                <ClockIcon className="h-3 w-3 mr-1" />
                92% Time Reduction
              </div>
            </div>
            <div className="flex justify-between items-center">
              <div className="flex items-center">
                <BarChart2Icon className="h-4 w-4 text-[#EA3A70] mr-2" />
                <span className="text-indigo-300 text-sm">
                  Cost Savings: €18,500/mo
                </span>
              </div>
              <Link to="/ebranch/case-studies/fischer" className="text-[#EA3A70] font-medium text-sm hover:underline flex items-center">
                Read Case Study
                <ArrowRightIcon className="h-4 w-4 ml-1" />
              </Link>
            </div>
          </div>
        </div>
      </div>
      {/* Implementation Timeline */}
      <div className="bg-[#1E1B3F]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">
              Sample Implementation Timeline
            </h2>
            <p className="text-xl text-indigo-200/80 max-w-3xl mx-auto">
              A typical journey to AI-powered operations
            </p>
          </div>
          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-indigo-900/50"></div>
            <div className="space-y-12">
              <div className="relative">
                <div className="absolute left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-[#EA3A70] border-4 border-[#1E1B3F] z-10"></div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                  <div className="md:text-right">
                    <div className="bg-indigo-900/30 rounded-lg p-4 inline-block">
                      <h3 className="text-lg font-bold text-white mb-2">
                        Initial Consultation
                      </h3>
                      <p className="text-indigo-200/70">
                        We analyze your current processes and identify
                        automation opportunities.
                      </p>
                      <p className="text-[#EA3A70] mt-2 font-medium">Week 1</p>
                    </div>
                  </div>
                  <div className="md:pl-8">
                    <ul className="space-y-2">
                      <li className="flex items-start">
                        <CheckCircleIcon className="h-5 w-5 text-[#EA3A70] mr-2 flex-shrink-0" />
                        <span className="text-indigo-100">
                          Process mapping and analysis
                        </span>
                      </li>
                      <li className="flex items-start">
                        <CheckCircleIcon className="h-5 w-5 text-[#EA3A70] mr-2 flex-shrink-0" />
                        <span className="text-indigo-100">
                          Opportunity identification
                        </span>
                      </li>
                      <li className="flex items-start">
                        <CheckCircleIcon className="h-5 w-5 text-[#EA3A70] mr-2 flex-shrink-0" />
                        <span className="text-indigo-100">
                          ROI calculation and planning
                        </span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
              <div className="relative">
                <div className="absolute left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-[#EA3A70] border-4 border-[#1E1B3F] z-10"></div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                  <div className="md:order-last md:text-left">
                    <div className="bg-indigo-900/30 rounded-lg p-4 inline-block">
                      <h3 className="text-lg font-bold text-white mb-2">
                        CRM Integration
                      </h3>
                      <p className="text-indigo-200/70">
                        Our team connects the AI agent platform with your
                        existing CRM system.
                      </p>
                      <p className="text-[#EA3A70] mt-2 font-medium">
                        Weeks 2-3
                      </p>
                    </div>
                  </div>
                  <div className="md:pr-8 md:text-right">
                    <ul className="space-y-2">
                      <li className="flex items-start md:justify-end">
                        <span className="text-indigo-100 md:order-last">
                          API configuration and testing
                        </span>
                        <CheckCircleIcon className="h-5 w-5 text-[#EA3A70] md:ml-2 mr-2 md:mr-0 flex-shrink-0" />
                      </li>
                      <li className="flex items-start md:justify-end">
                        <span className="text-indigo-100 md:order-last">
                          Data mapping and synchronization
                        </span>
                        <CheckCircleIcon className="h-5 w-5 text-[#EA3A70] md:ml-2 mr-2 md:mr-0 flex-shrink-0" />
                      </li>
                      <li className="flex items-start md:justify-end">
                        <span className="text-indigo-100 md:order-last">
                          Security and compliance verification
                        </span>
                        <CheckCircleIcon className="h-5 w-5 text-[#EA3A70] md:ml-2 mr-2 md:mr-0 flex-shrink-0" />
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
              <div className="relative">
                <div className="absolute left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-[#EA3A70] border-4 border-[#1E1B3F] z-10"></div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                  <div className="md:text-right">
                    <div className="bg-indigo-900/30 rounded-lg p-4 inline-block">
                      <h3 className="text-lg font-bold text-white mb-2">
                        Training & Onboarding
                      </h3>
                      <p className="text-indigo-200/70">
                        We train your team on working with AI agents and
                        implement your first workflows.
                      </p>
                      <p className="text-[#EA3A70] mt-2 font-medium">Week 4</p>
                    </div>
                  </div>
                  <div className="md:pl-8">
                    <ul className="space-y-2">
                      <li className="flex items-start">
                        <CheckCircleIcon className="h-5 w-5 text-[#EA3A70] mr-2 flex-shrink-0" />
                        <span className="text-indigo-100">
                          Staff training sessions
                        </span>
                      </li>
                      <li className="flex items-start">
                        <CheckCircleIcon className="h-5 w-5 text-[#EA3A70] mr-2 flex-shrink-0" />
                        <span className="text-indigo-100">
                          Workflow configuration
                        </span>
                      </li>
                      <li className="flex items-start">
                        <CheckCircleIcon className="h-5 w-5 text-[#EA3A70] mr-2 flex-shrink-0" />
                        <span className="text-indigo-100">
                          Initial pilot deployment
                        </span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
              <div className="relative">
                <div className="absolute left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-[#EA3A70] border-4 border-[#1E1B3F] z-10"></div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                  <div className="md:order-last md:text-left">
                    <div className="bg-indigo-900/30 rounded-lg p-4 inline-block">
                      <h3 className="text-lg font-bold text-white mb-2">
                        Full Implementation
                      </h3>
                      <p className="text-indigo-200/70">
                        Scale up to full operational capacity with ongoing
                        optimization.
                      </p>
                      <p className="text-[#EA3A70] mt-2 font-medium">
                        Weeks 5-8
                      </p>
                    </div>
                  </div>
                  <div className="md:pr-8 md:text-right">
                    <ul className="space-y-2">
                      <li className="flex items-start md:justify-end">
                        <span className="text-indigo-100 md:order-last">
                          Full workflow deployment
                        </span>
                        <CheckCircleIcon className="h-5 w-5 text-[#EA3A70] md:ml-2 mr-2 md:mr-0 flex-shrink-0" />
                      </li>
                      <li className="flex items-start md:justify-end">
                        <span className="text-indigo-100 md:order-last">
                          Performance monitoring
                        </span>
                        <CheckCircleIcon className="h-5 w-5 text-[#EA3A70] md:ml-2 mr-2 md:mr-0 flex-shrink-0" />
                      </li>
                      <li className="flex items-start md:justify-end">
                        <span className="text-indigo-100 md:order-last">
                          Continuous improvement cycle
                        </span>
                        <CheckCircleIcon className="h-5 w-5 text-[#EA3A70] md:ml-2 mr-2 md:mr-0 flex-shrink-0" />
                      </li>
                    </ul>
                  </div>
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
            Ready to Write Your Own Success Story?
          </h2>
          <p className="text-xl text-indigo-200/80 mb-8 max-w-3xl mx-auto">
            Schedule a demo to see how our AI agent platform can transform your
            corporate service operations.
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
function InfoTag() {
  return <svg className="h-3 w-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
      <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
    </svg>;
}