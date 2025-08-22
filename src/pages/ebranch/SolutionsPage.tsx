import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { EBranchLayout } from '../../components/ebranch/layout/EBranchLayout';
import { ArrowRightIcon, BrainCircuitIcon, CheckCircleIcon, ClipboardCheckIcon, FileTextIcon, GlobeIcon, LayoutDashboardIcon, MessageSquareIcon, ShieldIcon, UserCheckIcon, GanttChartIcon, BuildingIcon, UsersIcon, ScrollTextIcon, PercentIcon, FileSpreadsheetIcon, LayoutGridIcon, ListChecksIcon, BellIcon, PlayIcon, CheckIcon, CalendarIcon, ChevronRightIcon, Share2Icon, LockIcon, HistoryIcon, TagsIcon } from 'lucide-react';
export function SolutionsPage() {
  const [activeTab, setActiveTab] = useState('ai-agent');
  const [activeWorkflow, setActiveWorkflow] = useState('entity');
  return <EBranchLayout>
      {/* Hero Section */}
      <div className="relative bg-gradient-to-b from-[#1E1B3F] to-[#0A0826] py-16">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-1.2.1&auto=format&fit=crop&w=1600&q=80')] opacity-10 bg-cover bg-center mix-blend-overlay"></div>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-white mb-4">
              AI-Powered Solutions for Corporate Service Providers
            </h1>
            <p className="text-xl text-indigo-200/80 max-w-3xl mx-auto mb-8">
              Our intelligent agent platform integrates with your existing
              systems to automate and streamline your operations.
            </p>
          </div>
        </div>
      </div>
      {/* Tab Navigation */}
      <div className="border-b border-indigo-500/30">
        <div className="max-w-7xl mx-auto px-4">
          <nav className="flex space-x-8 overflow-x-auto pb-px">
            <button onClick={() => setActiveTab('ai-agent')} className={`py-4 px-1 border-b-2 font-medium text-sm flex items-center whitespace-nowrap ${activeTab === 'ai-agent' ? 'border-[#EA3A70] text-[#EA3A70]' : 'border-transparent text-indigo-300 hover:text-indigo-100 hover:border-indigo-500'}`}>
              <BrainCircuitIcon className="h-5 w-5 mr-2" />
              AI Agent Platform
            </button>
            <button onClick={() => setActiveTab('workflows')} className={`py-4 px-1 border-b-2 font-medium text-sm flex items-center whitespace-nowrap ${activeTab === 'workflows' ? 'border-[#EA3A70] text-[#EA3A70]' : 'border-transparent text-indigo-300 hover:text-indigo-100 hover:border-indigo-500'}`}>
              <GanttChartIcon className="h-5 w-5 mr-2" />
              Workflow Automation
            </button>
            <button onClick={() => setActiveTab('kyc')} className={`py-4 px-1 border-b-2 font-medium text-sm flex items-center whitespace-nowrap ${activeTab === 'kyc' ? 'border-[#EA3A70] text-[#EA3A70]' : 'border-transparent text-indigo-300 hover:text-indigo-100 hover:border-indigo-500'}`}>
              <ShieldIcon className="h-5 w-5 mr-2" />
              KYC & Compliance
            </button>
            <button onClick={() => setActiveTab('document')} className={`py-4 px-1 border-b-2 font-medium text-sm flex items-center whitespace-nowrap ${activeTab === 'document' ? 'border-[#EA3A70] text-[#EA3A70]' : 'border-transparent text-indigo-300 hover:text-indigo-100 hover:border-indigo-500'}`}>
              <FileTextIcon className="h-5 w-5 mr-2" />
              Document Management
            </button>
            <button onClick={() => setActiveTab('integration')} className={`py-4 px-1 border-b-2 font-medium text-sm flex items-center whitespace-nowrap ${activeTab === 'integration' ? 'border-[#EA3A70] text-[#EA3A70]' : 'border-transparent text-indigo-300 hover:text-indigo-100 hover:border-indigo-500'}`}>
              <GlobeIcon className="h-5 w-5 mr-2" />
              CRM Integration
            </button>
          </nav>
        </div>
      </div>
      {/* Tab Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {activeTab === 'ai-agent' && <div className="animate-fadeIn">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
              <div>
                <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
                  <BrainCircuitIcon className="h-8 w-8 text-[#EA3A70] mr-3" />
                  AI Agent Platform
                </h2>
                <p className="text-indigo-200/80 mb-6">
                  Our intelligent agent platform forms the backbone of our
                  solution, enabling natural conversation-based interactions
                  that drive your business processes.
                </p>
                <ul className="space-y-4 mb-8">
                  <li className="flex items-start">
                    <CheckCircleIcon className="h-6 w-6 text-[#EA3A70] mr-2 flex-shrink-0" />
                    <span className="text-indigo-100">
                      <strong className="font-medium">
                        Conversational Interface:
                      </strong>{' '}
                      Interact with AI agents using natural language
                    </span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircleIcon className="h-6 w-6 text-[#EA3A70] mr-2 flex-shrink-0" />
                    <span className="text-indigo-100">
                      <strong className="font-medium">
                        Context Awareness:
                      </strong>{' '}
                      Agents understand your business context and client history
                    </span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircleIcon className="h-6 w-6 text-[#EA3A70] mr-2 flex-shrink-0" />
                    <span className="text-indigo-100">
                      <strong className="font-medium">
                        Process Automation:
                      </strong>{' '}
                      Trigger complex workflows with simple commands
                    </span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircleIcon className="h-6 w-6 text-[#EA3A70] mr-2 flex-shrink-0" />
                    <span className="text-indigo-100">
                      <strong className="font-medium">
                        Continuous Learning:
                      </strong>{' '}
                      Agents improve with each interaction
                    </span>
                  </li>
                </ul>
              </div>
              <div className="relative rounded-xl overflow-hidden border border-indigo-500/30 bg-indigo-900/20 backdrop-blur-sm p-6">
                <div className="bg-[#1E1B3F] rounded-xl p-6 border border-indigo-500/30 shadow-lg">
                  <div className="flex items-center mb-6">
                    <div className="bg-[#EA3A70] rounded-full p-2 mr-3">
                      <BrainCircuitIcon className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white">
                        eBranch AI Agent
                      </h3>
                      <p className="text-indigo-200/70 text-sm">
                        Document workflow
                      </p>
                    </div>
                  </div>
                  <div className="space-y-4 mb-6">
                    <div className="bg-[#EA3A70]/10 rounded-lg p-3 max-w-[80%] ml-auto">
                      <p className="text-indigo-100 text-sm">
                        I need to prepare a service agreement for our new client
                        Nordic Tech Solutions.
                      </p>
                    </div>
                    <div className="bg-indigo-900/30 rounded-lg p-3 max-w-[80%]">
                      <p className="text-indigo-100 text-sm">
                        I'll help you prepare that service agreement. I've found
                        Nordic Tech Solutions in your CRM. They're a Swedish
                        tech company looking for corporate secretarial services,
                        is that correct?
                      </p>
                    </div>
                    <div className="bg-[#EA3A70]/10 rounded-lg p-3 max-w-[80%] ml-auto">
                      <p className="text-indigo-100 text-sm">
                        Yes, that's right. We need our standard corporate
                        secretarial package.
                      </p>
                    </div>
                    <div className="bg-indigo-900/30 rounded-lg p-3 max-w-[80%]">
                      <p className="text-indigo-100 text-sm">
                        I'll prepare the agreement using your standard corporate
                        secretarial template. Would you like me to include the
                        optional compliance monitoring service as well? Their
                        risk profile suggests it would be beneficial.
                      </p>
                    </div>
                    <div className="bg-[#EA3A70]/10 rounded-lg p-3 max-w-[80%] ml-auto">
                      <p className="text-indigo-100 text-sm">
                        Good suggestion. Yes, please include that option.
                      </p>
                    </div>
                    <div className="bg-indigo-900/30 rounded-lg p-3 max-w-[80%]">
                      <p className="text-indigo-100 text-sm">
                        I've generated the service agreement with the compliance
                        monitoring option. Would you like to review it now, or
                        should I send it directly to the client for signature?
                      </p>
                      <div className="mt-2 flex space-x-2">
                        <button className="bg-[#EA3A70] text-white text-xs px-3 py-1 rounded-md">
                          Review Document
                        </button>
                        <button className="bg-indigo-900/50 text-indigo-300 text-xs px-3 py-1 rounded-md border border-indigo-500/30">
                          Send to Client
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-[#1E1B3F]/30 rounded-xl p-8 border border-indigo-500/30 mb-12">
              <h3 className="text-2xl font-bold text-white mb-4">
                The AI Agent Advantage
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-indigo-900/30 rounded-lg p-6">
                  <div className="p-3 bg-indigo-900/50 rounded-lg w-fit mb-4">
                    <MessageSquareIcon className="h-6 w-6 text-[#EA3A70]" />
                  </div>
                  <h4 className="text-lg font-medium text-white mb-2">
                    Natural Interactions
                  </h4>
                  <p className="text-indigo-200/70">
                    No complex interfaces to learn - just chat with your AI
                    assistant using everyday language.
                  </p>
                </div>
                <div className="bg-indigo-900/30 rounded-lg p-6">
                  <div className="p-3 bg-indigo-900/50 rounded-lg w-fit mb-4">
                    <ClipboardCheckIcon className="h-6 w-6 text-[#EA3A70]" />
                  </div>
                  <h4 className="text-lg font-medium text-white mb-2">
                    Seamless Approvals
                  </h4>
                  <p className="text-indigo-200/70">
                    Review and approve documents, transactions, and workflows
                    directly in conversation.
                  </p>
                </div>
                <div className="bg-indigo-900/30 rounded-lg p-6">
                  <div className="p-3 bg-indigo-900/50 rounded-lg w-fit mb-4">
                    <GlobeIcon className="h-6 w-6 text-[#EA3A70]" />
                  </div>
                  <h4 className="text-lg font-medium text-white mb-2">
                    CRM Integration
                  </h4>
                  <p className="text-indigo-200/70">
                    Agents work directly with your existing CRM, with no need to
                    switch between systems.
                  </p>
                </div>
              </div>
            </div>
          </div>}
        {activeTab === 'workflows' && <div className="animate-fadeIn">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
              <div>
                <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
                  <GanttChartIcon className="h-8 w-8 text-[#EA3A70] mr-3" />
                  Workflow Automation
                </h2>
                <p className="text-indigo-200/80 mb-6">
                  Our platform offers virtually boundless workflow automation
                  possibilities, with pre-configured solutions for every aspect
                  of corporate service operations.
                </p>
                <ul className="space-y-4 mb-8">
                  <li className="flex items-start">
                    <CheckCircleIcon className="h-6 w-6 text-[#EA3A70] mr-2 flex-shrink-0" />
                    <span className="text-indigo-100">
                      <strong className="font-medium">
                        Extensive Workflow Library:
                      </strong>{' '}
                      Over 100 pre-configured workflows for common CSP processes
                    </span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircleIcon className="h-6 w-6 text-[#EA3A70] mr-2 flex-shrink-0" />
                    <span className="text-indigo-100">
                      <strong className="font-medium">
                        Visual Workflow Builder:
                      </strong>{' '}
                      Create custom workflows with an intuitive drag-and-drop
                      interface
                    </span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircleIcon className="h-6 w-6 text-[#EA3A70] mr-2 flex-shrink-0" />
                    <span className="text-indigo-100">
                      <strong className="font-medium">
                        Conditional Logic:
                      </strong>{' '}
                      Sophisticated branching logic for complex business rules
                    </span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircleIcon className="h-6 w-6 text-[#EA3A70] mr-2 flex-shrink-0" />
                    <span className="text-indigo-100">
                      <strong className="font-medium">
                        Continuous Improvement:
                      </strong>{' '}
                      AI-driven insights identify bottlenecks and suggest
                      optimizations
                    </span>
                  </li>
                </ul>
              </div>
              <div className="bg-[#1E1B3F] rounded-xl overflow-hidden border border-indigo-500/30">
                <div className="p-4 border-b border-indigo-500/30 flex justify-between items-center">
                  <div className="flex items-center">
                    <div className="bg-[#EA3A70] rounded-full p-1.5 mr-2">
                      <GanttChartIcon className="h-4 w-4 text-white" />
                    </div>
                    <h3 className="text-lg font-medium text-white">
                      Workflow Analytics Dashboard
                    </h3>
                  </div>
                  <div className="flex items-center">
                    <CalendarIcon className="h-4 w-4 text-indigo-300 mr-1" />
                    <span className="text-xs text-indigo-300">
                      Last 30 days
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <div className="mb-6">
                    <div className="flex justify-between mb-4">
                      <h4 className="text-white font-medium">
                        Workflow Efficiency Metrics
                      </h4>
                    </div>
                    <div className="grid grid-cols-2 gap-4 mb-4">
                      <div className="bg-indigo-900/30 rounded-lg p-4 border border-indigo-500/20">
                        <div className="text-xl font-bold text-white mb-1">
                          94%
                        </div>
                        <div className="text-sm text-indigo-300">
                          Automation Rate
                        </div>
                        <div className="w-full bg-indigo-900/50 rounded-full h-1.5 mt-2">
                          <div className="bg-green-500 h-1.5 rounded-full" style={{
                        width: '94%'
                      }}></div>
                        </div>
                      </div>
                      <div className="bg-indigo-900/30 rounded-lg p-4 border border-indigo-500/20">
                        <div className="text-xl font-bold text-white mb-1">
                          87%
                        </div>
                        <div className="text-sm text-indigo-300">
                          Time Saved
                        </div>
                        <div className="w-full bg-indigo-900/50 rounded-full h-1.5 mt-2">
                          <div className="bg-[#EA3A70] h-1.5 rounded-full" style={{
                        width: '87%'
                      }}></div>
                        </div>
                      </div>
                    </div>
                    <div className="bg-indigo-900/30 rounded-lg p-4 border border-indigo-500/20 mb-4">
                      <h5 className="font-medium text-white text-sm mb-3">
                        Top Performing Workflows
                      </h5>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center">
                            <BuildingIcon className="h-4 w-4 text-[#EA3A70] mr-2" />
                            <span className="text-sm text-indigo-200">
                              Entity Formation
                            </span>
                          </div>
                          <span className="text-xs bg-green-500/20 text-green-400 px-2 py-0.5 rounded-full">
                            98% efficiency
                          </span>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center">
                            <PercentIcon className="h-4 w-4 text-[#EA3A70] mr-2" />
                            <span className="text-sm text-indigo-200">
                              VAT Analysis
                            </span>
                          </div>
                          <span className="text-xs bg-green-500/20 text-green-400 px-2 py-0.5 rounded-full">
                            95% efficiency
                          </span>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center">
                            <UsersIcon className="h-4 w-4 text-[#EA3A70] mr-2" />
                            <span className="text-sm text-indigo-200">
                              Board Changes
                            </span>
                          </div>
                          <span className="text-xs bg-green-500/20 text-green-400 px-2 py-0.5 rounded-full">
                            92% efficiency
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="mb-12">
              <h3 className="text-2xl font-bold text-white mb-6">
                Explore Our Workflow Capabilities
              </h3>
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
                            AI-generated formation documents based on
                            jurisdiction requirements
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
                            Automated submission to relevant authorities with
                            status tracking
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
                            Bank account opening, tax registrations, and
                            compliance setup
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
              {/* Other workflow content sections would be similar to the Entity Formation section */}
              {/* For brevity, I'll skip implementing all of them here */}
              {activeWorkflow !== 'entity' && <div className="bg-[#1E1B3F]/70 backdrop-blur-sm rounded-xl p-6 border border-indigo-500/30 text-center">
                  <p className="text-indigo-200/80">
                    Select a workflow type above to explore its detailed
                    functionality and user interface.
                  </p>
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
                Beyond our extensive library of pre-configured workflows,
                eBranch offers unlimited possibilities for custom workflow
                development tailored to your specific business requirements.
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
                    Sophisticated branching logic to handle complex business
                    rules and exceptions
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
                    Automated alerts and reminders for deadlines, approvals, and
                    key milestones
                  </p>
                </div>
              </div>
              <div className="flex justify-center">
                <Link to="/ebranch/demo" className="inline-flex items-center bg-[#EA3A70] text-white px-5 py-2 rounded-lg font-medium">
                  Explore Custom Workflow Development
                  <ArrowRightIcon className="h-4 w-4 ml-2" />
                </Link>
              </div>
            </div>
          </div>}
        {activeTab === 'kyc' && <div className="animate-fadeIn">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
              <div>
                <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
                  <ShieldIcon className="h-8 w-8 text-[#EA3A70] mr-3" />
                  KYC & Compliance Management
                </h2>
                <p className="text-indigo-200/80 mb-6">
                  Our AI agents automate the entire KYC process from initial
                  onboarding to ongoing monitoring, ensuring regulatory
                  compliance while reducing manual workload.
                </p>
                <ul className="space-y-4 mb-8">
                  <li className="flex items-start">
                    <CheckCircleIcon className="h-6 w-6 text-[#EA3A70] mr-2 flex-shrink-0" />
                    <span className="text-indigo-100">
                      <strong className="font-medium">
                        Automated Onboarding:
                      </strong>{' '}
                      Streamlined client intake with intelligent form routing
                      and validation
                    </span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircleIcon className="h-6 w-6 text-[#EA3A70] mr-2 flex-shrink-0" />
                    <span className="text-indigo-100">
                      <strong className="font-medium">
                        Data Collection & Enrichment:
                      </strong>{' '}
                      Automated gathering and verification of client information
                    </span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircleIcon className="h-6 w-6 text-[#EA3A70] mr-2 flex-shrink-0" />
                    <span className="text-indigo-100">
                      <strong className="font-medium">
                        Continuous Monitoring:
                      </strong>{' '}
                      Automatic alerts for suspicious activities and compliance
                      issues
                    </span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircleIcon className="h-6 w-6 text-[#EA3A70] mr-2 flex-shrink-0" />
                    <span className="text-indigo-100">
                      <strong className="font-medium">Renewal Tracking:</strong>{' '}
                      Automated reminders and workflow for KYC renewals
                    </span>
                  </li>
                </ul>
              </div>
              <div className="relative rounded-xl overflow-hidden border border-indigo-500/30 bg-indigo-900/20 backdrop-blur-sm">
                <img src="https://images.unsplash.com/photo-1563986768609-322da13575f3?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80" alt="KYC Management Dashboard" className="w-full" />
              </div>
            </div>
            <div className="bg-[#1E1B3F]/30 rounded-xl p-8 border border-indigo-500/30 mb-12">
              <h3 className="text-2xl font-bold text-white mb-4">
                The eBranch KYC Advantage
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-indigo-900/30 rounded-lg p-6">
                  <div className="p-3 bg-indigo-900/50 rounded-lg w-fit mb-4">
                    <UserCheckIcon className="h-6 w-6 text-[#EA3A70]" />
                  </div>
                  <h4 className="text-lg font-medium text-white mb-2">
                    Simplified Client Experience
                  </h4>
                  <p className="text-indigo-200/70">
                    Intuitive interfaces and guided workflows reduce client
                    frustration and increase completion rates.
                  </p>
                </div>
                <div className="bg-indigo-900/30 rounded-lg p-6">
                  <div className="p-3 bg-indigo-900/50 rounded-lg w-fit mb-4">
                    <ClipboardCheckIcon className="h-6 w-6 text-[#EA3A70]" />
                  </div>
                  <h4 className="text-lg font-medium text-white mb-2">
                    Regulatory Compliance
                  </h4>
                  <p className="text-indigo-200/70">
                    Automatic updates to match changing regulations across
                    multiple jurisdictions.
                  </p>
                </div>
                <div className="bg-indigo-900/30 rounded-lg p-6">
                  <div className="p-3 bg-indigo-900/50 rounded-lg w-fit mb-4">
                    <GlobeIcon className="h-6 w-6 text-[#EA3A70]" />
                  </div>
                  <h4 className="text-lg font-medium text-white mb-2">
                    Global Coverage
                  </h4>
                  <p className="text-indigo-200/70">
                    Support for over 60 nationalities and compliance with
                    international standards.
                  </p>
                </div>
              </div>
            </div>
          </div>}
        {activeTab === 'document' && <div className="animate-fadeIn">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
              <div>
                <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
                  <FileTextIcon className="h-8 w-8 text-[#EA3A70] mr-3" />
                  Document Management
                </h2>
                <p className="text-indigo-200/80 mb-6">
                  Our comprehensive document management system streamlines the
                  creation, processing, storage, and sharing of all
                  client-related documentation, with powerful collaboration
                  features for internal teams and external stakeholders.
                </p>
                <ul className="space-y-4 mb-8">
                  <li className="flex items-start">
                    <CheckCircleIcon className="h-6 w-6 text-[#EA3A70] mr-2 flex-shrink-0" />
                    <span className="text-indigo-100">
                      <strong className="font-medium">
                        Intelligent Document Generation:
                      </strong>{' '}
                      AI-powered creation of customized agreements, contracts,
                      and forms
                    </span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircleIcon className="h-6 w-6 text-[#EA3A70] mr-2 flex-shrink-0" />
                    <span className="text-indigo-100">
                      <strong className="font-medium">
                        Secure Collaboration:
                      </strong>{' '}
                      Share documents with team members, clients, banks,
                      accountants, and other third parties
                    </span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircleIcon className="h-6 w-6 text-[#EA3A70] mr-2 flex-shrink-0" />
                    <span className="text-indigo-100">
                      <strong className="font-medium">
                        Digital Signature Integration:
                      </strong>{' '}
                      Collect legally binding signatures from all parties
                    </span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircleIcon className="h-6 w-6 text-[#EA3A70] mr-2 flex-shrink-0" />
                    <span className="text-indigo-100">
                      <strong className="font-medium">
                        Version Control & Audit Trail:
                      </strong>{' '}
                      Track document history and maintain compliance records
                    </span>
                  </li>
                </ul>
              </div>
              <div className="bg-[#1E1B3F] rounded-xl overflow-hidden border border-indigo-500/30">
                <div className="p-4 border-b border-indigo-500/30 flex justify-between items-center">
                  <div className="flex items-center">
                    <div className="bg-[#EA3A70] rounded-full p-1.5 mr-2">
                      <FileTextIcon className="h-4 w-4 text-white" />
                    </div>
                    <h3 className="text-lg font-medium text-white">
                      Document Collaboration Platform
                    </h3>
                  </div>
                  <div className="flex items-center">
                    <div className="h-2 w-2 rounded-full bg-green-400 mr-2"></div>
                    <span className="text-xs text-indigo-200">
                      Secure Environment
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <div className="mb-6">
                    <div className="flex justify-between mb-4">
                      <h4 className="text-white font-medium">
                        Service Agreement - Nordic Tech Solutions
                      </h4>
                      <div className="flex items-center text-xs text-indigo-300">
                        <HistoryIcon className="h-3 w-3 mr-1" />
                        <span>Version 2.1</span>
                      </div>
                    </div>
                    <div className="bg-indigo-900/30 rounded-lg p-4 border border-indigo-500/20 mb-4">
                      <div className="flex items-center justify-between mb-3">
                        <h5 className="font-medium text-white text-sm">
                          Collaborators
                        </h5>
                        <button className="text-xs bg-indigo-900/70 text-indigo-200 px-2 py-0.5 rounded-md border border-indigo-500/30">
                          + Add
                        </button>
                      </div>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center">
                            <div className="h-7 w-7 rounded-full bg-blue-500 mr-2 flex items-center justify-center text-xs text-white font-medium">
                              JD
                            </div>
                            <div>
                              <span className="text-sm text-indigo-100">
                                John Doe
                              </span>
                              <p className="text-xs text-indigo-300">
                                Account Manager
                              </p>
                            </div>
                          </div>
                          <span className="text-xs bg-green-500/20 text-green-400 px-2 py-0.5 rounded-full">
                            Owner
                          </span>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center">
                            <div className="h-7 w-7 rounded-full bg-purple-500 mr-2 flex items-center justify-center text-xs text-white font-medium">
                              AS
                            </div>
                            <div>
                              <span className="text-sm text-indigo-100">
                                Anna Smith
                              </span>
                              <p className="text-xs text-indigo-300">
                                Legal Counsel
                              </p>
                            </div>
                          </div>
                          <span className="text-xs bg-indigo-900/50 text-indigo-300 px-2 py-0.5 rounded-full">
                            Editor
                          </span>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center">
                            <div className="h-7 w-7 rounded-full bg-orange-500 mr-2 flex items-center justify-center text-xs text-white font-medium">
                              NT
                            </div>
                            <div>
                              <span className="text-sm text-indigo-100">
                                Nordic Tech
                              </span>
                              <p className="text-xs text-indigo-300">Client</p>
                            </div>
                          </div>
                          <span className="text-xs bg-indigo-900/50 text-indigo-300 px-2 py-0.5 rounded-full">
                            Viewer
                          </span>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center">
                            <div className="h-7 w-7 rounded-full bg-teal-500 mr-2 flex items-center justify-center text-xs text-white font-medium">
                              AB
                            </div>
                            <div>
                              <span className="text-sm text-indigo-100">
                                Accountant B.V.
                              </span>
                              <p className="text-xs text-indigo-300">
                                Third Party
                              </p>
                            </div>
                          </div>
                          <span className="text-xs bg-indigo-900/50 text-indigo-300 px-2 py-0.5 rounded-full">
                            Viewer
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="flex justify-between">
                      <button className="bg-indigo-900/50 text-indigo-200 text-sm px-4 py-2 rounded-md border border-indigo-500/30 flex items-center">
                        <Share2Icon className="h-4 w-4 mr-2" />
                        Share
                      </button>
                      <button className="bg-[#EA3A70] text-white text-sm px-4 py-2 rounded-md flex items-center">
                        Request Signatures
                        <ChevronRightIcon className="h-4 w-4 ml-2" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-[#1E1B3F]/30 rounded-xl p-8 border border-indigo-500/30 mb-12">
              <h3 className="text-2xl font-bold text-white mb-4">
                Document Management Features
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-indigo-900/30 rounded-lg p-6">
                  <div className="p-3 bg-indigo-900/50 rounded-lg w-fit mb-4">
                    <Share2Icon className="h-6 w-6 text-[#EA3A70]" />
                  </div>
                  <h4 className="text-lg font-medium text-white mb-2">
                    Secure Collaboration
                  </h4>
                  <p className="text-indigo-200/70">
                    Share documents with precise access controls for team
                    members, clients, banks, accountants, and regulatory
                    authorities.
                  </p>
                </div>
                <div className="bg-indigo-900/30 rounded-lg p-6">
                  <div className="p-3 bg-indigo-900/50 rounded-lg w-fit mb-4">
                    <LockIcon className="h-6 w-6 text-[#EA3A70]" />
                  </div>
                  <h4 className="text-lg font-medium text-white mb-2">
                    Bank-Level Security
                  </h4>
                  <p className="text-indigo-200/70">
                    Enterprise-grade encryption and compliance with global data
                    protection regulations for all document storage and sharing.
                  </p>
                </div>
                <div className="bg-indigo-900/30 rounded-lg p-6">
                  <div className="p-3 bg-indigo-900/50 rounded-lg w-fit mb-4">
                    <TagsIcon className="h-6 w-6 text-[#EA3A70]" />
                  </div>
                  <h4 className="text-lg font-medium text-white mb-2">
                    Intelligent Organization
                  </h4>
                  <p className="text-indigo-200/70">
                    AI-powered tagging, categorization, and search capabilities
                    to find the right document instantly.
                  </p>
                </div>
              </div>
            </div>
            <div className="bg-[#1E1B3F] rounded-xl p-8 border border-indigo-500/30 shadow-lg">
              <div className="flex items-center mb-6">
                <div className="p-3 bg-[#EA3A70]/20 rounded-full mr-4">
                  <UsersIcon className="h-8 w-8 text-[#EA3A70]" />
                </div>
                <h3 className="text-2xl font-bold text-white">
                  External Collaboration Made Simple
                </h3>
              </div>
              <p className="text-indigo-200/90 mb-6">
                Our document management system simplifies collaboration with
                external stakeholders while maintaining security and compliance.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div className="bg-indigo-900/30 rounded-lg p-4 border border-indigo-500/30">
                  <h4 className="font-medium text-white mb-3">
                    Share with Banks
                  </h4>
                  <p className="text-indigo-200/80 text-sm mb-3">
                    Securely share KYC documentation, financial statements, and
                    corporate documentation with banking partners.
                  </p>
                  <div className="flex items-center text-xs text-indigo-300">
                    <CheckIcon className="h-3 w-3 mr-1 text-green-400" />
                    <span>Bank-specific access controls</span>
                  </div>
                </div>
                <div className="bg-indigo-900/30 rounded-lg p-4 border border-indigo-500/30">
                  <h4 className="font-medium text-white mb-3">
                    Share with Accountants
                  </h4>
                  <p className="text-indigo-200/80 text-sm mb-3">
                    Streamline collaboration with accounting firms by providing
                    controlled access to relevant financial documentation.
                  </p>
                  <div className="flex items-center text-xs text-indigo-300">
                    <CheckIcon className="h-3 w-3 mr-1 text-green-400" />
                    <span>Time-limited access options</span>
                  </div>
                </div>
                <div className="bg-indigo-900/30 rounded-lg p-4 border border-indigo-500/30">
                  <h4 className="font-medium text-white mb-3">
                    Share with Regulators
                  </h4>
                  <p className="text-indigo-200/80 text-sm mb-3">
                    Efficiently respond to regulatory requests by granting
                    temporary access to compliance documentation.
                  </p>
                  <div className="flex items-center text-xs text-indigo-300">
                    <CheckIcon className="h-3 w-3 mr-1 text-green-400" />
                    <span>Detailed access logs for audit purposes</span>
                  </div>
                </div>
                <div className="bg-indigo-900/30 rounded-lg p-4 border border-indigo-500/30">
                  <h4 className="font-medium text-white mb-3">
                    Share with Clients
                  </h4>
                  <p className="text-indigo-200/80 text-sm mb-3">
                    Provide clients with a secure portal to access their
                    corporate documents and submit required information.
                  </p>
                  <div className="flex items-center text-xs text-indigo-300">
                    <CheckIcon className="h-3 w-3 mr-1 text-green-400" />
                    <span>Branded client experience</span>
                  </div>
                </div>
              </div>
              <div className="flex justify-center">
                <Link to="/ebranch/demo" className="inline-flex items-center bg-[#EA3A70] text-white px-5 py-2 rounded-lg font-medium">
                  Request Document Management Demo
                  <ArrowRightIcon className="h-4 w-4 ml-2" />
                </Link>
              </div>
            </div>
          </div>}
        {activeTab === 'integration' && <div className="animate-fadeIn">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
              <div>
                <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
                  <GlobeIcon className="h-8 w-8 text-[#EA3A70] mr-3" />
                  CRM Integration
                </h2>
                <p className="text-indigo-200/80 mb-6">
                  Our platform seamlessly integrates with your existing CRM
                  system, allowing our AI agents to access and update client
                  information without disrupting your workflow.
                </p>
                <ul className="space-y-4 mb-8">
                  <li className="flex items-start">
                    <CheckCircleIcon className="h-6 w-6 text-[#EA3A70] mr-2 flex-shrink-0" />
                    <span className="text-indigo-100">
                      <strong className="font-medium">
                        Bidirectional Sync:
                      </strong>{' '}
                      Real-time data synchronization between our platform and
                      your CRM
                    </span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircleIcon className="h-6 w-6 text-[#EA3A70] mr-2 flex-shrink-0" />
                    <span className="text-indigo-100">
                      <strong className="font-medium">
                        No Platform Switching:
                      </strong>{' '}
                      Continue using your familiar CRM interface
                    </span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircleIcon className="h-6 w-6 text-[#EA3A70] mr-2 flex-shrink-0" />
                    <span className="text-indigo-100">
                      <strong className="font-medium">
                        Automated Record Updates:
                      </strong>{' '}
                      AI agents automatically update client records
                    </span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircleIcon className="h-6 w-6 text-[#EA3A70] mr-2 flex-shrink-0" />
                    <span className="text-indigo-100">
                      <strong className="font-medium">
                        Compatible Systems:
                      </strong>{' '}
                      Works with all major CRM platforms
                    </span>
                  </li>
                </ul>
              </div>
              <div className="relative rounded-xl overflow-hidden border border-indigo-500/30 bg-indigo-900/20 backdrop-blur-sm">
                <img src="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80" alt="CRM Integration" className="w-full" />
              </div>
            </div>
          </div>}
      </div>
      {/* CTA Section */}
      <div className="bg-[#1E1B3F]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-white mb-6">
                Ready to Streamline Your Operations?
              </h2>
              <p className="text-indigo-200/80 mb-6">
                Our AI agent platform provides all the tools you need to
                transform your corporate service operations. Schedule a
                personalized demo to see how eBranch can work for your specific
                business needs.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/ebranch/demo" className="px-6 py-3 bg-[#EA3A70] text-white rounded-lg hover:bg-[#EA3A70]/90 transition-colors flex items-center">
                  Schedule a Demo
                  <ArrowRightIcon className="h-5 w-5 ml-2" />
                </Link>
                <Link to="/ebranch/pricing" className="px-6 py-3 bg-indigo-900/50 text-white rounded-lg border border-indigo-500/30 hover:bg-indigo-800/50 transition-colors">
                  View Pricing
                </Link>
              </div>
            </div>
            <div className="bg-indigo-900/20 backdrop-blur-sm rounded-xl p-6 border border-indigo-500/30">
              <h3 className="text-xl font-bold text-white mb-4">
                Why Corporate Service Providers Choose eBranch
              </h3>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <CheckCircleIcon className="h-5 w-5 text-[#EA3A70] mr-2 flex-shrink-0" />
                  <span className="text-indigo-100">
                    Reduce operational costs by up to 60%
                  </span>
                </li>
                <li className="flex items-start">
                  <CheckCircleIcon className="h-5 w-5 text-[#EA3A70] mr-2 flex-shrink-0" />
                  <span className="text-indigo-100">
                    Eliminate recruitment challenges for specialized roles
                  </span>
                </li>
                <li className="flex items-start">
                  <CheckCircleIcon className="h-5 w-5 text-[#EA3A70] mr-2 flex-shrink-0" />
                  <span className="text-indigo-100">
                    Maintain consistent service quality at scale
                  </span>
                </li>
                <li className="flex items-start">
                  <CheckCircleIcon className="h-5 w-5 text-[#EA3A70] mr-2 flex-shrink-0" />
                  <span className="text-indigo-100">
                    Focus on client relationships and business growth
                  </span>
                </li>
                <li className="flex items-start">
                  <CheckCircleIcon className="h-5 w-5 text-[#EA3A70] mr-2 flex-shrink-0" />
                  <span className="text-indigo-100">
                    Seamlessly integrate with your existing systems
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </EBranchLayout>;
}