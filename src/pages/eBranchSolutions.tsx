import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRightIcon, BrainCircuitIcon, CheckCircleIcon, ClipboardCheckIcon, FileTextIcon, GlobeIcon, LayoutDashboardIcon, ShieldIcon, UserCheckIcon } from 'lucide-react';
export function eBranchSolutions() {
  const [activeTab, setActiveTab] = useState('kyc');
  return <div className="min-h-screen bg-[#0A0826] text-white">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-b from-[#1E1B3F] to-[#0A0826] py-16">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-1.2.1&auto=format&fit=crop&w=1600&q=80')] opacity-10 bg-cover bg-center mix-blend-overlay"></div>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-white mb-4">
              Comprehensive Solutions for Corporate Service Providers
            </h1>
            <p className="text-xl text-indigo-200/80 max-w-3xl mx-auto mb-8">
              Our integrated platform provides all the tools you need to
              streamline your operations and delight your clients.
            </p>
          </div>
        </div>
      </div>
      {/* Tab Navigation */}
      <div className="border-b border-indigo-500/30">
        <div className="max-w-7xl mx-auto px-4">
          <nav className="flex space-x-8 overflow-x-auto pb-px">
            <button onClick={() => setActiveTab('kyc')} className={`py-4 px-1 border-b-2 font-medium text-sm flex items-center whitespace-nowrap ${activeTab === 'kyc' ? 'border-[#EA3A70] text-[#EA3A70]' : 'border-transparent text-indigo-300 hover:text-indigo-100 hover:border-indigo-500'}`}>
              <ShieldIcon className="h-5 w-5 mr-2" />
              KYC & Compliance
            </button>
            <button onClick={() => setActiveTab('document')} className={`py-4 px-1 border-b-2 font-medium text-sm flex items-center whitespace-nowrap ${activeTab === 'document' ? 'border-[#EA3A70] text-[#EA3A70]' : 'border-transparent text-indigo-300 hover:text-indigo-100 hover:border-indigo-500'}`}>
              <FileTextIcon className="h-5 w-5 mr-2" />
              Document & Workflow
            </button>
            <button onClick={() => setActiveTab('support')} className={`py-4 px-1 border-b-2 font-medium text-sm flex items-center whitespace-nowrap ${activeTab === 'support' ? 'border-[#EA3A70] text-[#EA3A70]' : 'border-transparent text-indigo-300 hover:text-indigo-100 hover:border-indigo-500'}`}>
              <BrainCircuitIcon className="h-5 w-5 mr-2" />
              Support Ecosystem
            </button>
            <button onClick={() => setActiveTab('reporting')} className={`py-4 px-1 border-b-2 font-medium text-sm flex items-center whitespace-nowrap ${activeTab === 'reporting' ? 'border-[#EA3A70] text-[#EA3A70]' : 'border-transparent text-indigo-300 hover:text-indigo-100 hover:border-indigo-500'}`}>
              <LayoutDashboardIcon className="h-5 w-5 mr-2" />
              Reporting & Analytics
            </button>
          </nav>
        </div>
      </div>
      {/* Tab Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {activeTab === 'kyc' && <div className="animate-fadeIn">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
              <div>
                <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
                  <ShieldIcon className="h-8 w-8 text-[#EA3A70] mr-3" />
                  KYC & Compliance Management
                </h2>
                <p className="text-indigo-200/80 mb-6">
                  Our comprehensive KYC and compliance solution automates the
                  entire process from initial onboarding to ongoing monitoring,
                  ensuring regulatory compliance while reducing manual workload.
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
            <div className="text-center">
              <Link to="/demo" className="px-6 py-3 bg-[#EA3A70] text-white rounded-lg hover:bg-[#EA3A70]/90 transition-colors inline-flex items-center">
                Request a KYC Solution Demo
                <ArrowRightIcon className="h-5 w-5 ml-2" />
              </Link>
            </div>
          </div>}
        {activeTab === 'document' && <div className="animate-fadeIn">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
              <div>
                <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
                  <FileTextIcon className="h-8 w-8 text-[#EA3A70] mr-3" />
                  Document & Workflow Management
                </h2>
                <p className="text-indigo-200/80 mb-6">
                  Our document management system streamlines the creation,
                  processing, and storage of all client-related documentation,
                  with intelligent workflows and automation.
                </p>
                <ul className="space-y-4 mb-8">
                  <li className="flex items-start">
                    <CheckCircleIcon className="h-6 w-6 text-[#EA3A70] mr-2 flex-shrink-0" />
                    <span className="text-indigo-100">
                      <strong className="font-medium">
                        Agreement Generation:
                      </strong>{' '}
                      Automated creation of customized client agreements and
                      contracts
                    </span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircleIcon className="h-6 w-6 text-[#EA3A70] mr-2 flex-shrink-0" />
                    <span className="text-indigo-100">
                      <strong className="font-medium">
                        Template Adaptation:
                      </strong>{' '}
                      Easily customize document templates with your branding
                    </span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircleIcon className="h-6 w-6 text-[#EA3A70] mr-2 flex-shrink-0" />
                    <span className="text-indigo-100">
                      <strong className="font-medium">
                        Signature Collection:
                      </strong>{' '}
                      Secure electronic signature capabilities for all documents
                    </span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircleIcon className="h-6 w-6 text-[#EA3A70] mr-2 flex-shrink-0" />
                    <span className="text-indigo-100">
                      <strong className="font-medium">
                        Document Verification:
                      </strong>{' '}
                      AI-powered validation of passports and official documents
                    </span>
                  </li>
                </ul>
              </div>
              <div className="relative rounded-xl overflow-hidden border border-indigo-500/30 bg-indigo-900/20 backdrop-blur-sm">
                <img src="https://images.unsplash.com/photo-1507925921958-8a62f3d1a50d?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80" alt="Document Management System" className="w-full" />
              </div>
            </div>
            <div className="text-center">
              <Link to="/demo" className="px-6 py-3 bg-[#EA3A70] text-white rounded-lg hover:bg-[#EA3A70]/90 transition-colors inline-flex items-center">
                Request a Document Solution Demo
                <ArrowRightIcon className="h-5 w-5 ml-2" />
              </Link>
            </div>
          </div>}
        {activeTab === 'support' && <div className="animate-fadeIn">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
              <div>
                <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
                  <BrainCircuitIcon className="h-8 w-8 text-[#EA3A70] mr-3" />
                  Advanced Support Ecosystem
                </h2>
                <p className="text-indigo-200/80 mb-6">
                  Our AI-powered support ecosystem provides comprehensive
                  assistance to both your team and your clients, ensuring
                  consistent service quality.
                </p>
                <ul className="space-y-4 mb-8">
                  <li className="flex items-start">
                    <CheckCircleIcon className="h-6 w-6 text-[#EA3A70] mr-2 flex-shrink-0" />
                    <span className="text-indigo-100">
                      <strong className="font-medium">
                        First-Tier Support:
                      </strong>{' '}
                      Dedicated support team handling routine client inquiries
                    </span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircleIcon className="h-6 w-6 text-[#EA3A70] mr-2 flex-shrink-0" />
                    <span className="text-indigo-100">
                      <strong className="font-medium">AI Chat Widget:</strong>{' '}
                      Intelligent chatbot that resolves common questions
                      instantly
                    </span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircleIcon className="h-6 w-6 text-[#EA3A70] mr-2 flex-shrink-0" />
                    <span className="text-indigo-100">
                      <strong className="font-medium">Email Automation:</strong>{' '}
                      AI-generated responses to standard email inquiries
                    </span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircleIcon className="h-6 w-6 text-[#EA3A70] mr-2 flex-shrink-0" />
                    <span className="text-indigo-100">
                      <strong className="font-medium">Knowledge Base:</strong>{' '}
                      Comprehensive resource library for self-service support
                    </span>
                  </li>
                </ul>
              </div>
              <div className="relative rounded-xl overflow-hidden border border-indigo-500/30 bg-indigo-900/20 backdrop-blur-sm">
                <img src="https://images.unsplash.com/photo-1573164713988-8665fc963095?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80" alt="Support Ecosystem Dashboard" className="w-full" />
              </div>
            </div>
            <div className="text-center">
              <Link to="/demo" className="px-6 py-3 bg-[#EA3A70] text-white rounded-lg hover:bg-[#EA3A70]/90 transition-colors inline-flex items-center">
                Request a Support Solution Demo
                <ArrowRightIcon className="h-5 w-5 ml-2" />
              </Link>
            </div>
          </div>}
        {activeTab === 'reporting' && <div className="animate-fadeIn">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
              <div>
                <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
                  <LayoutDashboardIcon className="h-8 w-8 text-[#EA3A70] mr-3" />
                  Reporting & Analytics
                </h2>
                <p className="text-indigo-200/80 mb-6">
                  Gain valuable insights into your operations with comprehensive
                  reporting and analytics tools that help you optimize
                  performance and identify opportunities.
                </p>
                <ul className="space-y-4 mb-8">
                  <li className="flex items-start">
                    <CheckCircleIcon className="h-6 w-6 text-[#EA3A70] mr-2 flex-shrink-0" />
                    <span className="text-indigo-100">
                      <strong className="font-medium">
                        Performance Dashboards:
                      </strong>{' '}
                      Real-time visibility into key operational metrics
                    </span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircleIcon className="h-6 w-6 text-[#EA3A70] mr-2 flex-shrink-0" />
                    <span className="text-indigo-100">
                      <strong className="font-medium">Client Insights:</strong>{' '}
                      Detailed analytics on client engagement and satisfaction
                    </span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircleIcon className="h-6 w-6 text-[#EA3A70] mr-2 flex-shrink-0" />
                    <span className="text-indigo-100">
                      <strong className="font-medium">
                        Compliance Reporting:
                      </strong>{' '}
                      Automated generation of regulatory compliance reports
                    </span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircleIcon className="h-6 w-6 text-[#EA3A70] mr-2 flex-shrink-0" />
                    <span className="text-indigo-100">
                      <strong className="font-medium">
                        Custom Report Builder:
                      </strong>{' '}
                      Create tailored reports for specific business needs
                    </span>
                  </li>
                </ul>
              </div>
              <div className="relative rounded-xl overflow-hidden border border-indigo-500/30 bg-indigo-900/20 backdrop-blur-sm">
                <img src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80" alt="Analytics Dashboard" className="w-full" />
              </div>
            </div>
            <div className="text-center">
              <Link to="/demo" className="px-6 py-3 bg-[#EA3A70] text-white rounded-lg hover:bg-[#EA3A70]/90 transition-colors inline-flex items-center">
                Request a Reporting Solution Demo
                <ArrowRightIcon className="h-5 w-5 ml-2" />
              </Link>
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
                Our platform provides all the tools you need to transform your
                corporate service operations. Schedule a personalized demo to
                see how eBranch can work for your specific business needs.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/demo" className="px-6 py-3 bg-[#EA3A70] text-white rounded-lg hover:bg-[#EA3A70]/90 transition-colors flex items-center">
                  Schedule a Demo
                  <ArrowRightIcon className="h-5 w-5 ml-2" />
                </Link>
                <Link to="/pricing" className="px-6 py-3 bg-indigo-900/50 text-white rounded-lg border border-indigo-500/30 hover:bg-indigo-800/50 transition-colors">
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
    </div>;
}