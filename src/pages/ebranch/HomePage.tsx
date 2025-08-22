import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { EBranchLayout } from '../../components/ebranch/layout/EBranchLayout';
import { ArrowRightIcon, BrainCircuitIcon, BuildingIcon, CheckCircleIcon, DatabaseIcon, GlobeIcon, HeadphonesIcon, MessageCircleIcon, ShieldIcon, ClipboardCheckIcon, FileTextIcon, PlayIcon, UserIcon, FolderIcon, CalendarIcon, MailIcon, CheckIcon, AlertCircleIcon, GanttChartIcon, FileSpreadsheetIcon, UsersIcon, ScrollTextIcon, PercentIcon, CoinsIcon, BellIcon, LayoutGridIcon, ListChecksIcon, ChevronRightIcon, BarChart3Icon } from 'lucide-react';
export function HomePage() {
  const [activeWorkflow, setActiveWorkflow] = useState('entity');
  return <EBranchLayout>
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-b from-[#1E1B3F] to-[#0A0826]">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1573164713988-8665fc963095?ixlib=rb-1.2.1&auto=format&fit=crop&w=1600&q=80')] opacity-10 bg-cover bg-center mix-blend-overlay"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-[#0A0826] via-transparent to-transparent"></div>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="max-w-3xl">
              <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl mb-6 bg-clip-text text-transparent bg-gradient-to-r from-white to-indigo-200">
                Automate Your CSP Operations.{' '}
                <span className="text-white">Save €13,750 Monthly.</span>
              </h1>
              <p className="text-xl text-indigo-200/80 mb-8">
                Seamless integration with your existing CRM through intelligent
                agent technology - the comprehensive outsourcing solution
                designed exclusively for Corporate Service Providers.
              </p>
              <div className="flex flex-wrap gap-4">
                <a href="https://calendly.com/ebranch/demo" target="_blank" rel="noopener noreferrer" className="px-6 py-3 bg-[#EA3A70] text-white rounded-lg hover:bg-[#EA3A70]/90 transition-colors flex items-center">
                  Schedule a Demo
                  <ArrowRightIcon className="h-5 w-5 ml-2" />
                </a>
                <a href="https://ebranch.ai/solutions" target="_blank" rel="noopener noreferrer" className="px-6 py-3 bg-indigo-900/50 text-white rounded-lg border border-indigo-500/30 hover:bg-indigo-800/50 transition-colors">
                  Explore Solutions
                </a>
              </div>
            </div>
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-indigo-500/30 bg-indigo-900/20 backdrop-blur-sm">
              <div className="p-6">
                <div className="bg-[#1E1B3F] rounded-xl p-6 border border-indigo-500/30 shadow-lg">
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center">
                      <div className="bg-[#EA3A70] rounded-full p-2 mr-3">
                        <BrainCircuitIcon className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-white">
                          eBranch Workflow Center
                        </h3>
                        <p className="text-indigo-200/70 text-sm">
                          AI-powered process automation
                        </p>
                      </div>
                    </div>
                    <div className="flex space-x-2">
                      <button className="bg-indigo-900/50 hover:bg-indigo-900/70 text-indigo-200 p-1.5 rounded-md">
                        <FileTextIcon className="h-4 w-4" />
                      </button>
                      <button className="bg-indigo-900/50 hover:bg-indigo-900/70 text-indigo-200 p-1.5 rounded-md">
                        <UserIcon className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                  <div className="mb-6">
                    <div className="grid grid-cols-2 gap-2 mb-4">
                      <div className="col-span-2">
                        <p className="text-sm font-medium text-indigo-300 mb-2">
                          Quick Actions
                        </p>
                      </div>
                      <button className="bg-indigo-900/30 hover:bg-indigo-900/50 text-white rounded-lg p-3 flex items-center justify-between border border-indigo-500/30">
                        <div className="flex items-center">
                          <UserIcon className="h-5 w-5 text-[#EA3A70] mr-2" />
                          <span className="text-sm">Client Onboarding</span>
                        </div>
                        <PlayIcon className="h-4 w-4 text-indigo-400" />
                      </button>
                      <button className="bg-indigo-900/30 hover:bg-indigo-900/50 text-white rounded-lg p-3 flex items-center justify-between border border-indigo-500/30">
                        <div className="flex items-center">
                          <FileTextIcon className="h-5 w-5 text-[#EA3A70] mr-2" />
                          <span className="text-sm">KYC Request</span>
                        </div>
                        <PlayIcon className="h-4 w-4 text-indigo-400" />
                      </button>
                      <button className="bg-indigo-900/30 hover:bg-indigo-900/50 text-white rounded-lg p-3 flex items-center justify-between border border-indigo-500/30">
                        <div className="flex items-center">
                          <FolderIcon className="h-5 w-5 text-[#EA3A70] mr-2" />
                          <span className="text-sm">Company Formation</span>
                        </div>
                        <PlayIcon className="h-4 w-4 text-indigo-400" />
                      </button>
                      <button className="bg-indigo-900/30 hover:bg-indigo-900/50 text-white rounded-lg p-3 flex items-center justify-between border border-indigo-500/30">
                        <div className="flex items-center">
                          <CalendarIcon className="h-5 w-5 text-[#EA3A70] mr-2" />
                          <span className="text-sm">Schedule Meeting</span>
                        </div>
                        <PlayIcon className="h-4 w-4 text-indigo-400" />
                      </button>
                    </div>
                    <div className="bg-indigo-900/50 rounded-lg p-4 border border-indigo-500/30">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center">
                          <UserIcon className="h-5 w-5 text-[#EA3A70] mr-2" />
                          <h4 className="text-white font-medium">
                            Client Onboarding Workflow
                          </h4>
                        </div>
                        <span className="bg-[#EA3A70]/20 text-[#EA3A70] text-xs px-2 py-1 rounded-full">
                          Active
                        </span>
                      </div>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center">
                            <CheckIcon className="h-4 w-4 text-green-400 mr-2" />
                            <span className="text-sm text-indigo-200">
                              Create client profile
                            </span>
                          </div>
                          <span className="text-xs text-indigo-400">
                            Completed
                          </span>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center">
                            <CheckIcon className="h-4 w-4 text-green-400 mr-2" />
                            <span className="text-sm text-indigo-200">
                              Send welcome email
                            </span>
                          </div>
                          <span className="text-xs text-indigo-400">
                            Completed
                          </span>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center">
                            <div className="h-4 w-4 rounded-full border-2 border-[#EA3A70] mr-2 flex items-center justify-center">
                              <div className="h-1.5 w-1.5 rounded-full bg-[#EA3A70]"></div>
                            </div>
                            <span className="text-sm text-white">
                              Request KYC documents
                            </span>
                          </div>
                          <span className="text-xs text-[#EA3A70]">
                            In Progress
                          </span>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center">
                            <div className="h-4 w-4 rounded-full border-2 border-indigo-500/50 mr-2"></div>
                            <span className="text-sm text-indigo-300">
                              Create service agreement
                            </span>
                          </div>
                          <span className="text-xs text-indigo-400">
                            Pending
                          </span>
                        </div>
                      </div>
                      <div className="mt-4 flex justify-between">
                        <button className="bg-indigo-900/70 text-indigo-200 text-xs px-3 py-1.5 rounded-md border border-indigo-500/30">
                          View Details
                        </button>
                        <button className="bg-[#EA3A70] text-white text-xs px-3 py-1.5 rounded-md">
                          Continue Process
                        </button>
                      </div>
                    </div>
                  </div>
                  <div className="relative">
                    <input type="text" placeholder="Type a command or ask for help..." className="w-full bg-indigo-900/30 border border-indigo-500/30 rounded-lg px-4 py-2 text-white pr-10" />
                    <button className="absolute right-3 top-1/2 transform -translate-y-1/2 text-indigo-300 hover:text-white">
                      <MessageCircleIcon className="h-5 w-5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* NEW SECTION: Workflow Showcase */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-white mb-4">
            Limitless Workflow Capabilities
          </h2>
          <p className="text-xl text-indigo-200/80 max-w-3xl mx-auto">
            Our platform offers virtually boundless workflow automation
            possibilities, with pre-configured solutions for every aspect of
            corporate service operations
          </p>
        </div>
        <div className="mb-10">
          <div className="flex overflow-x-auto pb-4 space-x-2 mb-6 scrollbar-hide">
            <button onClick={() => setActiveWorkflow('entity')} className={`px-4 py-2 rounded-full whitespace-nowrap text-sm font-medium flex items-center ${activeWorkflow === 'entity' ? 'bg-[#EA3A70] text-white' : 'bg-indigo-900/30 text-indigo-200 border border-indigo-500/30'}`}>
              <BuildingIcon className="h-4 w-4 mr-2" />
              Entity Formation
            </button>
            <button onClick={() => setActiveWorkflow('branch')} className={`px-4 py-2 rounded-full whitespace-nowrap text-sm font-medium flex items-center ${activeWorkflow === 'branch' ? 'bg-[#EA3A70] text-white' : 'bg-indigo-900/30 text-indigo-200 border border-indigo-500/30'}`}>
              <GlobeIcon className="h-4 w-4 mr-2" />
              Branch Registration
            </button>
            <button onClick={() => setActiveWorkflow('board')} className={`px-4 py-2 rounded-full whitespace-nowrap text-sm font-medium flex items-center ${activeWorkflow === 'board' ? 'bg-[#EA3A70] text-white' : 'bg-indigo-900/30 text-indigo-200 border border-indigo-500/30'}`}>
              <UsersIcon className="h-4 w-4 mr-2" />
              Board Changes
            </button>
            <button onClick={() => setActiveWorkflow('legal')} className={`px-4 py-2 rounded-full whitespace-nowrap text-sm font-medium flex items-center ${activeWorkflow === 'legal' ? 'bg-[#EA3A70] text-white' : 'bg-indigo-900/30 text-indigo-200 border border-indigo-500/30'}`}>
              <ScrollTextIcon className="h-4 w-4 mr-2" />
              Legal Contract Generation
            </button>
            <button onClick={() => setActiveWorkflow('vat')} className={`px-4 py-2 rounded-full whitespace-nowrap text-sm font-medium flex items-center ${activeWorkflow === 'vat' ? 'bg-[#EA3A70] text-white' : 'bg-indigo-900/30 text-indigo-200 border border-indigo-500/30'}`}>
              <PercentIcon className="h-4 w-4 mr-2" />
              VAT Analysis
            </button>
            <button onClick={() => setActiveWorkflow('annual')} className={`px-4 py-2 rounded-full whitespace-nowrap text-sm font-medium flex items-center ${activeWorkflow === 'annual' ? 'bg-[#EA3A70] text-white' : 'bg-indigo-900/30 text-indigo-200 border border-indigo-500/30'}`}>
              <FileSpreadsheetIcon className="h-4 w-4 mr-2" />
              Annual Reporting
            </button>
          </div>
          {/* Entity Formation Workflow */}
          {activeWorkflow === 'entity' && <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 animate-fadeIn">
              <div className="bg-[#1E1B3F]/70 backdrop-blur-sm rounded-xl p-6 border border-indigo-500/30">
                <div className="flex items-center mb-6">
                  <div className="p-3 bg-indigo-900/50 rounded-lg mr-4">
                    <BuildingIcon className="h-7 w-7 text-[#EA3A70]" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white">
                      Entity Formation Workflow
                    </h3>
                    <p className="text-indigo-200/70">
                      Complete end-to-end company formation process
                    </p>
                  </div>
                </div>
                <div className="space-y-4 mb-6">
                  <div className="flex items-start">
                    <CheckCircleIcon className="h-5 w-5 text-[#EA3A70] mr-3 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-white font-medium">
                        Automated Entity Name Check
                      </p>
                      <p className="text-indigo-200/70 text-sm">
                        Instantly verify name availability across multiple
                        jurisdictions
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <CheckCircleIcon className="h-5 w-5 text-[#EA3A70] mr-3 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-white font-medium">
                        Document Preparation
                      </p>
                      <p className="text-indigo-200/70 text-sm">
                        AI-generated formation documents based on jurisdiction
                        requirements
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <CheckCircleIcon className="h-5 w-5 text-[#EA3A70] mr-3 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-white font-medium">
                        Regulatory Filings
                      </p>
                      <p className="text-indigo-200/70 text-sm">
                        Automated submission to relevant authorities with status
                        tracking
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <CheckCircleIcon className="h-5 w-5 text-[#EA3A70] mr-3 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-white font-medium">
                        Post-Formation Setup
                      </p>
                      <p className="text-indigo-200/70 text-sm">
                        Bank account opening, tax registrations, and compliance
                        setup
                      </p>
                    </div>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <div className="text-sm text-indigo-200/70">
                    <span className="text-[#EA3A70] font-medium">60+</span>{' '}
                    jurisdictions supported
                  </div>
                  <button className="bg-indigo-900/50 hover:bg-indigo-900/70 text-white px-4 py-2 rounded-lg border border-indigo-500/30 text-sm flex items-center">
                    View Demo
                    <PlayIcon className="h-4 w-4 ml-2" />
                  </button>
                </div>
              </div>
              <div className="bg-[#1E1B3F] rounded-xl overflow-hidden border border-indigo-500/30">
                <div className="p-4 border-b border-indigo-500/30 flex justify-between items-center">
                  <div className="flex items-center">
                    <div className="bg-[#EA3A70] rounded-full p-1.5 mr-2">
                      <BuildingIcon className="h-4 w-4 text-white" />
                    </div>
                    <h3 className="text-lg font-medium text-white">
                      Company Formation Wizard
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
                      <h4 className="text-white font-medium">
                        Company Details
                      </h4>
                      <div className="flex items-center text-xs text-indigo-300">
                        <CheckIcon className="h-3 w-3 mr-1" />
                        <span>Auto-saved</span>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-indigo-200 mb-1">
                          Proposed Company Name
                        </label>
                        <div className="relative">
                          <input type="text" className="w-full bg-indigo-900/30 border border-indigo-500/30 rounded-lg px-4 py-2 text-white" value="TechVision Solutions B.V." />
                          <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                            <div className="flex items-center text-xs text-green-400">
                              <CheckIcon className="h-3 w-3 mr-1" />
                              <span>Available</span>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-indigo-200 mb-1">
                            Jurisdiction
                          </label>
                          <select className="w-full bg-indigo-900/30 border border-indigo-500/30 rounded-lg px-4 py-2 text-white">
                            <option>Netherlands</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-indigo-200 mb-1">
                            Entity Type
                          </label>
                          <select className="w-full bg-indigo-900/30 border border-indigo-500/30 rounded-lg px-4 py-2 text-white">
                            <option>B.V. (Private Limited)</option>
                          </select>
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-indigo-200 mb-1">
                          Business Activities
                        </label>
                        <textarea className="w-full bg-indigo-900/30 border border-indigo-500/30 rounded-lg px-4 py-2 text-white h-20" placeholder="Describe your company's main business activities...">
                          Software development and IT consulting services
                        </textarea>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-indigo-200 mb-1">
                          Share Capital
                        </label>
                        <div className="flex">
                          <div className="bg-indigo-900/50 flex items-center justify-center px-3 rounded-l-lg border border-indigo-500/30 border-r-0">
                            <span className="text-indigo-200">€</span>
                          </div>
                          <input type="text" className="w-full bg-indigo-900/30 border border-indigo-500/30 rounded-r-lg px-4 py-2 text-white" value="10,000.00" />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex justify-between">
                    <button className="bg-indigo-900/50 text-indigo-200 text-sm px-4 py-2 rounded-md border border-indigo-500/30">
                      Previous: Basic Info
                    </button>
                    <button className="bg-[#EA3A70] text-white text-sm px-4 py-2 rounded-md">
                      Next: Directors
                    </button>
                  </div>
                </div>
              </div>
            </div>}
          {/* Branch Registration Workflow */}
          {activeWorkflow === 'branch' && <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 animate-fadeIn">
              <div className="bg-[#1E1B3F]/70 backdrop-blur-sm rounded-xl p-6 border border-indigo-500/30">
                <div className="flex items-center mb-6">
                  <div className="p-3 bg-indigo-900/50 rounded-lg mr-4">
                    <GlobeIcon className="h-7 w-7 text-[#EA3A70]" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white">
                      Branch Registration Workflow
                    </h3>
                    <p className="text-indigo-200/70">
                      Streamlined process for establishing foreign branch
                      offices
                    </p>
                  </div>
                </div>
                <div className="space-y-4 mb-6">
                  <div className="flex items-start">
                    <CheckCircleIcon className="h-5 w-5 text-[#EA3A70] mr-3 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-white font-medium">
                        Legal Representation Setup
                      </p>
                      <p className="text-indigo-200/70 text-sm">
                        Appointment of local representatives and registered
                        agents
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <CheckCircleIcon className="h-5 w-5 text-[#EA3A70] mr-3 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-white font-medium">
                        Local Authority Registrations
                      </p>
                      <p className="text-indigo-200/70 text-sm">
                        Commercial register, chamber of commerce, and
                        industry-specific filings
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <CheckCircleIcon className="h-5 w-5 text-[#EA3A70] mr-3 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-white font-medium">
                        Tax ID Applications
                      </p>
                      <p className="text-indigo-200/70 text-sm">
                        VAT, CIT, and other tax registrations with local
                        authorities
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <CheckCircleIcon className="h-5 w-5 text-[#EA3A70] mr-3 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-white font-medium">
                        Compliance Framework
                      </p>
                      <p className="text-indigo-200/70 text-sm">
                        Setup of ongoing compliance requirements and reporting
                        schedules
                      </p>
                    </div>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <div className="text-sm text-indigo-200/70">
                    <span className="text-[#EA3A70] font-medium">40+</span>{' '}
                    countries supported
                  </div>
                  <button className="bg-indigo-900/50 hover:bg-indigo-900/70 text-white px-4 py-2 rounded-lg border border-indigo-500/30 text-sm flex items-center">
                    View Demo
                    <PlayIcon className="h-4 w-4 ml-2" />
                  </button>
                </div>
              </div>
              <div className="bg-[#1E1B3F] rounded-xl overflow-hidden border border-indigo-500/30">
                <div className="p-4 border-b border-indigo-500/30 flex justify-between items-center">
                  <div className="flex items-center">
                    <div className="bg-[#EA3A70] rounded-full p-1.5 mr-2">
                      <GlobeIcon className="h-4 w-4 text-white" />
                    </div>
                    <h3 className="text-lg font-medium text-white">
                      Branch Registration Portal
                    </h3>
                  </div>
                  <div className="flex space-x-2 text-xs text-indigo-300">
                    <span className="px-2 py-0.5 bg-indigo-900/50 rounded-full">
                      Step 3 of 6
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <div className="mb-6">
                    <div className="flex justify-between mb-4">
                      <h4 className="text-white font-medium">
                        Local Operations Details
                      </h4>
                      <div className="flex items-center text-xs text-indigo-300">
                        <CheckIcon className="h-3 w-3 mr-1" />
                        <span>Auto-saved</span>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-indigo-200 mb-1">
                          Branch Trading Name
                        </label>
                        <input type="text" className="w-full bg-indigo-900/30 border border-indigo-500/30 rounded-lg px-4 py-2 text-white" value="TechVision Solutions GmbH" />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-indigo-200 mb-1">
                            Host Country
                          </label>
                          <select className="w-full bg-indigo-900/30 border border-indigo-500/30 rounded-lg px-4 py-2 text-white">
                            <option>Germany</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-indigo-200 mb-1">
                            Parent Entity
                          </label>
                          <select className="w-full bg-indigo-900/30 border border-indigo-500/30 rounded-lg px-4 py-2 text-white">
                            <option>TechVision Solutions B.V.</option>
                          </select>
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-indigo-200 mb-1">
                          Local Activities
                        </label>
                        <textarea className="w-full bg-indigo-900/30 border border-indigo-500/30 rounded-lg px-4 py-2 text-white h-20">
                          Software sales, implementation services, and technical
                          support for the German market
                        </textarea>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-indigo-200 mb-1">
                          Local Representative
                        </label>
                        <input type="text" className="w-full bg-indigo-900/30 border border-indigo-500/30 rounded-lg px-4 py-2 text-white" value="Hans Schmidt" />
                      </div>
                    </div>
                  </div>
                  <div className="flex justify-between">
                    <button className="bg-indigo-900/50 text-indigo-200 text-sm px-4 py-2 rounded-md border border-indigo-500/30">
                      Previous: Parent Details
                    </button>
                    <button className="bg-[#EA3A70] text-white text-sm px-4 py-2 rounded-md">
                      Next: Tax Registration
                    </button>
                  </div>
                </div>
              </div>
            </div>}
          {/* Board Changes Workflow */}
          {activeWorkflow === 'board' && <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 animate-fadeIn">
              <div className="bg-[#1E1B3F]/70 backdrop-blur-sm rounded-xl p-6 border border-indigo-500/30">
                <div className="flex items-center mb-6">
                  <div className="p-3 bg-indigo-900/50 rounded-lg mr-4">
                    <UsersIcon className="h-7 w-7 text-[#EA3A70]" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white">
                      Board Changes Workflow
                    </h3>
                    <p className="text-indigo-200/70">
                      Streamlined process for managing corporate governance
                      changes
                    </p>
                  </div>
                </div>
                <div className="space-y-4 mb-6">
                  <div className="flex items-start">
                    <CheckCircleIcon className="h-5 w-5 text-[#EA3A70] mr-3 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-white font-medium">
                        Director Appointments & Removals
                      </p>
                      <p className="text-indigo-200/70 text-sm">
                        Automated preparation of board resolutions and
                        regulatory filings
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <CheckCircleIcon className="h-5 w-5 text-[#EA3A70] mr-3 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-white font-medium">
                        Shareholder Changes
                      </p>
                      <p className="text-indigo-200/70 text-sm">
                        Share transfer documentation and UBO register updates
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <CheckCircleIcon className="h-5 w-5 text-[#EA3A70] mr-3 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-white font-medium">
                        Regulatory Notifications
                      </p>
                      <p className="text-indigo-200/70 text-sm">
                        Automated filing with commercial registers and
                        regulatory bodies
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <CheckCircleIcon className="h-5 w-5 text-[#EA3A70] mr-3 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-white font-medium">KYC Verification</p>
                      <p className="text-indigo-200/70 text-sm">
                        Automated background checks and compliance verification
                      </p>
                    </div>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <div className="text-sm text-indigo-200/70">
                    <span className="text-[#EA3A70] font-medium">100%</span>{' '}
                    compliant with local regulations
                  </div>
                  <button className="bg-indigo-900/50 hover:bg-indigo-900/70 text-white px-4 py-2 rounded-lg border border-indigo-500/30 text-sm flex items-center">
                    View Demo
                    <PlayIcon className="h-4 w-4 ml-2" />
                  </button>
                </div>
              </div>
              <div className="bg-[#1E1B3F] rounded-xl overflow-hidden border border-indigo-500/30">
                <div className="p-4 border-b border-indigo-500/30 flex justify-between items-center">
                  <div className="flex items-center">
                    <div className="bg-[#EA3A70] rounded-full p-1.5 mr-2">
                      <UsersIcon className="h-4 w-4 text-white" />
                    </div>
                    <h3 className="text-lg font-medium text-white">
                      Director Change Request
                    </h3>
                  </div>
                  <div className="flex items-center">
                    <div className="h-2 w-2 rounded-full bg-[#EA3A70] mr-2"></div>
                    <span className="text-xs text-indigo-200">In Progress</span>
                  </div>
                </div>
                <div className="p-6">
                  <div className="mb-6">
                    <div className="flex justify-between mb-4">
                      <h4 className="text-white font-medium">
                        New Director Details
                      </h4>
                      <div className="flex items-center text-xs text-indigo-300">
                        <CheckIcon className="h-3 w-3 mr-1" />
                        <span>Auto-saved</span>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-indigo-200 mb-1">
                            First Name
                          </label>
                          <input type="text" className="w-full bg-indigo-900/30 border border-indigo-500/30 rounded-lg px-4 py-2 text-white" value="Sarah" />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-indigo-200 mb-1">
                            Last Name
                          </label>
                          <input type="text" className="w-full bg-indigo-900/30 border border-indigo-500/30 rounded-lg px-4 py-2 text-white" value="Johnson" />
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-indigo-200 mb-1">
                          Date of Birth
                        </label>
                        <input type="date" className="w-full bg-indigo-900/30 border border-indigo-500/30 rounded-lg px-4 py-2 text-white" value="1980-05-15" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-indigo-200 mb-1">
                          Nationality
                        </label>
                        <select className="w-full bg-indigo-900/30 border border-indigo-500/30 rounded-lg px-4 py-2 text-white">
                          <option>United Kingdom</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-indigo-200 mb-1">
                          Role
                        </label>
                        <select className="w-full bg-indigo-900/30 border border-indigo-500/30 rounded-lg px-4 py-2 text-white">
                          <option>Managing Director</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-indigo-200 mb-1">
                          Effective Date
                        </label>
                        <input type="date" className="w-full bg-indigo-900/30 border border-indigo-500/30 rounded-lg px-4 py-2 text-white" value="2023-06-01" />
                      </div>
                    </div>
                  </div>
                  <div className="bg-indigo-900/30 rounded-lg p-4 border border-indigo-500/20 mb-4">
                    <h5 className="font-medium text-white text-sm mb-2">
                      Required Documents
                    </h5>
                    <div className="space-y-2">
                      <div className="flex items-center">
                        <div className="h-4 w-4 rounded-full border-2 border-[#EA3A70] mr-2 flex items-center justify-center">
                          <div className="h-1.5 w-1.5 rounded-full bg-[#EA3A70]"></div>
                        </div>
                        <span className="text-sm text-indigo-200">
                          Passport Copy
                        </span>
                      </div>
                      <div className="flex items-center">
                        <div className="h-4 w-4 rounded-full border-2 border-indigo-500/50 mr-2"></div>
                        <span className="text-sm text-indigo-200">
                          Proof of Address
                        </span>
                      </div>
                      <div className="flex items-center">
                        <div className="h-4 w-4 rounded-full border-2 border-indigo-500/50 mr-2"></div>
                        <span className="text-sm text-indigo-200">
                          Signed Consent Form
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex justify-between">
                    <button className="bg-indigo-900/50 text-indigo-200 text-sm px-4 py-2 rounded-md border border-indigo-500/30">
                      Save as Draft
                    </button>
                    <button className="bg-[#EA3A70] text-white text-sm px-4 py-2 rounded-md">
                      Continue Process
                    </button>
                  </div>
                </div>
              </div>
            </div>}
          {/* Legal Contract Generation */}
          {activeWorkflow === 'legal' && <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 animate-fadeIn">
              <div className="bg-[#1E1B3F]/70 backdrop-blur-sm rounded-xl p-6 border border-indigo-500/30">
                <div className="flex items-center mb-6">
                  <div className="p-3 bg-indigo-900/50 rounded-lg mr-4">
                    <ScrollTextIcon className="h-7 w-7 text-[#EA3A70]" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white">
                      Legal Contract Generation
                    </h3>
                    <p className="text-indigo-200/70">
                      AI-powered creation of legally compliant contracts
                    </p>
                  </div>
                </div>
                <div className="space-y-4 mb-6">
                  <div className="flex items-start">
                    <CheckCircleIcon className="h-5 w-5 text-[#EA3A70] mr-3 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-white font-medium">
                        Service Agreements
                      </p>
                      <p className="text-indigo-200/70 text-sm">
                        Customized corporate service agreements with variable
                        fee structures
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <CheckCircleIcon className="h-5 w-5 text-[#EA3A70] mr-3 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-white font-medium">
                        Employment Contracts
                      </p>
                      <p className="text-indigo-200/70 text-sm">
                        Jurisdiction-specific employment agreements with legal
                        compliance
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <CheckCircleIcon className="h-5 w-5 text-[#EA3A70] mr-3 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-white font-medium">
                        Commercial Agreements
                      </p>
                      <p className="text-indigo-200/70 text-sm">
                        NDAs, supplier contracts, and other business agreements
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <CheckCircleIcon className="h-5 w-5 text-[#EA3A70] mr-3 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-white font-medium">
                        Digital Signature Collection
                      </p>
                      <p className="text-indigo-200/70 text-sm">
                        Secure, legally binding electronic signature process
                      </p>
                    </div>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <div className="text-sm text-indigo-200/70">
                    <span className="text-[#EA3A70] font-medium">200+</span>{' '}
                    contract templates available
                  </div>
                  <button className="bg-indigo-900/50 hover:bg-indigo-900/70 text-white px-4 py-2 rounded-lg border border-indigo-500/30 text-sm flex items-center">
                    View Demo
                    <PlayIcon className="h-4 w-4 ml-2" />
                  </button>
                </div>
              </div>
              <div className="bg-[#1E1B3F] rounded-xl overflow-hidden border border-indigo-500/30">
                <div className="p-4 border-b border-indigo-500/30 flex justify-between items-center">
                  <div className="flex items-center">
                    <div className="bg-[#EA3A70] rounded-full p-1.5 mr-2">
                      <ScrollTextIcon className="h-4 w-4 text-white" />
                    </div>
                    <h3 className="text-lg font-medium text-white">
                      Contract Generator
                    </h3>
                  </div>
                  <div className="flex items-center">
                    <div className="h-2 w-2 rounded-full bg-green-400 mr-2"></div>
                    <span className="text-xs text-indigo-200">AI Powered</span>
                  </div>
                </div>
                <div className="p-6">
                  <div className="mb-6">
                    <div className="flex justify-between mb-4">
                      <h4 className="text-white font-medium">
                        Service Agreement Generator
                      </h4>
                      <div className="flex items-center text-xs text-indigo-300">
                        <CheckIcon className="h-3 w-3 mr-1" />
                        <span>Auto-saved</span>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-indigo-200 mb-1">
                          Client Name
                        </label>
                        <input type="text" className="w-full bg-indigo-900/30 border border-indigo-500/30 rounded-lg px-4 py-2 text-white" value="Nordic Tech Solutions AB" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-indigo-200 mb-1">
                          Agreement Type
                        </label>
                        <select className="w-full bg-indigo-900/30 border border-indigo-500/30 rounded-lg px-4 py-2 text-white">
                          <option>Corporate Secretarial Services</option>
                        </select>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-indigo-200 mb-1">
                            Governing Law
                          </label>
                          <select className="w-full bg-indigo-900/30 border border-indigo-500/30 rounded-lg px-4 py-2 text-white">
                            <option>Netherlands</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-indigo-200 mb-1">
                            Contract Duration
                          </label>
                          <select className="w-full bg-indigo-900/30 border border-indigo-500/30 rounded-lg px-4 py-2 text-white">
                            <option>12 Months</option>
                          </select>
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-indigo-200 mb-1">
                          Optional Services
                        </label>
                        <div className="space-y-2">
                          <div className="flex items-center">
                            <input type="checkbox" className="h-4 w-4 bg-indigo-900/30 border border-indigo-500/30 rounded mr-2 checked:bg-[#EA3A70]" checked />
                            <span className="text-sm text-indigo-200">
                              Compliance Monitoring
                            </span>
                          </div>
                          <div className="flex items-center">
                            <input type="checkbox" className="h-4 w-4 bg-indigo-900/30 border border-indigo-500/30 rounded mr-2 checked:bg-[#EA3A70]" checked />
                            <span className="text-sm text-indigo-200">
                              Annual Filings
                            </span>
                          </div>
                          <div className="flex items-center">
                            <input type="checkbox" className="h-4 w-4 bg-indigo-900/30 border border-indigo-500/30 rounded mr-2" />
                            <span className="text-sm text-indigo-200">
                              Tax Registration
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex justify-between">
                    <button className="bg-indigo-900/50 text-indigo-200 text-sm px-4 py-2 rounded-md border border-indigo-500/30">
                      Preview Document
                    </button>
                    <button className="bg-[#EA3A70] text-white text-sm px-4 py-2 rounded-md">
                      Generate & Send
                    </button>
                  </div>
                </div>
              </div>
            </div>}
          {/* VAT Analysis Workflow */}
          {activeWorkflow === 'vat' && <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 animate-fadeIn">
              <div className="bg-[#1E1B3F]/70 backdrop-blur-sm rounded-xl p-6 border border-indigo-500/30">
                <div className="flex items-center mb-6">
                  <div className="p-3 bg-indigo-900/50 rounded-lg mr-4">
                    <PercentIcon className="h-7 w-7 text-[#EA3A70]" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white">
                      VAT Analysis Workflow
                    </h3>
                    <p className="text-indigo-200/70">
                      Comprehensive VAT compliance and optimization
                    </p>
                  </div>
                </div>
                <div className="space-y-4 mb-6">
                  <div className="flex items-start">
                    <CheckCircleIcon className="h-5 w-5 text-[#EA3A70] mr-3 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-white font-medium">
                        Quarterly VAT Analysis
                      </p>
                      <p className="text-indigo-200/70 text-sm">
                        Automated calculation and verification of VAT positions
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <CheckCircleIcon className="h-5 w-5 text-[#EA3A70] mr-3 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-white font-medium">
                        Cross-Border VAT Compliance
                      </p>
                      <p className="text-indigo-200/70 text-sm">
                        Management of EU and international VAT requirements
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <CheckCircleIcon className="h-5 w-5 text-[#EA3A70] mr-3 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-white font-medium">
                        VAT Optimization Recommendations
                      </p>
                      <p className="text-indigo-200/70 text-sm">
                        AI-powered analysis for tax efficiency opportunities
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <CheckCircleIcon className="h-5 w-5 text-[#EA3A70] mr-3 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-white font-medium">
                        Automated Filing Reminders
                      </p>
                      <p className="text-indigo-200/70 text-sm">
                        Proactive notifications for upcoming deadlines
                      </p>
                    </div>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <div className="text-sm text-indigo-200/70">
                    <span className="text-[#EA3A70] font-medium">100%</span>{' '}
                    compliant with EU VAT directives
                  </div>
                  <button className="bg-indigo-900/50 hover:bg-indigo-900/70 text-white px-4 py-2 rounded-lg border border-indigo-500/30 text-sm flex items-center">
                    View Demo
                    <PlayIcon className="h-4 w-4 ml-2" />
                  </button>
                </div>
              </div>
              <div className="bg-[#1E1B3F] rounded-xl overflow-hidden border border-indigo-500/30">
                <div className="p-4 border-b border-indigo-500/30 flex justify-between items-center">
                  <div className="flex items-center">
                    <div className="bg-[#EA3A70] rounded-full p-1.5 mr-2">
                      <PercentIcon className="h-4 w-4 text-white" />
                    </div>
                    <h3 className="text-lg font-medium text-white">
                      VAT Filing Assistant
                    </h3>
                  </div>
                  <div className="flex items-center">
                    <span className="text-xs bg-indigo-900/50 text-indigo-300 px-2 py-1 rounded-full">
                      Q2 2023 Filing
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <div className="mb-6">
                    <div className="bg-indigo-900/50 rounded-lg p-4 border border-indigo-500/30 mb-4">
                      <div className="flex justify-between items-center mb-3">
                        <h4 className="text-white font-medium">
                          TechVision GmbH - VAT Return
                        </h4>
                        <span className="bg-green-500/20 text-green-400 text-xs px-2 py-0.5 rounded-full">
                          Data Verified
                        </span>
                      </div>
                      <div className="grid grid-cols-2 gap-2 text-sm mb-4">
                        <p className="text-indigo-300">
                          Total Sales (excl. VAT):
                        </p>
                        <p className="text-white text-right">€162,330.00</p>
                        <p className="text-indigo-300">
                          Total Purchases (excl. VAT):
                        </p>
                        <p className="text-white text-right">€84,550.00</p>
                        <p className="text-indigo-300">VAT on Sales (21%):</p>
                        <p className="text-white text-right">€34,089.30</p>
                        <p className="text-indigo-300">
                          VAT on Purchases (21%):
                        </p>
                        <p className="text-white text-right">€17,755.50</p>
                        <p className="text-indigo-300 font-medium">
                          VAT Payable:
                        </p>
                        <p className="text-white text-right font-medium">
                          €16,333.80
                        </p>
                      </div>
                      <div className="grid grid-cols-2 gap-3 mb-3">
                        <button className="bg-indigo-900/70 text-indigo-200 text-sm px-3 py-2 rounded-md border border-indigo-500/30 flex items-center justify-center">
                          <FileTextIcon className="h-4 w-4 mr-2" />
                          View Full Report
                        </button>
                        <button className="bg-indigo-900/70 text-indigo-200 text-sm px-3 py-2 rounded-md border border-indigo-500/30 flex items-center justify-center">
                          <CalendarIcon className="h-4 w-4 mr-2" />
                          Schedule Payment
                        </button>
                      </div>
                      <div className="flex justify-end">
                        <button className="bg-[#EA3A70] text-white text-sm px-4 py-2 rounded-md">
                          Approve & Submit
                        </button>
                      </div>
                    </div>
                    <div className="bg-indigo-900/30 rounded-lg p-4 border border-indigo-500/20">
                      <div className="flex items-center mb-3">
                        <div className="h-2 w-2 rounded-full bg-green-400 mr-2"></div>
                        <h4 className="text-white font-medium">
                          Workflow Status
                        </h4>
                      </div>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center">
                            <CheckIcon className="h-4 w-4 text-green-400 mr-2" />
                            <span className="text-sm text-indigo-200">
                              Financial data collection
                            </span>
                          </div>
                          <span className="text-xs text-indigo-400">
                            Completed
                          </span>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center">
                            <CheckIcon className="h-4 w-4 text-green-400 mr-2" />
                            <span className="text-sm text-indigo-200">
                              VAT calculation
                            </span>
                          </div>
                          <span className="text-xs text-indigo-400">
                            Completed
                          </span>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center">
                            <div className="h-4 w-4 rounded-full border-2 border-[#EA3A70] mr-2 flex items-center justify-center">
                              <div className="h-1.5 w-1.5 rounded-full bg-[#EA3A70]"></div>
                            </div>
                            <span className="text-sm text-white">
                              Client approval
                            </span>
                          </div>
                          <span className="text-xs text-[#EA3A70]">
                            Awaiting
                          </span>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center">
                            <div className="h-4 w-4 rounded-full border-2 border-indigo-500/50 mr-2"></div>
                            <span className="text-sm text-indigo-300">
                              Submit to tax authority
                            </span>
                          </div>
                          <span className="text-xs text-indigo-400">
                            Pending
                          </span>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center">
                            <div className="h-4 w-4 rounded-full border-2 border-indigo-500/50 mr-2"></div>
                            <span className="text-sm text-indigo-300">
                              Payment processing
                            </span>
                          </div>
                          <span className="text-xs text-indigo-400">
                            Pending
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>}
          {/* Annual Reporting Workflow */}
          {activeWorkflow === 'annual' && <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 animate-fadeIn">
              <div className="bg-[#1E1B3F]/70 backdrop-blur-sm rounded-xl p-6 border border-indigo-500/30">
                <div className="flex items-center mb-6">
                  <div className="p-3 bg-indigo-900/50 rounded-lg mr-4">
                    <FileSpreadsheetIcon className="h-7 w-7 text-[#EA3A70]" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white">
                      Annual Reporting Workflow
                    </h3>
                    <p className="text-indigo-200/70">
                      End-to-end management of annual reporting requirements
                    </p>
                  </div>
                </div>
                <div className="space-y-4 mb-6">
                  <div className="flex items-start">
                    <CheckCircleIcon className="h-5 w-5 text-[#EA3A70] mr-3 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-white font-medium">
                        Pro Forma Financial Statements
                      </p>
                      <p className="text-indigo-200/70 text-sm">
                        Automated preparation of compliant financial reports
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <CheckCircleIcon className="h-5 w-5 text-[#EA3A70] mr-3 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-white font-medium">
                        Annual Return Preparation
                      </p>
                      <p className="text-indigo-200/70 text-sm">
                        Comprehensive filing package for regulatory compliance
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <CheckCircleIcon className="h-5 w-5 text-[#EA3A70] mr-3 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-white font-medium">
                        Director's Report Generation
                      </p>
                      <p className="text-indigo-200/70 text-sm">
                        AI-assisted creation of management commentary
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <CheckCircleIcon className="h-5 w-5 text-[#EA3A70] mr-3 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-white font-medium">
                        Regulatory Filing Automation
                      </p>
                      <p className="text-indigo-200/70 text-sm">
                        Direct submission to commercial registers and tax
                        authorities
                      </p>
                    </div>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <div className="text-sm text-indigo-200/70">
                    <span className="text-[#EA3A70] font-medium">30+</span>{' '}
                    jurisdictions supported
                  </div>
                  <button className="bg-indigo-900/50 hover:bg-indigo-900/70 text-white px-4 py-2 rounded-lg border border-indigo-500/30 text-sm flex items-center">
                    View Demo
                    <PlayIcon className="h-4 w-4 ml-2" />
                  </button>
                </div>
              </div>
              <div className="bg-[#1E1B3F] rounded-xl overflow-hidden border border-indigo-500/30">
                <div className="p-4 border-b border-indigo-500/30 flex justify-between items-center">
                  <div className="flex items-center">
                    <div className="bg-[#EA3A70] rounded-full p-1.5 mr-2">
                      <FileSpreadsheetIcon className="h-4 w-4 text-white" />
                    </div>
                    <h3 className="text-lg font-medium text-white">
                      Annual Reporting Dashboard
                    </h3>
                  </div>
                  <div className="flex items-center">
                    <CalendarIcon className="h-4 w-4 text-indigo-300 mr-1" />
                    <span className="text-xs text-indigo-300">FY 2022</span>
                  </div>
                </div>
                <div className="p-6">
                  <div className="mb-6">
                    <div className="grid grid-cols-2 gap-4 mb-4">
                      <div className="bg-indigo-900/30 rounded-lg p-4 border border-indigo-500/20">
                        <div className="flex items-center mb-2">
                          <CalendarIcon className="h-5 w-5 text-[#EA3A70] mr-2" />
                          <h5 className="font-medium text-white">
                            Filing Deadline
                          </h5>
                        </div>
                        <div className="text-xl font-bold text-white mb-1">
                          30 June 2023
                        </div>
                        <div className="text-xs text-[#EA3A70]">
                          45 days remaining
                        </div>
                      </div>
                      <div className="bg-indigo-900/30 rounded-lg p-4 border border-indigo-500/20">
                        <div className="flex items-center mb-2">
                          <BarChart3Icon className="h-5 w-5 text-[#EA3A70] mr-2" />
                          <h5 className="font-medium text-white">
                            Completion Status
                          </h5>
                        </div>
                        <div className="text-xl font-bold text-white mb-1">
                          65%
                        </div>
                        <div className="w-full bg-indigo-900/50 rounded-full h-2">
                          <div className="bg-[#EA3A70] h-2 rounded-full" style={{
                        width: '65%'
                      }}></div>
                        </div>
                      </div>
                    </div>
                    <div className="bg-indigo-900/30 rounded-lg p-4 border border-indigo-500/20 mb-4">
                      <h5 className="font-medium text-white mb-3">
                        Document Status
                      </h5>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center">
                            <CheckIcon className="h-4 w-4 text-green-400 mr-2" />
                            <span className="text-sm text-indigo-200">
                              Financial Data Collection
                            </span>
                          </div>
                          <span className="text-xs bg-green-500/20 text-green-400 px-2 py-0.5 rounded-full">
                            Complete
                          </span>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center">
                            <CheckIcon className="h-4 w-4 text-green-400 mr-2" />
                            <span className="text-sm text-indigo-200">
                              Balance Sheet
                            </span>
                          </div>
                          <span className="text-xs bg-green-500/20 text-green-400 px-2 py-0.5 rounded-full">
                            Complete
                          </span>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center">
                            <div className="h-4 w-4 rounded-full border-2 border-[#EA3A70] mr-2 flex items-center justify-center">
                              <div className="h-1.5 w-1.5 rounded-full bg-[#EA3A70]"></div>
                            </div>
                            <span className="text-sm text-white">
                              Income Statement
                            </span>
                          </div>
                          <span className="text-xs bg-[#EA3A70]/20 text-[#EA3A70] px-2 py-0.5 rounded-full">
                            In Progress
                          </span>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center">
                            <div className="h-4 w-4 rounded-full border-2 border-indigo-500/50 mr-2"></div>
                            <span className="text-sm text-indigo-300">
                              Director's Report
                            </span>
                          </div>
                          <span className="text-xs bg-indigo-900/50 text-indigo-300 px-2 py-0.5 rounded-full">
                            Pending
                          </span>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center">
                            <div className="h-4 w-4 rounded-full border-2 border-indigo-500/50 mr-2"></div>
                            <span className="text-sm text-indigo-300">
                              Notes to Financial Statements
                            </span>
                          </div>
                          <span className="text-xs bg-indigo-900/50 text-indigo-300 px-2 py-0.5 rounded-full">
                            Pending
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="flex justify-between">
                      <button className="bg-indigo-900/50 text-indigo-200 text-sm px-4 py-2 rounded-md border border-indigo-500/30 flex items-center">
                        <FileTextIcon className="h-4 w-4 mr-2" />
                        Preview Reports
                      </button>
                      <button className="bg-[#EA3A70] text-white text-sm px-4 py-2 rounded-md flex items-center">
                        Continue Process
                        <ChevronRightIcon className="h-4 w-4 ml-2" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>}
        </div>
        <div className="bg-[#1E1B3F] rounded-xl p-8 border border-indigo-500/30 shadow-lg">
          <div className="flex items-center mb-6">
            <div className="p-3 bg-[#EA3A70]/20 rounded-full mr-4">
              <BrainCircuitIcon className="h-8 w-8 text-[#EA3A70]" />
            </div>
            <h3 className="text-2xl font-bold text-white">
              Custom Workflow Development
            </h3>
          </div>
          <p className="text-indigo-200/90 mb-6">
            Beyond our extensive library of pre-configured workflows, eBranch
            offers unlimited possibilities for custom workflow development
            tailored to your specific business requirements.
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
                Intuitive drag-and-drop interface for creating custom workflows
                without coding
              </p>
            </div>
            <div className="bg-indigo-900/30 rounded-lg p-4 border border-indigo-500/30">
              <div className="flex items-center mb-3">
                <ListChecksIcon className="h-5 w-5 text-[#EA3A70] mr-2" />
                <h4 className="font-medium text-white">Conditional Logic</h4>
              </div>
              <p className="text-indigo-200/80 text-sm">
                Sophisticated branching logic to handle complex business rules
                and exceptions
              </p>
            </div>
            <div className="bg-indigo-900/30 rounded-lg p-4 border border-indigo-500/30">
              <div className="flex items-center mb-3">
                <BellIcon className="h-5 w-5 text-[#EA3A70] mr-2" />
                <h4 className="font-medium text-white">Smart Notifications</h4>
              </div>
              <p className="text-indigo-200/80 text-sm">
                Automated alerts and reminders for deadlines, approvals, and key
                milestones
              </p>
            </div>
          </div>
          <div className="flex justify-center">
            <a href="https://calendly.com/ebranch/demo" target="_blank" rel="noopener noreferrer" className="inline-flex items-center bg-[#EA3A70] text-white px-5 py-2 rounded-lg font-medium">
              Explore Custom Workflow Development
              <ArrowRightIcon className="h-4 w-4 ml-2" />
            </a>
          </div>
        </div>
      </div>
      {/* Value Proposition Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-white mb-4">
            Why Corporate Service Providers Choose eBranch
          </h2>
          <p className="text-xl text-indigo-200/80 max-w-3xl mx-auto">
            In the complex world of corporate services, efficiency isn't just an
            advantage—it's a necessity.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="bg-[#1E1B3F]/70 backdrop-blur-sm rounded-xl p-6 border border-indigo-500/30 hover:border-[#EA3A70]/50 transition-all">
            <div className="p-3 bg-indigo-900/50 rounded-lg w-fit mb-4">
              <BuildingIcon className="h-8 w-8 text-[#EA3A70]" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">
              CRM Integration Without Disruption
            </h3>
            <p className="text-indigo-200/70">
              Seamlessly connect with your existing CRM systems without changing
              your workflow or requiring a new platform.
            </p>
          </div>
          <div className="bg-[#1E1B3F]/70 backdrop-blur-sm rounded-xl p-6 border border-indigo-500/30 hover:border-[#EA3A70]/50 transition-all">
            <div className="p-3 bg-indigo-900/50 rounded-lg w-fit mb-4">
              <BrainCircuitIcon className="h-8 w-8 text-[#EA3A70]" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">
              AI Agent-Driven Workflows
            </h3>
            <p className="text-indigo-200/70">
              Intelligent agents that handle routine tasks, approvals, and
              client communication through natural conversations.
            </p>
          </div>
          <div className="bg-[#1E1B3F]/70 backdrop-blur-sm rounded-xl p-6 border border-indigo-500/30 hover:border-[#EA3A70]/50 transition-all">
            <div className="p-3 bg-indigo-900/50 rounded-lg w-fit mb-4">
              <ShieldIcon className="h-8 w-8 text-[#EA3A70]" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">
              Automated Compliance Management
            </h3>
            <p className="text-indigo-200/70">
              From KYC processing to ongoing monitoring, our AI agents ensure
              regulatory compliance with minimal human intervention.
            </p>
          </div>
          <div className="bg-[#1E1B3F]/70 backdrop-blur-sm rounded-xl p-6 border border-indigo-500/30 hover:border-[#EA3A70]/50 transition-all">
            <div className="p-3 bg-indigo-900/50 rounded-lg w-fit mb-4">
              <DatabaseIcon className="h-8 w-8 text-[#EA3A70]" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">
              Cost-Efficiency
            </h3>
            <p className="text-indigo-200/70">
              Save up to €13,750 per month by replacing traditional manual
              processes with our AI-powered solution.
            </p>
          </div>
        </div>
      </div>
      {/* Client Experience Showcase */}
      <div className="bg-[#1E1B3F]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">
              Seamless Client Experience
            </h2>
            <p className="text-xl text-indigo-200/80 max-w-3xl mx-auto">
              Provide your clients with intuitive, branded interfaces for
              document submission, entity formation, and ongoing management
            </p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
            <div className="bg-[#1E1B3F] rounded-xl overflow-hidden border border-indigo-500/30">
              <div className="p-4 border-b border-indigo-500/30 flex justify-between items-center">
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
                <div className="bg-indigo-900/30 rounded-lg p-4 mb-6">
                  <div className="flex items-center mb-4">
                    <CheckCircleIcon className="h-5 w-5 text-green-400 mr-2" />
                    <h4 className="text-white font-medium">Document Request</h4>
                  </div>
                  <p className="text-indigo-200/80 text-sm mb-4">
                    Your corporate service provider has requested the following
                    documents for KYC verification:
                  </p>
                  <div className="space-y-3 mb-4">
                    <div className="flex items-center justify-between bg-indigo-900/50 rounded-lg p-3">
                      <div className="flex items-center">
                        <FileTextIcon className="h-5 w-5 text-[#EA3A70] mr-2" />
                        <span className="text-sm text-white">
                          Passport Copy (Primary Director)
                        </span>
                      </div>
                      <div className="flex space-x-2">
                        <span className="bg-[#EA3A70]/20 text-[#EA3A70] text-xs px-2 py-0.5 rounded-full">
                          Required
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between bg-indigo-900/50 rounded-lg p-3">
                      <div className="flex items-center">
                        <FileTextIcon className="h-5 w-5 text-[#EA3A70] mr-2" />
                        <span className="text-sm text-white">
                          Proof of Address ( 3 months old)
                        </span>
                      </div>
                      <div className="flex space-x-2">
                        <span className="bg-[#EA3A70]/20 text-[#EA3A70] text-xs px-2 py-0.5 rounded-full">
                          Required
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between bg-indigo-900/50 rounded-lg p-3">
                      <div className="flex items-center">
                        <FileTextIcon className="h-5 w-5 text-[#EA3A70] mr-2" />
                        <span className="text-sm text-white">
                          Bank Reference Letter
                        </span>
                      </div>
                      <div className="flex space-x-2">
                        <span className="bg-indigo-900/50 text-indigo-300 text-xs px-2 py-0.5 rounded-full">
                          Optional
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="border border-dashed border-indigo-500/50 rounded-lg p-4 text-center mb-4">
                    <div className="text-indigo-300 mb-2">
                      <FileTextIcon className="h-10 w-10 mx-auto mb-2" />
                      <p className="text-sm">
                        Drag and drop files here or click to browse
                      </p>
                    </div>
                    <button className="mt-2 bg-indigo-900/50 text-indigo-200 text-sm px-4 py-1.5 rounded-md border border-indigo-500/30">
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
            <div className="bg-[#1E1B3F] rounded-xl overflow-hidden border border-indigo-500/30">
              <div className="p-4 border-b border-indigo-500/30 flex justify-between items-center">
                <div className="flex items-center">
                  <div className="bg-[#EA3A70] rounded-full p-1.5 mr-2">
                    <BuildingIcon className="h-4 w-4 text-white" />
                  </div>
                  <h3 className="text-lg font-medium text-white">
                    Company Formation Wizard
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
                    <h4 className="text-white font-medium">Company Details</h4>
                    <div className="flex items-center text-xs text-indigo-300">
                      <CheckIcon className="h-3 w-3 mr-1" />
                      <span>Auto-saved</span>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-indigo-200 mb-1">
                        Proposed Company Name
                      </label>
                      <div className="relative">
                        <input type="text" className="w-full bg-indigo-900/30 border border-indigo-500/30 rounded-lg px-4 py-2 text-white" value="TechVision Solutions B.V." />
                        <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                          <div className="flex items-center text-xs text-green-400">
                            <CheckIcon className="h-3 w-3 mr-1" />
                            <span>Available</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-indigo-200 mb-1">
                          Jurisdiction
                        </label>
                        <select className="w-full bg-indigo-900/30 border border-indigo-500/30 rounded-lg px-4 py-2 text-white">
                          <option>Netherlands</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-indigo-200 mb-1">
                          Entity Type
                        </label>
                        <select className="w-full bg-indigo-900/30 border border-indigo-500/30 rounded-lg px-4 py-2 text-white">
                          <option>B.V. (Private Limited)</option>
                        </select>
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-indigo-200 mb-1">
                        Business Activities
                      </label>
                      <textarea className="w-full bg-indigo-900/30 border border-indigo-500/30 rounded-lg px-4 py-2 text-white h-20" placeholder="Describe your company's main business activities...">
                        Software development and IT consulting services
                      </textarea>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-indigo-200 mb-1">
                        Share Capital
                      </label>
                      <div className="flex">
                        <div className="bg-indigo-900/50 flex items-center justify-center px-3 rounded-l-lg border border-indigo-500/30 border-r-0">
                          <span className="text-indigo-200">€</span>
                        </div>
                        <input type="text" className="w-full bg-indigo-900/30 border border-indigo-500/30 rounded-r-lg px-4 py-2 text-white" value="10,000.00" />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex justify-between">
                  <button className="bg-indigo-900/50 text-indigo-200 text-sm px-4 py-2 rounded-md border border-indigo-500/30">
                    Previous: Basic Info
                  </button>
                  <button className="bg-[#EA3A70] text-white text-sm px-4 py-2 rounded-md">
                    Next: Directors
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="bg-[#1E1B3F]/70 backdrop-blur-sm rounded-xl p-6 border border-indigo-500/30">
              <div className="flex items-center mb-4">
                <MailIcon className="h-6 w-6 text-[#EA3A70] mr-2" />
                <h3 className="text-lg font-bold text-white">
                  Smart Notifications
                </h3>
              </div>
              <p className="text-indigo-200/70 mb-4">
                Clients receive timely, context-aware notifications for document
                requests, approvals, and important deadlines.
              </p>
              <div className="bg-indigo-900/30 rounded-lg p-3 border border-indigo-500/20">
                <div className="flex items-center text-xs text-indigo-300 mb-1">
                  <CalendarIcon className="h-3 w-3 mr-1" />
                  <span>Automated reminder</span>
                </div>
                <div className="text-sm text-white">
                  "Your annual compliance review is due in 14 days. Click here
                  to begin the process."
                </div>
              </div>
            </div>
            <div className="bg-[#1E1B3F]/70 backdrop-blur-sm rounded-xl p-6 border border-indigo-500/30">
              <div className="flex items-center mb-4">
                <ClipboardCheckIcon className="h-6 w-6 text-[#EA3A70] mr-2" />
                <h3 className="text-lg font-bold text-white">
                  Digital Signatures
                </h3>
              </div>
              <p className="text-indigo-200/70 mb-4">
                Secure, legally binding electronic signature capabilities for
                all agreements and official documents.
              </p>
              <div className="bg-indigo-900/30 rounded-lg p-3 border border-indigo-500/20">
                <div className="flex items-center text-xs text-green-400 mb-1">
                  <CheckIcon className="h-3 w-3 mr-1" />
                  <span>Compliant with eIDAS regulations</span>
                </div>
                <div className="text-sm text-white">
                  "Sign your service agreement securely with our qualified
                  electronic signature system."
                </div>
              </div>
            </div>
            <div className="bg-[#1E1B3F]/70 backdrop-blur-sm rounded-xl p-6 border border-indigo-500/30">
              <div className="flex items-center mb-4">
                <AlertCircleIcon className="h-6 w-6 text-[#EA3A70] mr-2" />
                <h3 className="text-lg font-bold text-white">
                  Status Tracking
                </h3>
              </div>
              <p className="text-indigo-200/70 mb-4">
                Real-time visibility into process status, from company formation
                to compliance filings and document approvals.
              </p>
              <div className="bg-indigo-900/30 rounded-lg p-3 border border-indigo-500/20">
                <div className="flex items-center text-xs text-[#EA3A70] mb-1">
                  <div className="h-2 w-2 rounded-full bg-[#EA3A70] mr-1"></div>
                  <span>In progress</span>
                </div>
                <div className="text-sm text-white">
                  "Your company registration is being processed. Estimated
                  completion: 3-5 business days."
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* CTA Section */}
      <div className="relative overflow-hidden bg-gradient-to-b from-[#1E1B3F] to-[#0A0826]">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1557804506-669a67965ba0?ixlib=rb-1.2.1&auto=format&fit=crop&w=1600&q=80')] opacity-10 bg-cover bg-center mix-blend-overlay"></div>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
          <h2 className="text-3xl font-bold text-white mb-6">
            Ready to transform your corporate service operations?
          </h2>
          <p className="text-xl text-indigo-200/80 mb-8 max-w-3xl mx-auto">
            Join forward-thinking Corporate Service Providers that are saving
            time and money with our innovative AI agent platform.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <a href="https://calendly.com/ebranch/demo" target="_blank" rel="noopener noreferrer" className="px-8 py-4 bg-[#EA3A70] text-white rounded-lg hover:bg-[#EA3A70]/90 transition-colors text-lg font-medium flex items-center">
              Schedule a Demo
              <ArrowRightIcon className="h-5 w-5 ml-2" />
            </a>
            <a href="https://ebranch.ai/pricing" target="_blank" rel="noopener noreferrer" className="px-8 py-4 bg-indigo-900/50 text-white rounded-lg border border-indigo-500/30 hover:bg-indigo-800/50 transition-colors text-lg font-medium">
              View Pricing
            </a>
          </div>
        </div>
      </div>
    </EBranchLayout>;
}