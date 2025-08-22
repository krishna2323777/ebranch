import React from 'react';
import { EBranchLayout } from '../../components/ebranch/layout/EBranchLayout';
import { ArrowRightIcon, BrainCircuitIcon, BuildingIcon, CheckCircleIcon, DatabaseIcon, GlobeIcon, MailIcon, MapPinIcon, PhoneIcon, ShieldIcon, DownloadIcon, UserIcon, FileTextIcon, ClipboardCheckIcon, CheckIcon, CalendarIcon, MessageCircleIcon, LaptopIcon, HeadphonesIcon, BarChart3Icon, ChevronRightIcon, FileSpreadsheetIcon, GanttChartIcon, UsersIcon, PercentIcon, ScrollTextIcon, CoinsIcon, BellIcon, PlusIcon, LayoutGridIcon, ListChecksIcon } from 'lucide-react';
export function BrochurePage() {
  return <EBranchLayout>
      <div className="bg-[#0A0826] min-h-screen">
        <div className="mx-auto py-8 px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="mb-6 flex justify-between items-center">
            <h1 className="text-2xl font-bold text-white">eBranch Brochure</h1>
            <a href="#" onClick={e => {
            e.preventDefault();
            window.print();
          }} className="px-4 py-2 bg-[#EA3A70] text-white rounded-md hover:bg-[#EA3A70]/90 transition-colors flex items-center">
              <DownloadIcon className="h-4 w-4 mr-2" />
              Print / Save as PDF
            </a>
          </div>
          {/* Brochure Content - Full Width Scrollable */}
          <div className="bg-white text-[#0A0826] rounded-lg overflow-hidden shadow-xl">
            {/* Cover Page */}
            <div className="bg-gradient-to-br from-[#1E1B3F] to-[#0A0826] text-white min-h-[90vh] flex flex-col justify-center items-center px-8 py-20 relative overflow-hidden">
              <div className="absolute inset-0 opacity-10">
                <div className="absolute top-0 left-0 w-full h-full bg-[url('https://images.unsplash.com/photo-1557804506-669a67965ba0?ixlib=rb-1.2.1&auto=format&fit=crop&w=1600&q=80')] bg-cover bg-center mix-blend-overlay"></div>
              </div>
              <div className="absolute top-0 left-0 w-full h-full bg-[#0A0826] opacity-30"></div>
              <div className="relative z-10 text-center max-w-4xl mx-auto">
                <div className="flex items-center justify-center mb-8">
                  <div className="bg-[#EA3A70] rounded-full p-6 mb-4">
                    <BrainCircuitIcon className="h-20 w-20 text-white" />
                  </div>
                </div>
                <h1 className="text-6xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-white to-indigo-200">
                  eBranch
                </h1>
                <p className="text-3xl font-light mb-8 text-indigo-200">
                  AI-Powered Infrastructure for Corporate Service Providers
                </p>
                <div className="text-xl text-indigo-200/80 mb-12 max-w-2xl mx-auto">
                  Seamless integration with your existing CRM through
                  intelligent agent technology - the comprehensive outsourcing
                  solution designed exclusively for Corporate Service Providers.
                </div>
                <div className="mt-12 inline-flex items-center text-[#EA3A70] font-medium text-lg">
                  Scroll to explore
                  <ChevronRightIcon className="h-5 w-5 ml-2 animate-bounce rotate-90" />
                </div>
              </div>
              <div className="absolute bottom-0 left-0 w-full p-6 flex justify-between items-center text-indigo-200/70">
                <div className="flex items-center">
                  <MapPinIcon className="h-4 w-4 mr-2" />
                  <span className="text-sm">Innovation Center, London, UK</span>
                </div>
                <div className="text-sm">www.ebranch.ai</div>
              </div>
            </div>
            {/* Introduction Section */}
            <div className="py-20 px-8 md:px-16 lg:px-24 bg-white">
              <div className="max-w-6xl mx-auto">
                <div className="flex flex-col md:flex-row gap-12 items-center mb-16">
                  <div className="md:w-1/2">
                    <h2 className="text-4xl font-bold text-[#1E1B3F] mb-6">
                      Transform Your Back-Office Operations
                    </h2>
                    <p className="text-xl text-gray-700 mb-6">
                      eBranch provides a comprehensive outsourcing solution
                      designed exclusively for Corporate Service Providers with
                      seamless integration into your existing CRM through
                      intelligent agent technology.
                    </p>
                    <div className="space-y-4">
                      <div className="flex items-start">
                        <CheckCircleIcon className="h-6 w-6 text-[#EA3A70] mr-3 flex-shrink-0 mt-1" />
                        <p className="text-gray-700">
                          <span className="font-medium text-[#1E1B3F]">
                            Efficiency Without Disruption:
                          </span>{' '}
                          Integrate with your existing systems without changing
                          your workflow
                        </p>
                      </div>
                      <div className="flex items-start">
                        <CheckCircleIcon className="h-6 w-6 text-[#EA3A70] mr-3 flex-shrink-0 mt-1" />
                        <p className="text-gray-700">
                          <span className="font-medium text-[#1E1B3F]">
                            Cost-Effective Solution:
                          </span>{' '}
                          Save up to €13,750 per month by replacing manual
                          processes
                        </p>
                      </div>
                      <div className="flex items-start">
                        <CheckCircleIcon className="h-6 w-6 text-[#EA3A70] mr-3 flex-shrink-0 mt-1" />
                        <p className="text-gray-700">
                          <span className="font-medium text-[#1E1B3F]">
                            Global Compliance:
                          </span>{' '}
                          Support for 60+ nationalities across multiple
                          jurisdictions
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="md:w-1/2">
                    <div className="relative rounded-xl overflow-hidden border border-gray-200 shadow-lg">
                      <div className="bg-[#1E1B3F] p-4 border-b border-indigo-500/30 flex justify-between items-center">
                        <div className="flex items-center">
                          <div className="bg-[#EA3A70] rounded-full p-1.5 mr-2">
                            <BrainCircuitIcon className="h-5 w-5 text-white" />
                          </div>
                          <h3 className="text-lg font-medium text-white">
                            eBranch Dashboard
                          </h3>
                        </div>
                        <div className="flex items-center">
                          <div className="h-2 w-2 rounded-full bg-green-400 mr-2"></div>
                          <span className="text-xs text-indigo-200">
                            Connected
                          </span>
                        </div>
                      </div>
                      <img src="https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80" alt="eBranch Dashboard Preview" className="w-full aspect-video object-cover" />
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                  <div className="border border-gray-200 rounded-lg p-6 shadow-md hover:shadow-lg transition-shadow">
                    <div className="flex items-center mb-4">
                      <div className="p-3 bg-[#1E1B3F]/10 rounded-lg mr-3">
                        <BuildingIcon className="h-8 w-8 text-[#EA3A70]" />
                      </div>
                      <h3 className="text-lg font-bold text-[#1E1B3F]">
                        CRM Integration
                      </h3>
                    </div>
                    <p className="text-gray-700">
                      Seamlessly connect with your existing CRM systems without
                      changing your workflow or requiring a new platform.
                    </p>
                  </div>
                  <div className="border border-gray-200 rounded-lg p-6 shadow-md hover:shadow-lg transition-shadow">
                    <div className="flex items-center mb-4">
                      <div className="p-3 bg-[#1E1B3F]/10 rounded-lg mr-3">
                        <BrainCircuitIcon className="h-8 w-8 text-[#EA3A70]" />
                      </div>
                      <h3 className="text-lg font-bold text-[#1E1B3F]">
                        AI-Driven Workflows
                      </h3>
                    </div>
                    <p className="text-gray-700">
                      Intelligent agents handle routine tasks, approvals, and
                      client communication through natural conversations.
                    </p>
                  </div>
                  <div className="border border-gray-200 rounded-lg p-6 shadow-md hover:shadow-lg transition-shadow">
                    <div className="flex items-center mb-4">
                      <div className="p-3 bg-[#1E1B3F]/10 rounded-lg mr-3">
                        <ShieldIcon className="h-8 w-8 text-[#EA3A70]" />
                      </div>
                      <h3 className="text-lg font-bold text-[#1E1B3F]">
                        Compliance Management
                      </h3>
                    </div>
                    <p className="text-gray-700">
                      From KYC processing to ongoing monitoring, our AI agents
                      ensure regulatory compliance with minimal human
                      intervention.
                    </p>
                  </div>
                  <div className="border border-gray-200 rounded-lg p-6 shadow-md hover:shadow-lg transition-shadow">
                    <div className="flex items-center mb-4">
                      <div className="p-3 bg-[#1E1B3F]/10 rounded-lg mr-3">
                        <GlobeIcon className="h-8 w-8 text-[#EA3A70]" />
                      </div>
                      <h3 className="text-lg font-bold text-[#1E1B3F]">
                        Global Coverage
                      </h3>
                    </div>
                    <p className="text-gray-700">
                      Support for 60+ nationalities and comprehensive compliance
                      coverage for diverse client bases across multiple
                      jurisdictions.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            {/* Results Section - Dark Background */}
            <div className="py-20 px-8 md:px-16 lg:px-24 bg-gradient-to-br from-[#1E1B3F] to-[#0A0826] text-white">
              <div className="max-w-6xl mx-auto">
                <h2 className="text-4xl font-bold mb-12 text-center">
                  Delivering Measurable Results
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8 border border-white/20 text-center">
                    <div className="text-5xl font-bold mb-2">€13,750</div>
                    <div className="text-[#EA3A70] font-medium text-xl mb-4">
                      Monthly Savings
                    </div>
                    <p className="text-indigo-200/90">
                      Average cost reduction for a mid-sized Corporate Service
                      Provider
                    </p>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8 border border-white/20 text-center">
                    <div className="text-5xl font-bold mb-2">60+</div>
                    <div className="text-[#EA3A70] font-medium text-xl mb-4">
                      Nationalities
                    </div>
                    <p className="text-indigo-200/90">
                      Global compliance coverage for diverse client bases
                    </p>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8 border border-white/20 text-center">
                    <div className="text-5xl font-bold mb-2">1,000+</div>
                    <div className="text-[#EA3A70] font-medium text-xl mb-4">
                      Companies
                    </div>
                    <p className="text-indigo-200/90">
                      Successfully formed across multiple jurisdictions
                    </p>
                  </div>
                </div>
                <div className="flex justify-center">
                  <div className="inline-flex items-center bg-[#EA3A70] text-white px-6 py-3 rounded-lg text-lg font-medium">
                    Schedule a Demo
                    <ArrowRightIcon className="h-5 w-5 ml-2" />
                  </div>
                </div>
              </div>
            </div>
            {/* Services Section */}
            <div className="py-20 px-8 md:px-16 lg:px-24 bg-white">
              <div className="max-w-6xl mx-auto">
                <h2 className="text-4xl font-bold text-[#1E1B3F] mb-12 text-center">
                  Comprehensive Service Offering
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
                  <div className="border border-gray-200 rounded-xl p-8 shadow-lg">
                    <div className="p-4 bg-[#1E1B3F]/10 rounded-full w-fit mb-6">
                      <ShieldIcon className="h-10 w-10 text-[#EA3A70]" />
                    </div>
                    <h3 className="text-2xl font-bold text-[#1E1B3F] mb-4">
                      KYC & Compliance Management
                    </h3>
                    <ul className="space-y-3 text-gray-700">
                      <li className="flex items-start">
                        <CheckCircleIcon className="h-5 w-5 text-[#EA3A70] mr-2 flex-shrink-0 mt-0.5" />
                        Automated Onboarding Procedure
                      </li>
                      <li className="flex items-start">
                        <CheckCircleIcon className="h-5 w-5 text-[#EA3A70] mr-2 flex-shrink-0 mt-0.5" />
                        Intelligent data collection
                      </li>
                      <li className="flex items-start">
                        <CheckCircleIcon className="h-5 w-5 text-[#EA3A70] mr-2 flex-shrink-0 mt-0.5" />
                        Continuous Transaction Monitoring
                      </li>
                      <li className="flex items-start">
                        <CheckCircleIcon className="h-5 w-5 text-[#EA3A70] mr-2 flex-shrink-0 mt-0.5" />
                        Automated Compliance Reporting
                      </li>
                      <li className="flex items-start">
                        <CheckCircleIcon className="h-5 w-5 text-[#EA3A70] mr-2 flex-shrink-0 mt-0.5" />
                        Risk Assessment & Management
                      </li>
                    </ul>
                  </div>
                  <div className="border border-gray-200 rounded-xl p-8 shadow-lg">
                    <div className="p-4 bg-[#1E1B3F]/10 rounded-full w-fit mb-6">
                      <GlobeIcon className="h-10 w-10 text-[#EA3A70]" />
                    </div>
                    <h3 className="text-2xl font-bold text-[#1E1B3F] mb-4">
                      Document & Workflow Management
                    </h3>
                    <ul className="space-y-3 text-gray-700">
                      <li className="flex items-start">
                        <CheckCircleIcon className="h-5 w-5 text-[#EA3A70] mr-2 flex-shrink-0 mt-0.5" />
                        Onboarding Agreement Generation
                      </li>
                      <li className="flex items-start">
                        <CheckCircleIcon className="h-5 w-5 text-[#EA3A70] mr-2 flex-shrink-0 mt-0.5" />
                        Client Correspondence Handling
                      </li>
                      <li className="flex items-start">
                        <CheckCircleIcon className="h-5 w-5 text-[#EA3A70] mr-2 flex-shrink-0 mt-0.5" />
                        Secure Signature Collection
                      </li>
                      <li className="flex items-start">
                        <CheckCircleIcon className="h-5 w-5 text-[#EA3A70] mr-2 flex-shrink-0 mt-0.5" />
                        Document Verification & Validation
                      </li>
                      <li className="flex items-start">
                        <CheckCircleIcon className="h-5 w-5 text-[#EA3A70] mr-2 flex-shrink-0 mt-0.5" />
                        Automated Document Routing
                      </li>
                    </ul>
                  </div>
                  <div className="border border-gray-200 rounded-xl p-8 shadow-lg">
                    <div className="p-4 bg-[#1E1B3F]/10 rounded-full w-fit mb-6">
                      <BrainCircuitIcon className="h-10 w-10 text-[#EA3A70]" />
                    </div>
                    <h3 className="text-2xl font-bold text-[#1E1B3F] mb-4">
                      Advanced Support Ecosystem
                    </h3>
                    <ul className="space-y-3 text-gray-700">
                      <li className="flex items-start">
                        <CheckCircleIcon className="h-5 w-5 text-[#EA3A70] mr-2 flex-shrink-0 mt-0.5" />
                        First-Tier Customer Support
                      </li>
                      <li className="flex items-start">
                        <CheckCircleIcon className="h-5 w-5 text-[#EA3A70] mr-2 flex-shrink-0 mt-0.5" />
                        AI-Powered Chat Widget
                      </li>
                      <li className="flex items-start">
                        <CheckCircleIcon className="h-5 w-5 text-[#EA3A70] mr-2 flex-shrink-0 mt-0.5" />
                        AI-Generated Email Responses
                      </li>
                      <li className="flex items-start">
                        <CheckCircleIcon className="h-5 w-5 text-[#EA3A70] mr-2 flex-shrink-0 mt-0.5" />
                        Intelligent Ticket Routing
                      </li>
                      <li className="flex items-start">
                        <CheckCircleIcon className="h-5 w-5 text-[#EA3A70] mr-2 flex-shrink-0 mt-0.5" />
                        Knowledge Base Management
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
            {/* NEW SECTION: Comprehensive Workflow Capabilities */}
            <div className="py-20 px-8 md:px-16 lg:px-24 bg-gradient-to-br from-[#1E1B3F]/5 to-[#EA3A70]/5">
              <div className="max-w-6xl mx-auto">
                <h2 className="text-4xl font-bold text-[#1E1B3F] mb-6 text-center">
                  Limitless Workflow Capabilities
                </h2>
                <p className="text-xl text-gray-700 mb-12 text-center max-w-3xl mx-auto">
                  Our platform offers virtually boundless workflow automation
                  possibilities, with pre-configured solutions for every aspect
                  of corporate service operations
                </p>
                <div className="mb-16">
                  <div className="flex items-center justify-between mb-8">
                    <div className="flex items-center">
                      <div className="p-3 bg-[#1E1B3F]/10 rounded-full mr-4">
                        <GanttChartIcon className="h-8 w-8 text-[#EA3A70]" />
                      </div>
                      <h3 className="text-2xl font-bold text-[#1E1B3F]">
                        Pre-Configured Workflow Library
                      </h3>
                    </div>
                    <div className="flex items-center">
                      <span className="text-sm text-gray-600 mr-2">
                        Fully customizable
                      </span>
                      <div className="bg-[#EA3A70]/10 text-[#EA3A70] px-3 py-1 rounded-full text-sm font-medium">
                        100+ Templates
                      </div>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
                    {/* Entity Formation Workflow */}
                    <div className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden">
                      <div className="p-3 bg-[#1E1B3F] flex items-center justify-between">
                        <div className="flex items-center">
                          <div className="bg-[#EA3A70] rounded-full p-1.5 mr-2">
                            <BuildingIcon className="h-4 w-4 text-white" />
                          </div>
                          <h4 className="text-white font-medium">
                            Entity Formation
                          </h4>
                        </div>
                        <span className="text-xs bg-indigo-900/50 text-indigo-200 px-2 py-0.5 rounded-full">
                          Most Popular
                        </span>
                      </div>
                      <div className="p-5">
                        <p className="text-gray-700 text-sm mb-4">
                          Complete end-to-end company formation process across
                          multiple jurisdictions
                        </p>
                        <div className="space-y-2">
                          <div className="flex items-center">
                            <CheckIcon className="h-4 w-4 text-green-500 mr-2" />
                            <span className="text-sm text-gray-700">
                              Name availability check
                            </span>
                          </div>
                          <div className="flex items-center">
                            <CheckIcon className="h-4 w-4 text-green-500 mr-2" />
                            <span className="text-sm text-gray-700">
                              Document preparation
                            </span>
                          </div>
                          <div className="flex items-center">
                            <CheckIcon className="h-4 w-4 text-green-500 mr-2" />
                            <span className="text-sm text-gray-700">
                              Regulatory filings
                            </span>
                          </div>
                          <div className="flex items-center">
                            <CheckIcon className="h-4 w-4 text-green-500 mr-2" />
                            <span className="text-sm text-gray-700">
                              Bank account setup
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                    {/* Branch Registration Workflow */}
                    <div className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden">
                      <div className="p-3 bg-[#1E1B3F] flex items-center justify-between">
                        <div className="flex items-center">
                          <div className="bg-[#EA3A70] rounded-full p-1.5 mr-2">
                            <GlobeIcon className="h-4 w-4 text-white" />
                          </div>
                          <h4 className="text-white font-medium">
                            Branch Registration
                          </h4>
                        </div>
                      </div>
                      <div className="p-5">
                        <p className="text-gray-700 text-sm mb-4">
                          Streamlined process for establishing foreign branch
                          offices in new jurisdictions
                        </p>
                        <div className="space-y-2">
                          <div className="flex items-center">
                            <CheckIcon className="h-4 w-4 text-green-500 mr-2" />
                            <span className="text-sm text-gray-700">
                              Legal representation
                            </span>
                          </div>
                          <div className="flex items-center">
                            <CheckIcon className="h-4 w-4 text-green-500 mr-2" />
                            <span className="text-sm text-gray-700">
                              Local registrations
                            </span>
                          </div>
                          <div className="flex items-center">
                            <CheckIcon className="h-4 w-4 text-green-500 mr-2" />
                            <span className="text-sm text-gray-700">
                              Tax ID applications
                            </span>
                          </div>
                          <div className="flex items-center">
                            <CheckIcon className="h-4 w-4 text-green-500 mr-2" />
                            <span className="text-sm text-gray-700">
                              Compliance setup
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                    {/* Corporate Changes Workflow */}
                    <div className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden">
                      <div className="p-3 bg-[#1E1B3F] flex items-center justify-between">
                        <div className="flex items-center">
                          <div className="bg-[#EA3A70] rounded-full p-1.5 mr-2">
                            <UsersIcon className="h-4 w-4 text-white" />
                          </div>
                          <h4 className="text-white font-medium">
                            Corporate Changes
                          </h4>
                        </div>
                      </div>
                      <div className="p-5">
                        <p className="text-gray-700 text-sm mb-4">
                          Manage board and shareholder changes with automated
                          compliance and filings
                        </p>
                        <div className="space-y-2">
                          <div className="flex items-center">
                            <CheckIcon className="h-4 w-4 text-green-500 mr-2" />
                            <span className="text-sm text-gray-700">
                              Director appointments/removals
                            </span>
                          </div>
                          <div className="flex items-center">
                            <CheckIcon className="h-4 w-4 text-green-500 mr-2" />
                            <span className="text-sm text-gray-700">
                              Share transfers
                            </span>
                          </div>
                          <div className="flex items-center">
                            <CheckIcon className="h-4 w-4 text-green-500 mr-2" />
                            <span className="text-sm text-gray-700">
                              UBO registration updates
                            </span>
                          </div>
                          <div className="flex items-center">
                            <CheckIcon className="h-4 w-4 text-green-500 mr-2" />
                            <span className="text-sm text-gray-700">
                              Regulatory notifications
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                    {/* Legal Contract Generation */}
                    <div className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden">
                      <div className="p-3 bg-[#1E1B3F] flex items-center justify-between">
                        <div className="flex items-center">
                          <div className="bg-[#EA3A70] rounded-full p-1.5 mr-2">
                            <ScrollTextIcon className="h-4 w-4 text-white" />
                          </div>
                          <h4 className="text-white font-medium">
                            Legal Contract Generation
                          </h4>
                        </div>
                      </div>
                      <div className="p-5">
                        <p className="text-gray-700 text-sm mb-4">
                          AI-powered creation of legally compliant contracts and
                          agreements
                        </p>
                        <div className="space-y-2">
                          <div className="flex items-center">
                            <CheckIcon className="h-4 w-4 text-green-500 mr-2" />
                            <span className="text-sm text-gray-700">
                              Service agreements
                            </span>
                          </div>
                          <div className="flex items-center">
                            <CheckIcon className="h-4 w-4 text-green-500 mr-2" />
                            <span className="text-sm text-gray-700">
                              Employment contracts
                            </span>
                          </div>
                          <div className="flex items-center">
                            <CheckIcon className="h-4 w-4 text-green-500 mr-2" />
                            <span className="text-sm text-gray-700">
                              NDAs and commercial agreements
                            </span>
                          </div>
                          <div className="flex items-center">
                            <CheckIcon className="h-4 w-4 text-green-500 mr-2" />
                            <span className="text-sm text-gray-700">
                              Digital signature collection
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                    {/* Tax Analysis Workflow */}
                    <div className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden">
                      <div className="p-3 bg-[#1E1B3F] flex items-center justify-between">
                        <div className="flex items-center">
                          <div className="bg-[#EA3A70] rounded-full p-1.5 mr-2">
                            <PercentIcon className="h-4 w-4 text-white" />
                          </div>
                          <h4 className="text-white font-medium">
                            Tax Analysis
                          </h4>
                        </div>
                      </div>
                      <div className="p-5">
                        <p className="text-gray-700 text-sm mb-4">
                          Comprehensive VAT and CIT analysis with automated
                          reporting
                        </p>
                        <div className="space-y-2">
                          <div className="flex items-center">
                            <CheckIcon className="h-4 w-4 text-green-500 mr-2" />
                            <span className="text-sm text-gray-700">
                              Quarterly VAT analysis
                            </span>
                          </div>
                          <div className="flex items-center">
                            <CheckIcon className="h-4 w-4 text-green-500 mr-2" />
                            <span className="text-sm text-gray-700">
                              Annual CIT preparation
                            </span>
                          </div>
                          <div className="flex items-center">
                            <CheckIcon className="h-4 w-4 text-green-500 mr-2" />
                            <span className="text-sm text-gray-700">
                              Tax optimization recommendations
                            </span>
                          </div>
                          <div className="flex items-center">
                            <CheckIcon className="h-4 w-4 text-green-500 mr-2" />
                            <span className="text-sm text-gray-700">
                              Automated filing reminders
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                    {/* Annual Reporting Workflow */}
                    <div className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden">
                      <div className="p-3 bg-[#1E1B3F] flex items-center justify-between">
                        <div className="flex items-center">
                          <div className="bg-[#EA3A70] rounded-full p-1.5 mr-2">
                            <FileSpreadsheetIcon className="h-4 w-4 text-white" />
                          </div>
                          <h4 className="text-white font-medium">
                            Annual Reporting
                          </h4>
                        </div>
                      </div>
                      <div className="p-5">
                        <p className="text-gray-700 text-sm mb-4">
                          End-to-end management of annual reporting requirements
                        </p>
                        <div className="space-y-2">
                          <div className="flex items-center">
                            <CheckIcon className="h-4 w-4 text-green-500 mr-2" />
                            <span className="text-sm text-gray-700">
                              Pro forma financial statements
                            </span>
                          </div>
                          <div className="flex items-center">
                            <CheckIcon className="h-4 w-4 text-green-500 mr-2" />
                            <span className="text-sm text-gray-700">
                              Annual return preparation
                            </span>
                          </div>
                          <div className="flex items-center">
                            <CheckIcon className="h-4 w-4 text-green-500 mr-2" />
                            <span className="text-sm text-gray-700">
                              Director's report generation
                            </span>
                          </div>
                          <div className="flex items-center">
                            <CheckIcon className="h-4 w-4 text-green-500 mr-2" />
                            <span className="text-sm text-gray-700">
                              Regulatory filing automation
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="bg-[#1E1B3F] rounded-xl p-8 shadow-lg text-white">
                    <div className="flex items-center mb-6">
                      <div className="p-3 bg-[#EA3A70]/20 rounded-full mr-4">
                        <BrainCircuitIcon className="h-8 w-8 text-[#EA3A70]" />
                      </div>
                      <h3 className="text-2xl font-bold">
                        Custom Workflow Development
                      </h3>
                    </div>
                    <p className="text-indigo-200/90 mb-6">
                      Beyond our extensive library of pre-configured workflows,
                      eBranch offers unlimited possibilities for custom workflow
                      development tailored to your specific business
                      requirements.
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                      <div className="bg-indigo-900/30 rounded-lg p-4 border border-indigo-500/30">
                        <div className="flex items-center mb-3">
                          <LayoutGridIcon className="h-5 w-5 text-[#EA3A70] mr-2" />
                          <h4 className="font-medium text-white">
                            Visual Workflow Builder
                          </h4>
                        </div>
                        <p className="text-indigo-200/80 text-sm">
                          Intuitive drag-and-drop interface for creating custom
                          workflows without coding
                        </p>
                      </div>
                      <div className="bg-indigo-900/30 rounded-lg p-4 border border-indigo-500/30">
                        <div className="flex items-center mb-3">
                          <ListChecksIcon className="h-5 w-5 text-[#EA3A70] mr-2" />
                          <h4 className="font-medium text-white">
                            Conditional Logic
                          </h4>
                        </div>
                        <p className="text-indigo-200/80 text-sm">
                          Sophisticated branching logic to handle complex
                          business rules and exceptions
                        </p>
                      </div>
                      <div className="bg-indigo-900/30 rounded-lg p-4 border border-indigo-500/30">
                        <div className="flex items-center mb-3">
                          <BellIcon className="h-5 w-5 text-[#EA3A70] mr-2" />
                          <h4 className="font-medium text-white">
                            Smart Notifications
                          </h4>
                        </div>
                        <p className="text-indigo-200/80 text-sm">
                          Automated alerts and reminders for deadlines,
                          approvals, and key milestones
                        </p>
                      </div>
                    </div>
                    <div className="flex justify-center">
                      <div className="inline-flex items-center bg-[#EA3A70] text-white px-5 py-2 rounded-lg font-medium">
                        Explore Custom Workflow Development
                        <ArrowRightIcon className="h-4 w-4 ml-2" />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex flex-col md:flex-row gap-8 items-center">
                  <div className="md:w-1/2">
                    <h3 className="text-2xl font-bold text-[#1E1B3F] mb-4">
                      The Future of Workflow Automation
                    </h3>
                    <p className="text-gray-700 mb-4">
                      eBranch's AI-powered workflow capabilities continuously
                      evolve to meet the changing needs of Corporate Service
                      Providers. Our platform learns from your operations to
                      suggest optimizations and new automation opportunities.
                    </p>
                    <div className="space-y-3">
                      <div className="flex items-start">
                        <CheckCircleIcon className="h-5 w-5 text-[#EA3A70] mr-2 flex-shrink-0 mt-0.5" />
                        <div>
                          <p className="text-gray-800 font-medium">
                            Seamless Integration
                          </p>
                          <p className="text-gray-600 text-sm">
                            Connect with existing CRM and ERP systems through
                            our flexible API
                          </p>
                        </div>
                      </div>
                      <div className="flex items-start">
                        <CheckCircleIcon className="h-5 w-5 text-[#EA3A70] mr-2 flex-shrink-0 mt-0.5" />
                        <div>
                          <p className="text-gray-800 font-medium">
                            Continuous Improvement
                          </p>
                          <p className="text-gray-600 text-sm">
                            AI-driven insights identify bottlenecks and suggest
                            process improvements
                          </p>
                        </div>
                      </div>
                      <div className="flex items-start">
                        <CheckCircleIcon className="h-5 w-5 text-[#EA3A70] mr-2 flex-shrink-0 mt-0.5" />
                        <div>
                          <p className="text-gray-800 font-medium">
                            Regulatory Updates
                          </p>
                          <p className="text-gray-600 text-sm">
                            Workflows automatically adapt to changing compliance
                            requirements
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="md:w-1/2">
                    <div className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden">
                      <div className="p-4 bg-[#1E1B3F] flex items-center justify-between">
                        <div className="flex items-center">
                          <div className="bg-[#EA3A70] rounded-full p-1.5 mr-2">
                            <CoinsIcon className="h-4 w-4 text-white" />
                          </div>
                          <h4 className="text-white font-medium">
                            Workflow Analytics Dashboard
                          </h4>
                        </div>
                      </div>
                      <div className="p-5">
                        <div className="flex justify-between mb-4">
                          <h5 className="font-medium text-[#1E1B3F]">
                            Workflow Efficiency Metrics
                          </h5>
                          <div className="text-sm text-gray-500">
                            Last 30 days
                          </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4 mb-4">
                          <div className="bg-gray-50 rounded-lg p-3 border border-gray-200">
                            <div className="text-xl font-bold text-[#1E1B3F]">
                              94%
                            </div>
                            <div className="text-sm text-gray-600">
                              Automation Rate
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-1.5 mt-2">
                              <div className="bg-green-500 h-1.5 rounded-full" style={{
                              width: '94%'
                            }}></div>
                            </div>
                          </div>
                          <div className="bg-gray-50 rounded-lg p-3 border border-gray-200">
                            <div className="text-xl font-bold text-[#1E1B3F]">
                              87%
                            </div>
                            <div className="text-sm text-gray-600">
                              Time Saved
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-1.5 mt-2">
                              <div className="bg-[#EA3A70] h-1.5 rounded-full" style={{
                              width: '87%'
                            }}></div>
                            </div>
                          </div>
                        </div>
                        <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                          <h5 className="font-medium text-[#1E1B3F] text-sm mb-3">
                            Top Performing Workflows
                          </h5>
                          <div className="space-y-3">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center">
                                <BuildingIcon className="h-4 w-4 text-[#EA3A70] mr-2" />
                                <span className="text-sm text-gray-700">
                                  Entity Formation
                                </span>
                              </div>
                              <span className="text-xs bg-green-100 text-green-600 px-2 py-0.5 rounded-full">
                                98% efficiency
                              </span>
                            </div>
                            <div className="flex items-center justify-between">
                              <div className="flex items-center">
                                <PercentIcon className="h-4 w-4 text-[#EA3A70] mr-2" />
                                <span className="text-sm text-gray-700">
                                  VAT Analysis
                                </span>
                              </div>
                              <span className="text-xs bg-green-100 text-green-600 px-2 py-0.5 rounded-full">
                                95% efficiency
                              </span>
                            </div>
                            <div className="flex items-center justify-between">
                              <div className="flex items-center">
                                <UsersIcon className="h-4 w-4 text-[#EA3A70] mr-2" />
                                <span className="text-sm text-gray-700">
                                  Board Changes
                                </span>
                              </div>
                              <span className="text-xs bg-green-100 text-green-600 px-2 py-0.5 rounded-full">
                                92% efficiency
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* User Experience Section - CSP Users */}
            <div className="py-20 px-8 md:px-16 lg:px-24 bg-gradient-to-br from-[#1E1B3F]/10 to-[#EA3A70]/5">
              <div className="max-w-6xl mx-auto">
                <h2 className="text-4xl font-bold text-[#1E1B3F] mb-4 text-center">
                  The CSP Experience
                </h2>
                <p className="text-xl text-gray-700 mb-12 text-center max-w-3xl mx-auto">
                  Designed specifically for Corporate Service Providers to
                  streamline operations and enhance client service
                </p>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
                  <div className="bg-white rounded-xl shadow-xl overflow-hidden border border-gray-200">
                    <div className="p-4 bg-[#1E1B3F] border-b border-indigo-500/30 flex justify-between items-center">
                      <div className="flex items-center">
                        <div className="bg-[#EA3A70] rounded-full p-1.5 mr-2">
                          <UserIcon className="h-4 w-4 text-white" />
                        </div>
                        <h3 className="text-lg font-medium text-white">
                          Client Onboarding Dashboard
                        </h3>
                      </div>
                      <div className="flex space-x-2 text-xs text-indigo-300">
                        <span className="px-2 py-0.5 bg-indigo-900/50 rounded-full">
                          Step 2 of 5
                        </span>
                      </div>
                    </div>
                    <div className="p-6">
                      <div className="mb-6">
                        <div className="flex justify-between mb-4">
                          <h4 className="text-[#1E1B3F] font-medium">
                            New Client Setup
                          </h4>
                          <div className="flex items-center text-xs text-green-600">
                            <CheckIcon className="h-3 w-3 mr-1" />
                            <span>Auto-saved</span>
                          </div>
                        </div>
                        <div className="space-y-4">
                          <div>
                            <label className="block text-sm font-medium text-gray-600 mb-1">
                              Client Company Name
                            </label>
                            <div className="relative">
                              <input type="text" className="w-full bg-gray-50 border border-gray-300 rounded-lg px-4 py-2 text-gray-800" value="TechVision Solutions B.V." />
                            </div>
                          </div>
                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <label className="block text-sm font-medium text-gray-600 mb-1">
                                Jurisdiction
                              </label>
                              <select className="w-full bg-gray-50 border border-gray-300 rounded-lg px-4 py-2 text-gray-800">
                                <option>Netherlands</option>
                              </select>
                            </div>
                            <div>
                              <label className="block text-sm font-medium text-gray-600 mb-1">
                                Entity Type
                              </label>
                              <select className="w-full bg-gray-50 border border-gray-300 rounded-lg px-4 py-2 text-gray-800">
                                <option>B.V. (Private Limited)</option>
                              </select>
                            </div>
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-600 mb-1">
                              Service Package
                            </label>
                            <select className="w-full bg-gray-50 border border-gray-300 rounded-lg px-4 py-2 text-gray-800">
                              <option>Full Compliance Package</option>
                            </select>
                          </div>
                        </div>
                      </div>
                      <div className="bg-gray-50 rounded-lg p-4 border border-gray-200 mb-6">
                        <h5 className="font-medium text-[#1E1B3F] mb-3">
                          Automated Workflow
                        </h5>
                        <div className="space-y-3">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center">
                              <CheckIcon className="h-4 w-4 text-green-500 mr-2" />
                              <span className="text-sm text-gray-700">
                                Create client profile
                              </span>
                            </div>
                            <span className="text-xs text-gray-500">
                              Completed
                            </span>
                          </div>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center">
                              <CheckIcon className="h-4 w-4 text-green-500 mr-2" />
                              <span className="text-sm text-gray-700">
                                Send welcome email
                              </span>
                            </div>
                            <span className="text-xs text-gray-500">
                              Completed
                            </span>
                          </div>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center">
                              <div className="h-4 w-4 rounded-full border-2 border-[#EA3A70] mr-2 flex items-center justify-center">
                                <div className="h-1.5 w-1.5 rounded-full bg-[#EA3A70]"></div>
                              </div>
                              <span className="text-sm text-gray-800 font-medium">
                                Request KYC documents
                              </span>
                            </div>
                            <span className="text-xs text-[#EA3A70]">
                              In Progress
                            </span>
                          </div>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center">
                              <div className="h-4 w-4 rounded-full border-2 border-gray-300 mr-2"></div>
                              <span className="text-sm text-gray-600">
                                Create service agreement
                              </span>
                            </div>
                            <span className="text-xs text-gray-500">
                              Pending
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="flex justify-between">
                        <button className="bg-gray-100 text-gray-700 text-sm px-4 py-2 rounded-md border border-gray-300">
                          Previous: Basic Info
                        </button>
                        <button className="bg-[#EA3A70] text-white text-sm px-4 py-2 rounded-md">
                          Continue Process
                        </button>
                      </div>
                    </div>
                  </div>
                  <div className="bg-white rounded-xl shadow-xl overflow-hidden border border-gray-200">
                    <div className="p-4 bg-[#1E1B3F] border-b border-indigo-500/30 flex justify-between items-center">
                      <div className="flex items-center">
                        <div className="bg-[#EA3A70] rounded-full p-1.5 mr-2">
                          <BarChart3Icon className="h-4 w-4 text-white" />
                        </div>
                        <h3 className="text-lg font-medium text-white">
                          Compliance Analytics
                        </h3>
                      </div>
                      <div className="flex items-center">
                        <CalendarIcon className="h-4 w-4 text-indigo-300 mr-1" />
                        <span className="text-xs text-indigo-300">Q2 2023</span>
                      </div>
                    </div>
                    <div className="p-6">
                      <div className="grid grid-cols-2 gap-4 mb-6">
                        <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                          <div className="flex items-center mb-2">
                            <div className="p-2 bg-green-100 rounded-md mr-3">
                              <CheckCircleIcon className="h-5 w-5 text-green-600" />
                            </div>
                            <div>
                              <div className="text-2xl font-bold text-gray-800">
                                98%
                              </div>
                              <div className="text-sm text-gray-600">
                                Compliance Rate
                              </div>
                            </div>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2.5">
                            <div className="bg-green-600 h-2.5 rounded-full" style={{
                            width: '98%'
                          }}></div>
                          </div>
                        </div>
                        <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                          <div className="flex items-center mb-2">
                            <div className="p-2 bg-blue-100 rounded-md mr-3">
                              <ClipboardCheckIcon className="h-5 w-5 text-blue-600" />
                            </div>
                            <div>
                              <div className="text-2xl font-bold text-gray-800">
                                45
                              </div>
                              <div className="text-sm text-gray-600">
                                KYC Reviews
                              </div>
                            </div>
                          </div>
                          <div className="flex text-xs text-gray-500 justify-between">
                            <span>Completed: 42</span>
                            <span>Pending: 3</span>
                          </div>
                        </div>
                      </div>
                      <div className="bg-gray-50 rounded-lg p-4 border border-gray-200 mb-6">
                        <h5 className="font-medium text-[#1E1B3F] mb-3">
                          Upcoming Deadlines
                        </h5>
                        <div className="space-y-3">
                          <div className="flex items-center justify-between p-2 bg-white rounded border border-gray-200">
                            <div className="flex items-center">
                              <CalendarIcon className="h-4 w-4 text-[#EA3A70] mr-2" />
                              <span className="text-sm text-gray-800">
                                Annual Compliance Review - TechVision B.V.
                              </span>
                            </div>
                            <span className="text-xs bg-red-100 text-red-600 px-2 py-0.5 rounded-full">
                              3 days left
                            </span>
                          </div>
                          <div className="flex items-center justify-between p-2 bg-white rounded border border-gray-200">
                            <div className="flex items-center">
                              <CalendarIcon className="h-4 w-4 text-[#EA3A70] mr-2" />
                              <span className="text-sm text-gray-800">
                                VAT Filing - Global Ventures Ltd.
                              </span>
                            </div>
                            <span className="text-xs bg-yellow-100 text-yellow-600 px-2 py-0.5 rounded-full">
                              10 days left
                            </span>
                          </div>
                          <div className="flex items-center justify-between p-2 bg-white rounded border border-gray-200">
                            <div className="flex items-center">
                              <CalendarIcon className="h-4 w-4 text-[#EA3A70] mr-2" />
                              <span className="text-sm text-gray-800">
                                Director Update - InnoTech GmbH
                              </span>
                            </div>
                            <span className="text-xs bg-green-100 text-green-600 px-2 py-0.5 rounded-full">
                              15 days left
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="flex justify-between">
                        <button className="bg-gray-100 text-gray-700 text-sm px-4 py-2 rounded-md border border-gray-300">
                          Export Report
                        </button>
                        <button className="bg-[#EA3A70] text-white text-sm px-4 py-2 rounded-md">
                          Schedule Reviews
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="text-center">
                  <p className="text-gray-700 mb-6 max-w-3xl mx-auto">
                    eBranch integrates seamlessly with your existing workflows,
                    allowing your team to focus on high-value activities while
                    routine tasks are automated.
                  </p>
                  <div className="inline-flex items-center bg-[#1E1B3F] text-white px-6 py-3 rounded-lg text-lg font-medium">
                    Explore CSP Features
                    <ArrowRightIcon className="h-5 w-5 ml-2" />
                  </div>
                </div>
              </div>
            </div>
            {/* User Experience Section - End Clients */}
            <div className="py-20 px-8 md:px-16 lg:px-24 bg-white">
              <div className="max-w-6xl mx-auto">
                <h2 className="text-4xl font-bold text-[#1E1B3F] mb-4 text-center">
                  The Client Experience
                </h2>
                <p className="text-xl text-gray-700 mb-12 text-center max-w-3xl mx-auto">
                  Provide your clients with intuitive, branded interfaces for
                  document submission, entity management, and ongoing compliance
                </p>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
                  <div className="bg-white rounded-xl shadow-xl overflow-hidden border border-gray-200">
                    <div className="p-4 bg-[#1E1B3F] border-b border-indigo-500/30 flex justify-between items-center">
                      <div className="flex items-center">
                        <div className="bg-[#EA3A70] rounded-full p-1.5 mr-2">
                          <FileTextIcon className="h-4 w-4 text-white" />
                        </div>
                        <h3 className="text-lg font-medium text-white">
                          Document Upload Portal
                        </h3>
                      </div>
                      <div className="flex items-center">
                        <div className="h-2 w-2 rounded-full bg-green-400 mr-2"></div>
                        <span className="text-xs text-indigo-200">
                          Secure Connection
                        </span>
                      </div>
                    </div>
                    <div className="p-6">
                      <div className="bg-gray-50 rounded-lg p-4 mb-6">
                        <div className="flex items-center mb-4">
                          <CheckCircleIcon className="h-5 w-5 text-[#EA3A70] mr-2" />
                          <h4 className="text-[#1E1B3F] font-medium">
                            Document Request
                          </h4>
                        </div>
                        <p className="text-gray-700 text-sm mb-4">
                          Your corporate service provider has requested the
                          following documents for KYC verification:
                        </p>
                        <div className="space-y-3 mb-4">
                          <div className="flex items-center justify-between bg-white rounded-lg p-3 border border-gray-200">
                            <div className="flex items-center">
                              <FileTextIcon className="h-5 w-5 text-[#EA3A70] mr-2" />
                              <span className="text-sm text-gray-800">
                                Passport Copy (Primary Director)
                              </span>
                            </div>
                            <div className="flex space-x-2">
                              <span className="bg-[#EA3A70]/20 text-[#EA3A70] text-xs px-2 py-0.5 rounded-full">
                                Required
                              </span>
                            </div>
                          </div>
                          <div className="flex items-center justify-between bg-white rounded-lg p-3 border border-gray-200">
                            <div className="flex items-center">
                              <FileTextIcon className="h-5 w-5 text-[#EA3A70] mr-2" />
                              <span className="text-sm text-gray-800">
                                Proof of Address ( 3 months old)
                              </span>
                            </div>
                            <div className="flex space-x-2">
                              <span className="bg-[#EA3A70]/20 text-[#EA3A70] text-xs px-2 py-0.5 rounded-full">
                                Required
                              </span>
                            </div>
                          </div>
                          <div className="flex items-center justify-between bg-white rounded-lg p-3 border border-gray-200">
                            <div className="flex items-center">
                              <FileTextIcon className="h-5 w-5 text-[#EA3A70] mr-2" />
                              <span className="text-sm text-gray-800">
                                Bank Reference Letter
                              </span>
                            </div>
                            <div className="flex space-x-2">
                              <span className="bg-gray-200 text-gray-600 text-xs px-2 py-0.5 rounded-full">
                                Optional
                              </span>
                            </div>
                          </div>
                        </div>
                        <div className="border border-dashed border-gray-300 rounded-lg p-4 text-center mb-4">
                          <div className="text-gray-500 mb-2">
                            <FileTextIcon className="h-10 w-10 mx-auto mb-2" />
                            <p className="text-sm">
                              Drag and drop files here or click to browse
                            </p>
                          </div>
                          <button className="mt-2 bg-gray-100 text-gray-700 text-sm px-4 py-1.5 rounded-md border border-gray-300">
                            Select Files
                          </button>
                        </div>
                        <div className="flex justify-end">
                          <button className="bg-[#EA3A70] text-white text-sm px-4 py-2 rounded-md">
                            Upload Documents
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="bg-white rounded-xl shadow-xl overflow-hidden border border-gray-200">
                    <div className="p-4 bg-[#1E1B3F] border-b border-indigo-500/30 flex justify-between items-center">
                      <div className="flex items-center">
                        <div className="bg-[#EA3A70] rounded-full p-1.5 mr-2">
                          <MessageCircleIcon className="h-4 w-4 text-white" />
                        </div>
                        <h3 className="text-lg font-medium text-white">
                          Support Chat
                        </h3>
                      </div>
                      <div className="flex items-center">
                        <div className="h-2 w-2 rounded-full bg-green-400 mr-2"></div>
                        <span className="text-xs text-indigo-200">Online</span>
                      </div>
                    </div>
                    <div className="p-6">
                      <div className="bg-gray-50 rounded-lg p-4 mb-6 h-[350px] flex flex-col">
                        <div className="flex-1 overflow-y-auto space-y-4 mb-4">
                          <div className="flex items-start">
                            <div className="bg-[#1E1B3F] rounded-full p-1.5 mr-2 flex-shrink-0">
                              <BrainCircuitIcon className="h-4 w-4 text-white" />
                            </div>
                            <div className="bg-[#1E1B3F]/10 rounded-lg p-3 max-w-xs">
                              <p className="text-sm text-gray-800">
                                Hello! I'm your eBranch assistant. How can I
                                help you today with your company administration?
                              </p>
                            </div>
                          </div>
                          <div className="flex items-start justify-end">
                            <div className="bg-[#EA3A70]/10 rounded-lg p-3 max-w-xs">
                              <p className="text-sm text-gray-800">
                                I need to update my company's registered
                                address. How do I do that?
                              </p>
                            </div>
                            <div className="bg-gray-200 rounded-full p-1.5 ml-2 flex-shrink-0">
                              <UserIcon className="h-4 w-4 text-gray-600" />
                            </div>
                          </div>
                          <div className="flex items-start">
                            <div className="bg-[#1E1B3F] rounded-full p-1.5 mr-2 flex-shrink-0">
                              <BrainCircuitIcon className="h-4 w-4 text-white" />
                            </div>
                            <div className="bg-[#1E1B3F]/10 rounded-lg p-3 max-w-xs">
                              <p className="text-sm text-gray-800">
                                To update your registered address, you'll need
                                to:
                              </p>
                              <ol className="text-sm text-gray-800 list-decimal ml-4 mt-2 space-y-1">
                                <li>Go to the "Company Details" section</li>
                                <li>Click on "Edit Registered Address"</li>
                                <li>Enter your new address details</li>
                                <li>
                                  Upload proof of address (utility bill, lease
                                  agreement)
                                </li>
                                <li>Submit for approval</li>
                              </ol>
                              <p className="text-sm text-gray-800 mt-2">
                                Would you like me to guide you through this
                                process?
                              </p>
                            </div>
                          </div>
                          <div className="flex items-start justify-end">
                            <div className="bg-[#EA3A70]/10 rounded-lg p-3 max-w-xs">
                              <p className="text-sm text-gray-800">
                                Yes, please guide me through it.
                              </p>
                            </div>
                            <div className="bg-gray-200 rounded-full p-1.5 ml-2 flex-shrink-0">
                              <UserIcon className="h-4 w-4 text-gray-600" />
                            </div>
                          </div>
                          <div className="flex items-start">
                            <div className="bg-[#1E1B3F] rounded-full p-1.5 mr-2 flex-shrink-0">
                              <BrainCircuitIcon className="h-4 w-4 text-white" />
                            </div>
                            <div className="bg-[#1E1B3F]/10 rounded-lg p-3 max-w-xs">
                              <p className="text-sm text-gray-800">
                                Great! I'll help you update your registered
                                address. First, let me take you to the Company
                                Details section...
                              </p>
                            </div>
                          </div>
                        </div>
                        <div className="relative">
                          <input type="text" placeholder="Type your message..." className="w-full bg-white border border-gray-300 rounded-lg px-4 py-2 pr-10" />
                          <button className="absolute right-3 top-1/2 transform -translate-y-1/2 text-[#EA3A70]">
                            <ArrowRightIcon className="h-5 w-5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="text-center">
                  <p className="text-gray-700 mb-6 max-w-3xl mx-auto">
                    Your clients enjoy a seamless, branded experience that
                    simplifies compliance and administrative tasks while
                    maintaining the highest security standards.
                  </p>
                  <div className="inline-flex items-center bg-[#1E1B3F] text-white px-6 py-3 rounded-lg text-lg font-medium">
                    Explore Client Features
                    <ArrowRightIcon className="h-5 w-5 ml-2" />
                  </div>
                </div>
              </div>
            </div>
            {/* CTA Section */}
            <div className="py-20 px-8 md:px-16 lg:px-24 bg-gradient-to-br from-[#1E1B3F] to-[#0A0826] text-white">
              <div className="max-w-6xl mx-auto text-center">
                <h2 className="text-4xl font-bold mb-6">
                  Ready to transform your corporate service operations?
                </h2>
                <p className="text-xl text-indigo-200/80 mb-8 max-w-3xl mx-auto">
                  Join forward-thinking Corporate Service Providers that are
                  saving time and money with our innovative AI agent platform.
                </p>
                <div className="flex flex-wrap gap-4 justify-center mb-12">
                  <div className="bg-[#EA3A70] text-white px-8 py-4 rounded-lg inline-flex items-center text-xl font-medium">
                    Schedule a Demo
                    <ArrowRightIcon className="h-6 w-6 ml-2" />
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm text-white px-8 py-4 rounded-lg inline-flex items-center text-xl font-medium border border-white/20">
                    View Pricing
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
                  <div className="flex items-center justify-center">
                    <MapPinIcon className="h-6 w-6 text-[#EA3A70] mr-3" />
                    <span className="text-indigo-200">
                      Innovation Center, London, UK
                    </span>
                  </div>
                  <div className="flex items-center justify-center">
                    <MailIcon className="h-6 w-6 text-[#EA3A70] mr-3" />
                    <span className="text-indigo-200">info@ebranch.ai</span>
                  </div>
                  <div className="flex items-center justify-center">
                    <PhoneIcon className="h-6 w-6 text-[#EA3A70] mr-3" />
                    <span className="text-indigo-200">+44 123 456 789</span>
                  </div>
                </div>
              </div>
            </div>
            {/* Final Visual Cover Page */}
            <div className="bg-gradient-to-br from-[#1E1B3F] to-[#0A0826] text-white min-h-[80vh] flex flex-col justify-center items-center px-8 py-20 relative overflow-hidden">
              <div className="absolute inset-0 opacity-20">
                <div className="absolute top-0 left-0 w-full h-full bg-[url('https://images.unsplash.com/photo-1573164713988-8665fc963095?ixlib=rb-1.2.1&auto=format&fit=crop&w=1600&q=80')] bg-cover bg-center mix-blend-overlay"></div>
              </div>
              {/* Abstract geometric shapes */}
              <div className="absolute top-[20%] left-[20%] w-32 h-32 bg-[#EA3A70]/20 rounded-full blur-3xl"></div>
              <div className="absolute bottom-[30%] right-[20%] w-40 h-40 bg-indigo-500/20 rounded-full blur-3xl"></div>
              <div className="absolute top-[40%] right-[30%] w-24 h-24 bg-blue-500/20 rounded-full blur-3xl"></div>
              <div className="relative z-10 text-center">
                <div className="flex items-center justify-center mb-8">
                  <BrainCircuitIcon className="h-16 w-16 text-[#EA3A70]" />
                </div>
                <h2 className="text-4xl font-light mb-6 text-indigo-200">
                  The Future of Corporate Services
                </h2>
                <p className="text-xl text-indigo-200/60 max-w-lg mx-auto">
                  AI-Powered Infrastructure for Corporate Service Providers
                </p>
              </div>
              <div className="absolute bottom-8 left-0 w-full text-center">
                <p className="text-indigo-200/60 text-sm">
                  © {new Date().getFullYear()} eBranch. All rights reserved.
                </p>
              </div>
            </div>
          </div>
        </div>
        {/* Print Styles - These will only apply when printing */}
        <style dangerouslySetInnerHTML={{
        __html: `
          @media print {
            body * {
              visibility: hidden;
            }
            .max-w-7xl, .max-w-7xl * {
              visibility: visible;
            }
            .max-w-7xl {
              position: absolute;
              left: 0;
              top: 0;
            }
            .mb-6 {
              display: none;
            }
            @page {
              margin: 0;
            }
          }
        `
      }} />
      </div>
    </EBranchLayout>;
}