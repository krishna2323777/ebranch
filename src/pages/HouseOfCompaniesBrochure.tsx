import React, { Fragment } from 'react';
import { AppLayout } from '../components/layout/AppLayout';
import { ArrowRightIcon, BrainCircuitIcon, BuildingIcon, CheckCircleIcon, DatabaseIcon, GlobeIcon, MailIcon, MapPinIcon, PhoneIcon, ShieldIcon, DownloadIcon, UserIcon, FileTextIcon, ClipboardCheckIcon, CheckIcon, CalendarIcon, MessageCircleIcon, LaptopIcon, HeadphonesIcon, BarChart3Icon, ChevronRightIcon, FileSpreadsheetIcon, GanttChartIcon, UsersIcon, PercentIcon, ScrollTextIcon, CoinsIcon, BellIcon, PlusIcon, LayoutGridIcon, ListChecksIcon, ArchiveIcon, InboxIcon, LayersIcon, FolderIcon } from 'lucide-react';
export function HouseOfCompaniesBrochure() {
  return <AppLayout>
      <div className="bg-[#0A0826] min-h-screen">
        <div className="mx-auto py-8 px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="mb-6 flex justify-between items-center">
            <h1 className="text-2xl font-bold text-white">
              House of Companies Brochure
            </h1>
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
                    <BuildingIcon className="h-20 w-20 text-white" />
                  </div>
                </div>
                <h1 className="text-6xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-white to-indigo-200">
                  House of Companies
                </h1>
                <p className="text-3xl font-light mb-8 text-indigo-200">
                  Revolutionizing Global Business Management
                </p>
                <div className="text-xl text-indigo-200/80 mb-12 max-w-2xl mx-auto">
                  The all-in-one platform that integrates every aspect of
                  international business operations with AI-powered intelligence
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
                <div className="text-sm">www.houseofcompanies.com</div>
              </div>
            </div>
            {/* Introduction Section */}
            <div className="py-20 px-8 md:px-16 lg:px-24 bg-white">
              <div className="max-w-6xl mx-auto">
                <div className="flex flex-col md:flex-row gap-12 items-center mb-16">
                  <div className="md:w-1/2">
                    <h2 className="text-4xl font-bold text-[#1E1B3F] mb-6">
                      Democratizing Global Business Expansion
                    </h2>
                    <p className="text-xl text-gray-700 mb-6">
                      House of Companies is a paradigm shift in how
                      entrepreneurs and businesses manage their global
                      operations, integrating all aspects of international
                      business management into a single, intuitive interface.
                    </p>
                    <div className="space-y-4">
                      <div className="flex items-start">
                        <CheckCircleIcon className="h-6 w-6 text-[#EA3A70] mr-3 flex-shrink-0 mt-1" />
                        <p className="text-gray-700">
                          <span className="font-medium text-[#1E1B3F]">
                            Integrated Solution:
                          </span>{' '}
                          Replace multiple service providers with one unified
                          platform
                        </p>
                      </div>
                      <div className="flex items-start">
                        <CheckCircleIcon className="h-6 w-6 text-[#EA3A70] mr-3 flex-shrink-0 mt-1" />
                        <p className="text-gray-700">
                          <span className="font-medium text-[#1E1B3F]">
                            Intelligent Automation:
                          </span>{' '}
                          AI-powered processes that save time and reduce errors
                        </p>
                      </div>
                      <div className="flex items-start">
                        <CheckCircleIcon className="h-6 w-6 text-[#EA3A70] mr-3 flex-shrink-0 mt-1" />
                        <p className="text-gray-700">
                          <span className="font-medium text-[#1E1B3F]">
                            Global Reach:
                          </span>{' '}
                          Manage operations across multiple jurisdictions with
                          ease
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="md:w-1/2">
                    <div className="relative rounded-xl overflow-hidden border border-gray-200 shadow-lg">
                      <div className="bg-[#1E1B3F] p-4 border-b border-indigo-500/30 flex justify-between items-center">
                        <div className="flex items-center">
                          <div className="bg-[#EA3A70] rounded-full p-1.5 mr-2">
                            <BuildingIcon className="h-5 w-5 text-white" />
                          </div>
                          <h3 className="text-lg font-medium text-white">
                            House of Companies Dashboard
                          </h3>
                        </div>
                        <div className="flex items-center">
                          <div className="h-2 w-2 rounded-full bg-green-400 mr-2"></div>
                          <span className="text-xs text-indigo-200">
                            Connected
                          </span>
                        </div>
                      </div>
                      <img src="https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80" alt="House of Companies Dashboard Preview" className="w-full aspect-video object-cover" />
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
                        Unified Platform
                      </h3>
                    </div>
                    <p className="text-gray-700">
                      Replace fragmented service providers with a single
                      platform for all your international business needs.
                    </p>
                  </div>
                  <div className="border border-gray-200 rounded-lg p-6 shadow-md hover:shadow-lg transition-shadow">
                    <div className="flex items-center mb-4">
                      <div className="p-3 bg-[#1E1B3F]/10 rounded-lg mr-3">
                        <BrainCircuitIcon className="h-8 w-8 text-[#EA3A70]" />
                      </div>
                      <h3 className="text-lg font-bold text-[#1E1B3F]">
                        Specialized AI
                      </h3>
                    </div>
                    <p className="text-gray-700">
                      Our AI goes beyond general tools with specialized
                      knowledge of international business regulations and
                      documents.
                    </p>
                  </div>
                  <div className="border border-gray-200 rounded-lg p-6 shadow-md hover:shadow-lg transition-shadow">
                    <div className="flex items-center mb-4">
                      <div className="p-3 bg-[#1E1B3F]/10 rounded-lg mr-3">
                        <LayersIcon className="h-8 w-8 text-[#EA3A70]" />
                      </div>
                      <h3 className="text-lg font-bold text-[#1E1B3F]">
                        Stacked Channels
                      </h3>
                    </div>
                    <p className="text-gray-700">
                      Our patented approach organizes documents by business
                      context, maintaining relationships between related items.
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
                      Manage operations across multiple jurisdictions with
                      built-in compliance and regulatory knowledge.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            {/* The Problem We Solve */}
            <div className="py-20 px-8 md:px-16 lg:px-24 bg-gradient-to-br from-[#1E1B3F]/5 to-[#EA3A70]/5">
              <div className="max-w-6xl mx-auto">
                <h2 className="text-4xl font-bold text-[#1E1B3F] mb-6 text-center">
                  The Problem We Solve
                </h2>
                <p className="text-xl text-gray-700 mb-12 text-center max-w-3xl mx-auto">
                  For too long, entrepreneurs looking to expand globally have
                  been forced to navigate a complex web of disconnected service
                  providers
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
                  <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-200">
                    <h3 className="text-2xl font-bold text-[#1E1B3F] mb-6">
                      Traditional Approach
                    </h3>
                    <div className="space-y-4">
                      <div className="flex items-start">
                        <div className="p-2 bg-red-100 rounded-full mr-3 flex-shrink-0 mt-0.5">
                          <div className="h-3 w-3 bg-red-500 rounded-full"></div>
                        </div>
                        <div>
                          <p className="font-medium text-gray-800">
                            Multiple Service Providers
                          </p>
                          <p className="text-gray-600 text-sm">
                            Lawyers, accountants, consultants all working in
                            silos
                          </p>
                        </div>
                      </div>
                      <div className="flex items-start">
                        <div className="p-2 bg-red-100 rounded-full mr-3 flex-shrink-0 mt-0.5">
                          <div className="h-3 w-3 bg-red-500 rounded-full"></div>
                        </div>
                        <div>
                          <p className="font-medium text-gray-800">
                            Fragmented Communication
                          </p>
                          <p className="text-gray-600 text-sm">
                            Endless email chains, lost information, duplicated
                            efforts
                          </p>
                        </div>
                      </div>
                      <div className="flex items-start">
                        <div className="p-2 bg-red-100 rounded-full mr-3 flex-shrink-0 mt-0.5">
                          <div className="h-3 w-3 bg-red-500 rounded-full"></div>
                        </div>
                        <div>
                          <p className="font-medium text-gray-800">
                            Disconnected Systems
                          </p>
                          <p className="text-gray-600 text-sm">
                            Multiple software platforms that don't integrate
                          </p>
                        </div>
                      </div>
                      <div className="flex items-start">
                        <div className="p-2 bg-red-100 rounded-full mr-3 flex-shrink-0 mt-0.5">
                          <div className="h-3 w-3 bg-red-500 rounded-full"></div>
                        </div>
                        <div>
                          <p className="font-medium text-gray-800">
                            Reactive Compliance
                          </p>
                          <p className="text-gray-600 text-sm">
                            Discovering missed deadlines after they've passed
                          </p>
                        </div>
                      </div>
                      <div className="flex items-start">
                        <div className="p-2 bg-red-100 rounded-full mr-3 flex-shrink-0 mt-0.5">
                          <div className="h-3 w-3 bg-red-500 rounded-full"></div>
                        </div>
                        <div>
                          <p className="font-medium text-gray-800">
                            High Costs
                          </p>
                          <p className="text-gray-600 text-sm">
                            Unpredictable billing with hidden fees
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-200">
                    <h3 className="text-2xl font-bold text-[#1E1B3F] mb-6">
                      House of Companies Solution
                    </h3>
                    <div className="space-y-4">
                      <div className="flex items-start">
                        <div className="p-2 bg-green-100 rounded-full mr-3 flex-shrink-0 mt-0.5">
                          <CheckIcon className="h-3 w-3 text-green-500" />
                        </div>
                        <div>
                          <p className="font-medium text-gray-800">
                            Single Integrated Platform
                          </p>
                          <p className="text-gray-600 text-sm">
                            All business management needs in one place
                          </p>
                        </div>
                      </div>
                      <div className="flex items-start">
                        <div className="p-2 bg-green-100 rounded-full mr-3 flex-shrink-0 mt-0.5">
                          <CheckIcon className="h-3 w-3 text-green-500" />
                        </div>
                        <div>
                          <p className="font-medium text-gray-800">
                            Unified Communication Hub
                          </p>
                          <p className="text-gray-600 text-sm">
                            Centralized communication with complete audit trail
                          </p>
                        </div>
                      </div>
                      <div className="flex items-start">
                        <div className="p-2 bg-green-100 rounded-full mr-3 flex-shrink-0 mt-0.5">
                          <CheckIcon className="h-3 w-3 text-green-500" />
                        </div>
                        <div>
                          <p className="font-medium text-gray-800">
                            Seamless Data Flow
                          </p>
                          <p className="text-gray-600 text-sm">
                            All business functions connected in one system
                          </p>
                        </div>
                      </div>
                      <div className="flex items-start">
                        <div className="p-2 bg-green-100 rounded-full mr-3 flex-shrink-0 mt-0.5">
                          <CheckIcon className="h-3 w-3 text-green-500" />
                        </div>
                        <div>
                          <p className="font-medium text-gray-800">
                            Proactive Compliance
                          </p>
                          <p className="text-gray-600 text-sm">
                            Automated monitoring of all regulatory requirements
                          </p>
                        </div>
                      </div>
                      <div className="flex items-start">
                        <div className="p-2 bg-green-100 rounded-full mr-3 flex-shrink-0 mt-0.5">
                          <CheckIcon className="h-3 w-3 text-green-500" />
                        </div>
                        <div>
                          <p className="font-medium text-gray-800">
                            Transparent Pricing
                          </p>
                          <p className="text-gray-600 text-sm">
                            Subscription model with predictable costs
                          </p>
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
                      Our Key Innovation: Stacked Channel Approach
                    </h3>
                  </div>
                  <p className="text-indigo-200/90 mb-6">
                    Unlike general AI tools that analyze documents in isolation,
                    our patented "stacked channel" approach maintains context
                    across multiple documents, communications, and workflows,
                    enabling truly intelligent business management.
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                    <div className="bg-indigo-900/30 rounded-lg p-4 border border-indigo-500/30">
                      <div className="flex items-center mb-3">
                        <LayoutGridIcon className="h-5 w-5 text-[#EA3A70] mr-2" />
                        <h4 className="font-medium text-white">
                          Contextual Organization
                        </h4>
                      </div>
                      <p className="text-indigo-200/80 text-sm">
                        Documents organized by business context rather than
                        chronology, maintaining relationships between related
                        items
                      </p>
                    </div>
                    <div className="bg-indigo-900/30 rounded-lg p-4 border border-indigo-500/30">
                      <div className="flex items-center mb-3">
                        <ListChecksIcon className="h-5 w-5 text-[#EA3A70] mr-2" />
                        <h4 className="font-medium text-white">
                          Process Tracking
                        </h4>
                      </div>
                      <p className="text-indigo-200/80 text-sm">
                        Complete visibility into multi-step processes across
                        time periods, eliminating lost information
                      </p>
                    </div>
                    <div className="bg-indigo-900/30 rounded-lg p-4 border border-indigo-500/30">
                      <div className="flex items-center mb-3">
                        <BellIcon className="h-5 w-5 text-[#EA3A70] mr-2" />
                        <h4 className="font-medium text-white">
                          Comprehensive Analysis
                        </h4>
                      </div>
                      <p className="text-indigo-200/80 text-sm">
                        AI analyzes entire document stacks, not just individual
                        files, identifying patterns and inconsistencies
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* Platform Walkthrough Section */}
            <div className="py-20 px-8 md:px-16 lg:px-24 bg-white">
              <div className="max-w-6xl mx-auto">
                <h2 className="text-4xl font-bold text-[#1E1B3F] mb-6 text-center">
                  Platform Walkthrough
                </h2>
                <p className="text-xl text-gray-700 mb-12 text-center max-w-3xl mx-auto">
                  Experience the journey of global business management through
                  our revolutionary platform
                </p>
                {/* Step 1: Archive */}
                <div className="mb-20">
                  <div className="flex items-center justify-between mb-8">
                    <div className="flex items-center">
                      <div className="flex items-center justify-center w-10 h-10 rounded-full bg-[#EA3A70] text-white font-bold text-lg mr-4">
                        1
                      </div>
                      <div className="flex items-center">
                        <ArchiveIcon className="h-6 w-6 text-[#EA3A70] mr-2" />
                        <h3 className="text-2xl font-bold text-[#1E1B3F]">
                          Contextual Archive
                        </h3>
                      </div>
                    </div>
                    <div className="bg-[#EA3A70]/10 text-[#EA3A70] px-3 py-1 rounded-full text-sm font-medium">
                      Beyond Simple Storage
                    </div>
                  </div>
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-8">
                    <div>
                      <p className="text-gray-700 mb-6">
                        Our Contextual Archive transforms document storage from
                        a passive repository into an active business
                        intelligence system that preserves the relationships
                        between documents, their business context, and their
                        historical significance.
                      </p>
                      <div className="space-y-4">
                        <div className="flex items-start">
                          <CheckCircleIcon className="h-5 w-5 text-[#EA3A70] mr-3 flex-shrink-0 mt-0.5" />
                          <div>
                            <p className="text-gray-800 font-medium">
                              Relationship Preservation
                            </p>
                            <p className="text-gray-600 text-sm">
                              Maintains connections between related documents
                              even after archiving
                            </p>
                          </div>
                        </div>
                        <div className="flex items-start">
                          <CheckCircleIcon className="h-5 w-5 text-[#EA3A70] mr-3 flex-shrink-0 mt-0.5" />
                          <div>
                            <p className="text-gray-800 font-medium">
                              Contextual Search
                            </p>
                            <p className="text-gray-600 text-sm">
                              Find documents based on business context, not just
                              keywords
                            </p>
                          </div>
                        </div>
                        <div className="flex items-start">
                          <CheckCircleIcon className="h-5 w-5 text-[#EA3A70] mr-3 flex-shrink-0 mt-0.5" />
                          <div>
                            <p className="text-gray-800 font-medium">
                              Historical Analysis
                            </p>
                            <p className="text-gray-600 text-sm">
                              Compare current processes with historical patterns
                            </p>
                          </div>
                        </div>
                        <div className="flex items-start">
                          <CheckCircleIcon className="h-5 w-5 text-[#EA3A70] mr-3 flex-shrink-0 mt-0.5" />
                          <div>
                            <p className="text-gray-800 font-medium">
                              Audit Readiness
                            </p>
                            <p className="text-gray-600 text-sm">
                              Complete historical records with context always
                              available
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="bg-white rounded-xl shadow-xl overflow-hidden border border-gray-200">
                      <div className="p-4 bg-[#1E1B3F] border-b border-indigo-500/30 flex justify-between items-center">
                        <div className="flex items-center">
                          <div className="bg-[#EA3A70] rounded-full p-1.5 mr-2">
                            <ArchiveIcon className="h-4 w-4 text-white" />
                          </div>
                          <h3 className="text-lg font-medium text-white">
                            Contextual Archive
                          </h3>
                        </div>
                        <div className="flex items-center">
                          <div className="h-2 w-2 rounded-full bg-green-400 mr-2"></div>
                          <span className="text-xs text-indigo-200">
                            Active
                          </span>
                        </div>
                      </div>
                      <div className="p-6">
                        <div className="mb-4 flex items-center">
                          <div className="relative w-full">
                            <input type="text" placeholder="Search by context, content, or metadata..." className="w-full bg-gray-50 border border-gray-300 rounded-lg pl-10 pr-4 py-2" />
                            <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
                              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                              </svg>
                            </div>
                          </div>
                          <button className="ml-2 bg-[#1E1B3F] text-white p-2 rounded-lg">
                            <FilterIcon className="h-5 w-5" />
                          </button>
                        </div>
                        <div className="grid grid-cols-1 gap-3">
                          <div className="border border-gray-200 rounded-lg p-3 hover:bg-gray-50 transition-colors">
                            <div className="flex justify-between items-start mb-2">
                              <div className="flex items-center">
                                <FileTextIcon className="h-5 w-5 text-[#EA3A70] mr-2" />
                                <span className="font-medium text-gray-800">
                                  TechVision B.V. - Formation Documents
                                </span>
                              </div>
                              <span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full">
                                Corporate
                              </span>
                            </div>
                            <p className="text-sm text-gray-600 mb-2">
                              Complete formation package including articles,
                              registration forms, and shareholder agreements.
                            </p>
                            <div className="flex justify-between items-center">
                              <span className="text-xs text-gray-500">
                                Last updated: 12 Mar 2023
                              </span>
                              <div className="flex items-center space-x-1">
                                <div className="p-1 bg-gray-100 rounded-full">
                                  <FileTextIcon className="h-3 w-3 text-gray-600" />
                                </div>
                                <div className="p-1 bg-gray-100 rounded-full">
                                  <FileTextIcon className="h-3 w-3 text-gray-600" />
                                </div>
                                <div className="p-1 bg-gray-100 rounded-full">
                                  <FileTextIcon className="h-3 w-3 text-gray-600" />
                                </div>
                                <span className="text-xs text-gray-600">
                                  +2 more
                                </span>
                              </div>
                            </div>
                          </div>
                          <div className="border border-gray-200 rounded-lg p-3 hover:bg-gray-50 transition-colors">
                            <div className="flex justify-between items-start mb-2">
                              <div className="flex items-center">
                                <FileSpreadsheetIcon className="h-5 w-5 text-[#EA3A70] mr-2" />
                                <span className="font-medium text-gray-800">
                                  Global Ventures Ltd. - VAT Returns 2023
                                </span>
                              </div>
                              <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full">
                                Tax
                              </span>
                            </div>
                            <p className="text-sm text-gray-600 mb-2">
                              Quarterly VAT returns with supporting
                              documentation and payment confirmations.
                            </p>
                            <div className="flex justify-between items-center">
                              <span className="text-xs text-gray-500">
                                Last updated: 05 Apr 2023
                              </span>
                              <div className="flex items-center space-x-1">
                                <div className="p-1 bg-gray-100 rounded-full">
                                  <FileSpreadsheetIcon className="h-3 w-3 text-gray-600" />
                                </div>
                                <div className="p-1 bg-gray-100 rounded-full">
                                  <FileSpreadsheetIcon className="h-3 w-3 text-gray-600" />
                                </div>
                                <span className="text-xs text-gray-600">
                                  +4 more
                                </span>
                              </div>
                            </div>
                          </div>
                          <div className="border border-gray-200 rounded-lg p-3 hover:bg-gray-50 transition-colors">
                            <div className="flex justify-between items-start mb-2">
                              <div className="flex items-center">
                                <UsersIcon className="h-5 w-5 text-[#EA3A70] mr-2" />
                                <span className="font-medium text-gray-800">
                                  InnoTech GmbH - Director Changes
                                </span>
                              </div>
                              <span className="text-xs bg-purple-100 text-purple-700 px-2 py-0.5 rounded-full">
                                Compliance
                              </span>
                            </div>
                            <p className="text-sm text-gray-600 mb-2">
                              Director appointment documentation, regulatory
                              filings, and KYC verification.
                            </p>
                            <div className="flex justify-between items-center">
                              <span className="text-xs text-gray-500">
                                Last updated: 28 Feb 2023
                              </span>
                              <div className="flex items-center space-x-1">
                                <div className="p-1 bg-gray-100 rounded-full">
                                  <FileTextIcon className="h-3 w-3 text-gray-600" />
                                </div>
                                <div className="p-1 bg-gray-100 rounded-full">
                                  <UsersIcon className="h-3 w-3 text-gray-600" />
                                </div>
                                <span className="text-xs text-gray-600">
                                  +3 more
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                {/* Step 2: Intelligent Inbox */}
                <div className="mb-20">
                  <div className="flex items-center justify-between mb-8">
                    <div className="flex items-center">
                      <div className="flex items-center justify-center w-10 h-10 rounded-full bg-[#EA3A70] text-white font-bold text-lg mr-4">
                        2
                      </div>
                      <div className="flex items-center">
                        <InboxIcon className="h-6 w-6 text-[#EA3A70] mr-2" />
                        <h3 className="text-2xl font-bold text-[#1E1B3F]">
                          Intelligent Inbox
                        </h3>
                      </div>
                    </div>
                    <div className="bg-[#EA3A70]/10 text-[#EA3A70] px-3 py-1 rounded-full text-sm font-medium">
                      Revolutionizing Communication
                    </div>
                  </div>
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-8">
                    <div className="bg-white rounded-xl shadow-xl overflow-hidden border border-gray-200">
                      <div className="p-4 bg-[#1E1B3F] border-b border-indigo-500/30 flex justify-between items-center">
                        <div className="flex items-center">
                          <div className="bg-[#EA3A70] rounded-full p-1.5 mr-2">
                            <InboxIcon className="h-4 w-4 text-white" />
                          </div>
                          <h3 className="text-lg font-medium text-white">
                            Intelligent Inbox
                          </h3>
                        </div>
                        <div className="flex items-center">
                          <div className="h-2 w-2 rounded-full bg-green-400 mr-2"></div>
                          <span className="text-xs text-indigo-200">
                            3 New Items
                          </span>
                        </div>
                      </div>
                      <div className="p-6">
                        <div className="flex justify-between mb-4">
                          <div className="flex space-x-2">
                            <button className="bg-[#EA3A70] text-white px-3 py-1 rounded-md text-sm font-medium">
                              All
                            </button>
                            <button className="bg-gray-100 text-gray-700 px-3 py-1 rounded-md text-sm">
                              Tax
                            </button>
                            <button className="bg-gray-100 text-gray-700 px-3 py-1 rounded-md text-sm">
                              Legal
                            </button>
                            <button className="bg-gray-100 text-gray-700 px-3 py-1 rounded-md text-sm">
                              Corporate
                            </button>
                          </div>
                          <button className="text-gray-500">
                            <FilterIcon className="h-5 w-5" />
                          </button>
                        </div>
                        <div className="space-y-4">
                          {/* Stacked Channel Example */}
                          <div className="border border-gray-200 rounded-lg overflow-hidden">
                            <div className="bg-[#1E1B3F]/5 p-3 flex justify-between items-center">
                              <div className="flex items-center">
                                <PercentIcon className="h-5 w-5 text-[#EA3A70] mr-2" />
                                <span className="font-medium text-gray-800">
                                  VAT Filing - TechVision B.V.
                                </span>
                              </div>
                              <span className="text-xs bg-yellow-100 text-yellow-700 px-2 py-0.5 rounded-full">
                                Due in 10 days
                              </span>
                            </div>
                            <div className="divide-y divide-gray-100">
                              <div className="p-3 hover:bg-gray-50">
                                <div className="flex justify-between items-start mb-1">
                                  <div className="flex items-center">
                                    <MailIcon className="h-4 w-4 text-blue-500 mr-2" />
                                    <span className="text-sm font-medium text-gray-800">
                                      Tax Authority Notification
                                    </span>
                                  </div>
                                  <span className="text-xs text-gray-500">
                                    2 days ago
                                  </span>
                                </div>
                                <p className="text-xs text-gray-600 ml-6">
                                  Quarterly VAT filing reminder for Q2 2023
                                </p>
                              </div>
                              <div className="p-3 hover:bg-gray-50">
                                <div className="flex justify-between items-start mb-1">
                                  <div className="flex items-center">
                                    <FileSpreadsheetIcon className="h-4 w-4 text-green-500 mr-2" />
                                    <span className="text-sm font-medium text-gray-800">
                                      Q2 VAT Calculation
                                    </span>
                                  </div>
                                  <span className="text-xs text-gray-500">
                                    1 day ago
                                  </span>
                                </div>
                                <p className="text-xs text-gray-600 ml-6">
                                  Automated VAT calculation based on Q2
                                  transactions
                                </p>
                              </div>
                              <div className="p-3 hover:bg-gray-50 bg-blue-50/50">
                                <div className="flex justify-between items-start mb-1">
                                  <div className="flex items-center">
                                    <BrainCircuitIcon className="h-4 w-4 text-purple-500 mr-2" />
                                    <span className="text-sm font-medium text-gray-800">
                                      AI Recommendation
                                    </span>
                                  </div>
                                  <span className="text-xs text-gray-500">
                                    Just now
                                  </span>
                                </div>
                                <p className="text-xs text-gray-600 ml-6">
                                  Review suggested deductions before filing -
                                  potential savings identified
                                </p>
                              </div>
                            </div>
                            <div className="bg-gray-50 p-3 flex justify-between items-center">
                              <span className="text-xs text-gray-500">
                                3 items in this channel
                              </span>
                              <button className="text-xs bg-[#EA3A70] text-white px-2 py-1 rounded">
                                Process Now
                              </button>
                            </div>
                          </div>
                          {/* Another Stacked Channel */}
                          <div className="border border-gray-200 rounded-lg overflow-hidden">
                            <div className="bg-[#1E1B3F]/5 p-3 flex justify-between items-center">
                              <div className="flex items-center">
                                <UsersIcon className="h-5 w-5 text-[#EA3A70] mr-2" />
                                <span className="font-medium text-gray-800">
                                  Director Change - Global Ventures
                                </span>
                              </div>
                              <span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full">
                                In Progress
                              </span>
                            </div>
                            <div className="divide-y divide-gray-100">
                              <div className="p-3 hover:bg-gray-50">
                                <div className="flex justify-between items-start mb-1">
                                  <div className="flex items-center">
                                    <FileTextIcon className="h-4 w-4 text-blue-500 mr-2" />
                                    <span className="text-sm font-medium text-gray-800">
                                      Director Resignation Letter
                                    </span>
                                  </div>
                                  <span className="text-xs text-gray-500">
                                    5 days ago
                                  </span>
                                </div>
                                <p className="text-xs text-gray-600 ml-6">
                                  Formal resignation of Jane Smith as Director
                                </p>
                              </div>
                              <div className="p-3 hover:bg-gray-50">
                                <div className="flex justify-between items-start mb-1">
                                  <div className="flex items-center">
                                    <UserIcon className="h-4 w-4 text-orange-500 mr-2" />
                                    <span className="text-sm font-medium text-gray-800">
                                      New Director Documents
                                    </span>
                                  </div>
                                  <span className="text-xs text-gray-500">
                                    3 days ago
                                  </span>
                                </div>
                                <p className="text-xs text-gray-600 ml-6">
                                  KYC documentation for new director appointment
                                </p>
                              </div>
                              <div className="p-3 hover:bg-gray-50">
                                <div className="flex justify-between items-start mb-1">
                                  <div className="flex items-center">
                                    <ScrollTextIcon className="h-4 w-4 text-green-500 mr-2" />
                                    <span className="text-sm font-medium text-gray-800">
                                      Board Resolution
                                    </span>
                                  </div>
                                  <span className="text-xs text-gray-500">
                                    1 day ago
                                  </span>
                                </div>
                                <p className="text-xs text-gray-600 ml-6">
                                  Resolution approving director changes
                                </p>
                              </div>
                            </div>
                            <div className="bg-gray-50 p-3 flex justify-between items-center">
                              <span className="text-xs text-gray-500">
                                3 items in this channel
                              </span>
                              <button className="text-xs bg-[#EA3A70] text-white px-2 py-1 rounded">
                                Continue Process
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div>
                      <p className="text-gray-700 mb-6">
                        Unlike traditional email inboxes or document management
                        systems that organize content chronologically, our
                        Intelligent Inbox uses a proprietary "stacked channels"
                        approach that organizes communications and documents by
                        context and business process.
                      </p>
                      <div className="space-y-4">
                        <div className="flex items-start">
                          <CheckCircleIcon className="h-5 w-5 text-[#EA3A70] mr-3 flex-shrink-0 mt-0.5" />
                          <div>
                            <p className="text-gray-800 font-medium">
                              Contextual Understanding
                            </p>
                            <p className="text-gray-600 text-sm">
                              The system understands that multiple documents
                              relate to the same business process
                            </p>
                          </div>
                        </div>
                        <div className="flex items-start">
                          <CheckCircleIcon className="h-5 w-5 text-[#EA3A70] mr-3 flex-shrink-0 mt-0.5" />
                          <div>
                            <p className="text-gray-800 font-medium">
                              Process Tracking
                            </p>
                            <p className="text-gray-600 text-sm">
                              Complete visibility into multi-step processes
                              across time periods
                            </p>
                          </div>
                        </div>
                        <div className="flex items-start">
                          <CheckCircleIcon className="h-5 w-5 text-[#EA3A70] mr-3 flex-shrink-0 mt-0.5" />
                          <div>
                            <p className="text-gray-800 font-medium">
                              Comprehensive Analysis
                            </p>
                            <p className="text-gray-600 text-sm">
                              AI can analyze entire stacks, not just individual
                              documents
                            </p>
                          </div>
                        </div>
                        <div className="flex items-start">
                          <CheckCircleIcon className="h-5 w-5 text-[#EA3A70] mr-3 flex-shrink-0 mt-0.5" />
                          <div>
                            <p className="text-gray-800 font-medium">
                              Error Reduction
                            </p>
                            <p className="text-gray-600 text-sm">
                              Dramatically reduces the risk of missed documents
                              or requirements
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className="mt-8 p-4 bg-[#1E1B3F]/5 rounded-lg border border-[#1E1B3F]/10">
                        <div className="flex items-center mb-2">
                          <BrainCircuitIcon className="h-5 w-5 text-[#EA3A70] mr-2" />
                          <h4 className="text-lg font-medium text-[#1E1B3F]">
                            The Stacked Channel Advantage
                          </h4>
                        </div>
                        <p className="text-gray-700 text-sm">
                          Traditional email systems organize messages
                          chronologically, forcing you to manually connect
                          related items. Our stacked channels automatically
                          group related communications by business context,
                          maintaining their relationships regardless of when
                          they were received.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                {/* Step 3: Workflow Automation */}
                <div className="mb-20">
                  <div className="flex items-center justify-between mb-8">
                    <div className="flex items-center">
                      <div className="flex items-center justify-center w-10 h-10 rounded-full bg-[#EA3A70] text-white font-bold text-lg mr-4">
                        3
                      </div>
                      <div className="flex items-center">
                        <GanttChartIcon className="h-6 w-6 text-[#EA3A70] mr-2" />
                        <h3 className="text-2xl font-bold text-[#1E1B3F]">
                          Workflow Automation
                        </h3>
                      </div>
                    </div>
                    <div className="bg-[#EA3A70]/10 text-[#EA3A70] px-3 py-1 rounded-full text-sm font-medium">
                      Streamlining Global Operations
                    </div>
                  </div>
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-8">
                    <div>
                      <p className="text-gray-700 mb-6">
                        Our platform offers virtually boundless workflow
                        automation possibilities, with pre-configured solutions
                        for every aspect of global business operations. From
                        entity formation to tax compliance, our workflows
                        eliminate manual processes and ensure consistent
                        execution.
                      </p>
                      <div className="space-y-4">
                        <div className="flex items-start">
                          <CheckCircleIcon className="h-5 w-5 text-[#EA3A70] mr-3 flex-shrink-0 mt-0.5" />
                          <div>
                            <p className="text-gray-800 font-medium">
                              Extensive Workflow Library
                            </p>
                            <p className="text-gray-600 text-sm">
                              Over 100 pre-configured workflows for common
                              business processes
                            </p>
                          </div>
                        </div>
                        <div className="flex items-start">
                          <CheckCircleIcon className="h-5 w-5 text-[#EA3A70] mr-3 flex-shrink-0 mt-0.5" />
                          <div>
                            <p className="text-gray-800 font-medium">
                              Visual Workflow Builder
                            </p>
                            <p className="text-gray-600 text-sm">
                              Create custom workflows with an intuitive
                              drag-and-drop interface
                            </p>
                          </div>
                        </div>
                        <div className="flex items-start">
                          <CheckCircleIcon className="h-5 w-5 text-[#EA3A70] mr-3 flex-shrink-0 mt-0.5" />
                          <div>
                            <p className="text-gray-800 font-medium">
                              Conditional Logic
                            </p>
                            <p className="text-gray-600 text-sm">
                              Sophisticated branching logic for complex business
                              rules
                            </p>
                          </div>
                        </div>
                        <div className="flex items-start">
                          <CheckCircleIcon className="h-5 w-5 text-[#EA3A70] mr-3 flex-shrink-0 mt-0.5" />
                          <div>
                            <p className="text-gray-800 font-medium">
                              Continuous Improvement
                            </p>
                            <p className="text-gray-600 text-sm">
                              AI-driven insights identify bottlenecks and
                              suggest optimizations
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className="mt-8 grid grid-cols-2 gap-4">
                        <div className="bg-white rounded-lg p-4 border border-gray-200 shadow-sm">
                          <div className="flex items-center mb-3">
                            <BuildingIcon className="h-5 w-5 text-[#EA3A70] mr-2" />
                            <h5 className="font-medium text-[#1E1B3F]">
                              Entity Formation
                            </h5>
                          </div>
                          <p className="text-sm text-gray-600 mb-2">
                            Complete end-to-end company formation process
                          </p>
                          <div className="text-xs text-gray-500">
                            60+ jurisdictions supported
                          </div>
                        </div>
                        <div className="bg-white rounded-lg p-4 border border-gray-200 shadow-sm">
                          <div className="flex items-center mb-3">
                            <PercentIcon className="h-5 w-5 text-[#EA3A70] mr-2" />
                            <h5 className="font-medium text-[#1E1B3F]">
                              Tax Compliance
                            </h5>
                          </div>
                          <p className="text-sm text-gray-600 mb-2">
                            Automated tax filing and compliance management
                          </p>
                          <div className="text-xs text-gray-500">
                            All major tax types covered
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="bg-white rounded-xl shadow-xl overflow-hidden border border-gray-200">
                      <div className="p-4 bg-[#1E1B3F] border-b border-indigo-500/30 flex justify-between items-center">
                        <div className="flex items-center">
                          <div className="bg-[#EA3A70] rounded-full p-1.5 mr-2">
                            <GanttChartIcon className="h-4 w-4 text-white" />
                          </div>
                          <h3 className="text-lg font-medium text-white">
                            Entity Formation Workflow
                          </h3>
                        </div>
                        <div className="flex items-center">
                          <div className="h-2 w-2 rounded-full bg-green-400 mr-2"></div>
                          <span className="text-xs text-indigo-200">
                            Step 2 of 5
                          </span>
                        </div>
                      </div>
                      <div className="p-6">
                        <div className="mb-6">
                          <div className="flex justify-between mb-4">
                            <h4 className="text-[#1E1B3F] font-medium">
                              Company Details
                            </h4>
                            <div className="flex items-center text-xs text-green-600">
                              <CheckIcon className="h-3 w-3 mr-1" />
                              <span>Auto-saved</span>
                            </div>
                          </div>
                          <div className="space-y-4">
                            <div>
                              <label className="block text-sm font-medium text-gray-600 mb-1">
                                Proposed Company Name
                              </label>
                              <div className="relative">
                                <input type="text" className="w-full bg-gray-50 border border-gray-300 rounded-lg px-4 py-2 text-gray-800" value="TechVision Solutions B.V." />
                                <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                                  <div className="flex items-center text-xs text-green-600">
                                    <CheckIcon className="h-3 w-3 mr-1" />
                                    <span>Available</span>
                                  </div>
                                </div>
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
                                Business Activities
                              </label>
                              <textarea className="w-full bg-gray-50 border border-gray-300 rounded-lg px-4 py-2 text-gray-800 h-20" placeholder="Describe your company's main business activities..." defaultValue="Software development and IT consulting services"></textarea>
                            </div>
                          </div>
                        </div>
                        <div className="bg-gray-50 rounded-lg p-4 border border-gray-200 mb-6">
                          <h5 className="font-medium text-[#1E1B3F] mb-3">
                            AI Insights
                          </h5>
                          <div className="space-y-3">
                            <div className="flex items-start">
                              <BrainCircuitIcon className="h-4 w-4 text-[#EA3A70] mr-2 flex-shrink-0 mt-1" />
                              <div>
                                <p className="text-sm text-gray-800">
                                  Based on your business activities, you may
                                  qualify for the Dutch innovation box tax
                                  regime.
                                </p>
                              </div>
                            </div>
                            <div className="flex items-start">
                              <BrainCircuitIcon className="h-4 w-4 text-[#EA3A70] mr-2 flex-shrink-0 mt-1" />
                              <div>
                                <p className="text-sm text-gray-800">
                                  Consider adding "holding activities" to your
                                  business description for greater flexibility.
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="flex justify-between">
                          <button className="bg-gray-100 text-gray-700 text-sm px-4 py-2 rounded-md border border-gray-300">
                            Previous: Basic Info
                          </button>
                          <button className="bg-[#EA3A70] text-white text-sm px-4 py-2 rounded-md">
                            Next: Directors
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                {/* Step 4: AI Corporate Agent */}
                <div>
                  <div className="flex items-center justify-between mb-8">
                    <div className="flex items-center">
                      <div className="flex items-center justify-center w-10 h-10 rounded-full bg-[#EA3A70] text-white font-bold text-lg mr-4">
                        4
                      </div>
                      <div className="flex items-center">
                        <BrainCircuitIcon className="h-6 w-6 text-[#EA3A70] mr-2" />
                        <h3 className="text-2xl font-bold text-[#1E1B3F]">
                          AI Corporate Agent
                        </h3>
                      </div>
                    </div>
                    <div className="bg-[#EA3A70]/10 text-[#EA3A70] px-3 py-1 rounded-full text-sm font-medium">
                      Beyond General AI
                    </div>
                  </div>
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    <div className="bg-white rounded-xl shadow-xl overflow-hidden border border-gray-200">
                      <div className="p-4 bg-[#1E1B3F] border-b border-indigo-500/30 flex justify-between items-center">
                        <div className="flex items-center">
                          <div className="bg-[#EA3A70] rounded-full p-1.5 mr-2">
                            <BrainCircuitIcon className="h-4 w-4 text-white" />
                          </div>
                          <h3 className="text-lg font-medium text-white">
                            AI Corporate Agent
                          </h3>
                        </div>
                        <div className="flex items-center">
                          <div className="h-2 w-2 rounded-full bg-green-400 mr-2"></div>
                          <span className="text-xs text-indigo-200">
                            Online
                          </span>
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
                                  Good morning! I've analyzed your upcoming
                                  compliance calendar and have a few important
                                  updates for you.
                                </p>
                              </div>
                            </div>
                            <div className="flex items-start justify-end">
                              <div className="bg-[#EA3A70]/10 rounded-lg p-3 max-w-xs">
                                <p className="text-sm text-gray-800">
                                  What's the most urgent item I need to address
                                  today?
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
                                  The VAT filing for TechVision B.V. is due in
                                  10 days. I've already prepared the draft
                                  filing based on Q2 transactions, but I noticed
                                  some potential deductions you may have missed.
                                </p>
                                <p className="text-sm text-gray-800 mt-2">
                                  Would you like me to show you the analysis?
                                </p>
                              </div>
                            </div>
                            <div className="flex items-start justify-end">
                              <div className="bg-[#EA3A70]/10 rounded-lg p-3 max-w-xs">
                                <p className="text-sm text-gray-800">
                                  Yes, please show me the analysis.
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
                                  Here's my analysis of potential additional VAT
                                  deductions:
                                </p>
                                <ul className="text-sm text-gray-800 list-disc ml-4 mt-2 space-y-1">
                                  <li>
                                    Software subscription invoices from March
                                    (€450 VAT)
                                  </li>
                                  <li>Office equipment purchases (€280 VAT)</li>
                                  <li>Business travel expenses (€175 VAT)</li>
                                </ul>
                                <p className="text-sm text-gray-800 mt-2">
                                  Total additional deductions: €905. Would you
                                  like me to update the draft filing with these
                                  items?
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
                    <div>
                      <p className="text-gray-700 mb-6">
                        Unlike general-purpose AI assistants, our AI Corporate
                        Agent is specifically designed for international
                        business management, with specialized knowledge of
                        regulatory requirements, business processes, and
                        multi-jurisdictional compliance.
                      </p>
                      <div className="space-y-4">
                        <div className="flex items-start">
                          <CheckCircleIcon className="h-5 w-5 text-[#EA3A70] mr-3 flex-shrink-0 mt-0.5" />
                          <div>
                            <p className="text-gray-800 font-medium">
                              Domain Expertise
                            </p>
                            <p className="text-gray-600 text-sm">
                              Deep knowledge of international business
                              regulations and compliance requirements
                            </p>
                          </div>
                        </div>
                        <div className="flex items-start">
                          <CheckCircleIcon className="h-5 w-5 text-[#EA3A70] mr-3 flex-shrink-0 mt-0.5" />
                          <div>
                            <p className="text-gray-800 font-medium">
                              Multi-document Analysis
                            </p>
                            <p className="text-gray-600 text-sm">
                              Analyzes entire document stacks, not just
                              individual files
                            </p>
                          </div>
                        </div>
                        <div className="flex items-start">
                          <CheckCircleIcon className="h-5 w-5 text-[#EA3A70] mr-3 flex-shrink-0 mt-0.5" />
                          <div>
                            <p className="text-gray-800 font-medium">
                              Proactive Monitoring
                            </p>
                            <p className="text-gray-600 text-sm">
                              Identifies issues before they become problems
                            </p>
                          </div>
                        </div>
                        <div className="flex items-start">
                          <CheckCircleIcon className="h-5 w-5 text-[#EA3A70] mr-3 flex-shrink-0 mt-0.5" />
                          <div>
                            <p className="text-gray-800 font-medium">
                              Context Awareness
                            </p>
                            <p className="text-gray-600 text-sm">
                              Understands your specific business situation and
                              history
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className="mt-8 bg-[#1E1B3F] rounded-lg p-6 text-white">
                        <h4 className="text-xl font-bold mb-4">
                          Beyond General AI
                        </h4>
                        <div className="space-y-4">
                          <div className="flex items-start">
                            <div className="p-2 bg-[#EA3A70]/20 rounded-full mr-3 flex-shrink-0 mt-0.5">
                              <CheckIcon className="h-4 w-4 text-[#EA3A70]" />
                            </div>
                            <div>
                              <p className="font-medium text-white">
                                Specialized Training
                              </p>
                              <p className="text-indigo-200/80 text-sm">
                                Trained specifically on business regulations and
                                documents
                              </p>
                            </div>
                          </div>
                          <div className="flex items-start">
                            <div className="p-2 bg-[#EA3A70]/20 rounded-full mr-3 flex-shrink-0 mt-0.5">
                              <CheckIcon className="h-4 w-4 text-[#EA3A70]" />
                            </div>
                            <div>
                              <p className="font-medium text-white">
                                Full Context Access
                              </p>
                              <p className="text-indigo-200/80 text-sm">
                                Works with your complete business history
                              </p>
                            </div>
                          </div>
                          <div className="flex items-start">
                            <div className="p-2 bg-[#EA3A70]/20 rounded-full mr-3 flex-shrink-0 mt-0.5">
                              <CheckIcon className="h-4 w-4 text-[#EA3A70]" />
                            </div>
                            <div>
                              <p className="font-medium text-white">
                                Action Integration
                              </p>
                              <p className="text-indigo-200/80 text-sm">
                                Directly integrated with business workflows
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* Results Section - Dark Background */}
            <div className="py-20 px-8 md:px-16 lg:px-24 bg-gradient-to-br from-[#1E1B3F] to-[#0A0826] text-white">
              <div className="max-w-6xl mx-auto">
                <h2 className="text-4xl font-bold mb-12 text-center">
                  Transformative Results for Global Businesses
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8 border border-white/20 text-center">
                    <div className="text-5xl font-bold mb-2">70%</div>
                    <div className="text-[#EA3A70] font-medium text-xl mb-4">
                      Time Savings
                    </div>
                    <p className="text-indigo-200/90">
                      Reduction in administrative work through automation and
                      integration
                    </p>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8 border border-white/20 text-center">
                    <div className="text-5xl font-bold mb-2">40-60%</div>
                    <div className="text-[#EA3A70] font-medium text-xl mb-4">
                      Cost Reduction
                    </div>
                    <p className="text-indigo-200/90">
                      Lower costs compared to traditional service providers
                    </p>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8 border border-white/20 text-center">
                    <div className="text-5xl font-bold mb-2">75%</div>
                    <div className="text-[#EA3A70] font-medium text-xl mb-4">
                      Faster Expansion
                    </div>
                    <p className="text-indigo-200/90">
                      Reduce time-to-market with streamlined processes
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
            {/* Service Plans */}
            <div className="py-20 px-8 md:px-16 lg:px-24 bg-white">
              <div className="max-w-6xl mx-auto">
                <h2 className="text-4xl font-bold text-[#1E1B3F] mb-6 text-center">
                  Service Plans
                </h2>
                <p className="text-xl text-gray-700 mb-12 text-center max-w-3xl mx-auto">
                  Choose the plan that best fits your global business needs
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
                  {/* Free Plan */}
                  <div className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden">
                    <div className="p-6 border-b border-gray-100">
                      <h3 className="text-xl font-bold text-[#1E1B3F] mb-2">
                        Free Plan
                      </h3>
                      <div className="flex items-baseline">
                        <span className="text-3xl font-bold text-[#1E1B3F]">
                          €0
                        </span>
                        <span className="text-gray-500 ml-1">/month</span>
                      </div>
                      <p className="text-gray-600 mt-2">
                        Basic access for startups and small businesses
                      </p>
                    </div>
                    <div className="p-6">
                      <ul className="space-y-3">
                        <li className="flex items-start">
                          <CheckCircleIcon className="h-5 w-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                          <span className="text-gray-700">
                            Virtual office address in the EU
                          </span>
                        </li>
                        <li className="flex items-start">
                          <CheckCircleIcon className="h-5 w-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                          <span className="text-gray-700">
                            Dedicated phone number
                          </span>
                        </li>
                        <li className="flex items-start">
                          <CheckCircleIcon className="h-5 w-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                          <span className="text-gray-700">
                            25 credits for additional services
                          </span>
                        </li>
                        <li className="flex items-start">
                          <CheckCircleIcon className="h-5 w-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                          <span className="text-gray-700">
                            Market Entry Roadmap/Strategy
                          </span>
                        </li>
                        <li className="flex items-start">
                          <CheckCircleIcon className="h-5 w-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                          <span className="text-gray-700">
                            Access to basic AI-powered tools
                          </span>
                        </li>
                      </ul>
                      <button className="w-full bg-gray-100 text-gray-800 mt-6 py-2 rounded-lg border border-gray-300 font-medium">
                        Get Started
                      </button>
                    </div>
                  </div>
                  {/* eBranch Plan */}
                  <div className="bg-white rounded-xl shadow-lg border border-[#EA3A70] overflow-hidden relative">
                    <div className="absolute top-0 right-0 bg-[#EA3A70] text-white text-xs font-bold px-3 py-1 rounded-bl-lg">
                      MOST POPULAR
                    </div>
                    <div className="p-6 border-b border-gray-100">
                      <h3 className="text-xl font-bold text-[#1E1B3F] mb-2">
                        eBranch
                      </h3>
                      <div className="flex items-baseline">
                        <span className="text-3xl font-bold text-[#1E1B3F]">
                          €1,495
                        </span>
                        <span className="text-gray-500 ml-1">/year</span>
                      </div>
                      <p className="text-gray-600 mt-2">
                        Complete solution for international expansion
                      </p>
                    </div>
                    <div className="p-6">
                      <ul className="space-y-3">
                        <li className="flex items-start">
                          <CheckCircleIcon className="h-5 w-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                          <span className="text-gray-700">
                            All Free plan features
                          </span>
                        </li>
                        <li className="flex items-start">
                          <CheckCircleIcon className="h-5 w-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                          <span className="text-gray-700">
                            Core Bookkeeping Portal
                          </span>
                        </li>
                        <li className="flex items-start">
                          <CheckCircleIcon className="h-5 w-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                          <span className="text-gray-700">
                            Branch Office Registration
                          </span>
                        </li>
                        <li className="flex items-start">
                          <CheckCircleIcon className="h-5 w-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                          <span className="text-gray-700">
                            VAT and EORI Number Application
                          </span>
                        </li>
                        <li className="flex items-start">
                          <CheckCircleIcon className="h-5 w-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                          <span className="text-gray-700">
                            Quarterly VAT Analysis
                          </span>
                        </li>
                        <li className="flex items-start">
                          <CheckCircleIcon className="h-5 w-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                          <span className="text-gray-700">
                            Annual Corporate Analysis
                          </span>
                        </li>
                        <li className="flex items-start">
                          <CheckCircleIcon className="h-5 w-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                          <span className="text-gray-700">
                            AI-powered Corporate Agent
                          </span>
                        </li>
                      </ul>
                      <button className="w-full bg-[#EA3A70] text-white mt-6 py-2 rounded-lg font-medium">
                        Get Started
                      </button>
                    </div>
                  </div>
                  {/* Enterprise Plan */}
                  <div className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden">
                    <div className="p-6 border-b border-gray-100">
                      <h3 className="text-xl font-bold text-[#1E1B3F] mb-2">
                        Enterprise
                      </h3>
                      <div className="flex items-baseline">
                        <span className="text-3xl font-bold text-[#1E1B3F]">
                          Custom
                        </span>
                      </div>
                      <p className="text-gray-600 mt-2">
                        Tailored solutions for complex global operations
                      </p>
                    </div>
                    <div className="p-6">
                      <ul className="space-y-3">
                        <li className="flex items-start">
                          <CheckCircleIcon className="h-5 w-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                          <span className="text-gray-700">
                            All eBranch features
                          </span>
                        </li>
                        <li className="flex items-start">
                          <CheckCircleIcon className="h-5 w-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                          <span className="text-gray-700">
                            Customized AI solutions
                          </span>
                        </li>
                        <li className="flex items-start">
                          <CheckCircleIcon className="h-5 w-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                          <span className="text-gray-700">
                            Dedicated account manager
                          </span>
                        </li>
                        <li className="flex items-start">
                          <CheckCircleIcon className="h-5 w-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                          <span className="text-gray-700">
                            Priority support
                          </span>
                        </li>
                        <li className="flex items-start">
                          <CheckCircleIcon className="h-5 w-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                          <span className="text-gray-700">
                            Flexible add-ons
                          </span>
                        </li>
                      </ul>
                      <button className="w-full bg-[#1E1B3F] text-white mt-6 py-2 rounded-lg font-medium">
                        Contact Sales
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* CTA Section */}
            <div className="py-20 px-8 md:px-16 lg:px-24 bg-gradient-to-br from-[#1E1B3F] to-[#0A0826] text-white">
              <div className="max-w-6xl mx-auto text-center">
                <h2 className="text-4xl font-bold mb-6">
                  Ready to revolutionize your global business operations?
                </h2>
                <p className="text-xl text-indigo-200/80 mb-8 max-w-3xl mx-auto">
                  Join forward-thinking entrepreneurs who are saving time and
                  money while expanding globally with our integrated platform.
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
                    <span className="text-indigo-200">
                      info@houseofcompanies.com
                    </span>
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
                  <BuildingIcon className="h-16 w-16 text-[#EA3A70]" />
                </div>
                <h2 className="text-4xl font-light mb-6 text-indigo-200">
                  Democratizing Global Business Expansion
                </h2>
                <p className="text-xl text-indigo-200/60 max-w-lg mx-auto">
                  House of Companies - The Future of International Business
                  Management
                </p>
              </div>
              <div className="absolute bottom-8 left-0 w-full text-center">
                <p className="text-indigo-200/60 text-sm">
                  © {new Date().getFullYear()} House of Companies. All rights
                  reserved.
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
    </AppLayout>;
}
function FilterIcon(props) {
  return <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
    </svg>;
}