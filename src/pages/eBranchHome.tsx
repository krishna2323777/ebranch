import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRightIcon, BrainCircuitIcon, BuildingIcon, CheckCircleIcon, DatabaseIcon, GlobeIcon, HeadphonesIcon, PlayCircleIcon, ShieldIcon } from 'lucide-react';
export function eBranchHome() {
  return <div className="min-h-screen bg-[#0A0826] text-white">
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
                Transform Your Back-Office Operations
              </h1>
              <p className="text-xl text-indigo-200/80 mb-8">
                The comprehensive outsourcing solution designed exclusively for
                Corporate Service Providers with embedded infrastructure.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/demo" className="px-6 py-3 bg-[#EA3A70] text-white rounded-lg hover:bg-[#EA3A70]/90 transition-colors flex items-center">
                  Schedule a Demo
                  <ArrowRightIcon className="h-5 w-5 ml-2" />
                </Link>
                <Link to="/solutions" className="px-6 py-3 bg-indigo-900/50 text-white rounded-lg border border-indigo-500/30 hover:bg-indigo-800/50 transition-colors">
                  Explore Solutions
                </Link>
              </div>
            </div>
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-indigo-500/30 bg-indigo-900/20 backdrop-blur-sm">
              <div className="aspect-video w-full">
                <iframe className="absolute inset-0 w-full h-full" src="https://www.youtube.com/embed/dQw4w9WgXcQ" title="eBranch: Transforming CSP Operations" frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen></iframe>
              </div>
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#0A0826] to-transparent py-4 px-6">
                <p className="text-white text-sm font-medium">
                  See how eBranch transforms CSP operations in 60 seconds
                </p>
              </div>
            </div>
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
              Direct Infrastructure Integration
            </h3>
            <p className="text-indigo-200/70">
              Seamlessly connect with your CRM systems, email clients, and
              existing workflows without disruption.
            </p>
          </div>
          <div className="bg-[#1E1B3F]/70 backdrop-blur-sm rounded-xl p-6 border border-indigo-500/30 hover:border-[#EA3A70]/50 transition-all">
            <div className="p-3 bg-indigo-900/50 rounded-lg w-fit mb-4">
              <ShieldIcon className="h-8 w-8 text-[#EA3A70]" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">
              Comprehensive Service Suite
            </h3>
            <p className="text-indigo-200/70">
              From KYC management to document workflows and compliance
              monitoring—all in one platform.
            </p>
          </div>
          <div className="bg-[#1E1B3F]/70 backdrop-blur-sm rounded-xl p-6 border border-indigo-500/30 hover:border-[#EA3A70]/50 transition-all">
            <div className="p-3 bg-indigo-900/50 rounded-lg w-fit mb-4">
              <HeadphonesIcon className="h-8 w-8 text-[#EA3A70]" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">
              Advanced Support Ecosystem
            </h3>
            <p className="text-indigo-200/70">
              AI-powered support tools, dedicated account managers, and
              comprehensive knowledge resources.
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
              processes with our automated solutions.
            </p>
          </div>
        </div>
      </div>
      {/* Integration Showcase */}
      <div className="bg-[#1E1B3F]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-white mb-6">
                Seamless Integration With Your Existing Systems
              </h2>
              <p className="text-indigo-200/80 mb-6">
                eBranch goes beyond traditional outsourcing, offering an
                integrated solution that seamlessly embeds into your existing
                infrastructure.
              </p>
              <ul className="space-y-4">
                <li className="flex items-start">
                  <CheckCircleIcon className="h-6 w-6 text-[#EA3A70] mr-2 flex-shrink-0" />
                  <span className="text-indigo-100">
                    <strong className="font-medium">CRM Systems:</strong>{' '}
                    Bidirectional data synchronization with leading CRM
                    platforms
                  </span>
                </li>
                <li className="flex items-start">
                  <CheckCircleIcon className="h-6 w-6 text-[#EA3A70] mr-2 flex-shrink-0" />
                  <span className="text-indigo-100">
                    <strong className="font-medium">Email Clients:</strong>{' '}
                    Automated correspondence and template management
                  </span>
                </li>
                <li className="flex items-start">
                  <CheckCircleIcon className="h-6 w-6 text-[#EA3A70] mr-2 flex-shrink-0" />
                  <span className="text-indigo-100">
                    <strong className="font-medium">Social Media:</strong>{' '}
                    Integrated marketing and client communication channels
                  </span>
                </li>
                <li className="flex items-start">
                  <CheckCircleIcon className="h-6 w-6 text-[#EA3A70] mr-2 flex-shrink-0" />
                  <span className="text-indigo-100">
                    <strong className="font-medium">Existing Workflows:</strong>{' '}
                    Maintain your processes while enhancing efficiency
                  </span>
                </li>
              </ul>
              <div className="mt-8">
                <Link to="/technology" className="inline-flex items-center text-[#EA3A70] font-medium hover:underline">
                  Learn more about our integration capabilities
                  <ArrowRightIcon className="h-4 w-4 ml-2" />
                </Link>
              </div>
            </div>
            <div className="relative">
              <div className="rounded-xl overflow-hidden border border-indigo-500/30 bg-indigo-900/20 backdrop-blur-sm p-8">
                <img src="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80" alt="eBranch Integration" className="w-full rounded-lg" />
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Metrics Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-white mb-4">
            Delivering Measurable Results
          </h2>
          <p className="text-xl text-indigo-200/80 max-w-3xl mx-auto">
            Our platform provides tangible benefits for Corporate Service
            Providers of all sizes.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-gradient-to-br from-indigo-900/50 to-[#1E1B3F]/70 rounded-xl p-8 border border-indigo-500/30 text-center">
            <div className="text-4xl font-bold text-white mb-2">€13,750</div>
            <div className="text-[#EA3A70] font-medium mb-4">
              Monthly Savings
            </div>
            <p className="text-indigo-200/70 text-sm">
              Average cost reduction for a mid-sized Corporate Service Provider
            </p>
          </div>
          <div className="bg-gradient-to-br from-indigo-900/50 to-[#1E1B3F]/70 rounded-xl p-8 border border-indigo-500/30 text-center">
            <div className="text-4xl font-bold text-white mb-2">60+</div>
            <div className="text-[#EA3A70] font-medium mb-4">
              Supported Nationalities
            </div>
            <p className="text-indigo-200/70 text-sm">
              Global compliance coverage for diverse client bases
            </p>
          </div>
          <div className="bg-gradient-to-br from-indigo-900/50 to-[#1E1B3F]/70 rounded-xl p-8 border border-indigo-500/30 text-center">
            <div className="text-4xl font-bold text-white mb-2">1,000+</div>
            <div className="text-[#EA3A70] font-medium mb-4">
              Companies Formed
            </div>
            <p className="text-indigo-200/70 text-sm">
              Successful business formations across multiple jurisdictions
            </p>
          </div>
        </div>
      </div>
      {/* Service Highlights */}
      <div className="bg-[#1E1B3F]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">
              Comprehensive Service Offering
            </h2>
            <p className="text-xl text-indigo-200/80 max-w-3xl mx-auto">
              Everything you need to streamline your corporate service
              operations.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-[#1E1B3F]/70 backdrop-blur-sm rounded-xl p-6 border border-indigo-500/30 hover:border-[#EA3A70]/50 transition-all">
              <div className="p-3 bg-indigo-900/50 rounded-lg w-fit mb-4">
                <ShieldIcon className="h-6 w-6 text-[#EA3A70]" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">
                KYC & Compliance Management
              </h3>
              <ul className="space-y-2 text-indigo-200/70 mb-4">
                <li className="flex items-center">
                  <div className="h-1.5 w-1.5 rounded-full bg-[#EA3A70] mr-2"></div>
                  Automated Onboarding Procedure
                </li>
                <li className="flex items-center">
                  <div className="h-1.5 w-1.5 rounded-full bg-[#EA3A70] mr-2"></div>
                  Intelligent data collection
                </li>
                <li className="flex items-center">
                  <div className="h-1.5 w-1.5 rounded-full bg-[#EA3A70] mr-2"></div>
                  Continuous Transaction Monitoring
                </li>
              </ul>
              <Link to="/solutions/kyc" className="inline-flex items-center text-[#EA3A70] font-medium hover:underline">
                Learn more
                <ArrowRightIcon className="h-4 w-4 ml-2" />
              </Link>
            </div>
            <div className="bg-[#1E1B3F]/70 backdrop-blur-sm rounded-xl p-6 border border-indigo-500/30 hover:border-[#EA3A70]/50 transition-all">
              <div className="p-3 bg-indigo-900/50 rounded-lg w-fit mb-4">
                <GlobeIcon className="h-6 w-6 text-[#EA3A70]" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">
                Document & Workflow Management
              </h3>
              <ul className="space-y-2 text-indigo-200/70 mb-4">
                <li className="flex items-center">
                  <div className="h-1.5 w-1.5 rounded-full bg-[#EA3A70] mr-2"></div>
                  Onboarding Agreement Generation
                </li>
                <li className="flex items-center">
                  <div className="h-1.5 w-1.5 rounded-full bg-[#EA3A70] mr-2"></div>
                  Client Correspondence Handling
                </li>
                <li className="flex items-center">
                  <div className="h-1.5 w-1.5 rounded-full bg-[#EA3A70] mr-2"></div>
                  Signature Collection
                </li>
              </ul>
              <Link to="/solutions/document" className="inline-flex items-center text-[#EA3A70] font-medium hover:underline">
                Learn more
                <ArrowRightIcon className="h-4 w-4 ml-2" />
              </Link>
            </div>
            <div className="bg-[#1E1B3F]/70 backdrop-blur-sm rounded-xl p-6 border border-indigo-500/30 hover:border-[#EA3A70]/50 transition-all">
              <div className="p-3 bg-indigo-900/50 rounded-lg w-fit mb-4">
                <BrainCircuitIcon className="h-6 w-6 text-[#EA3A70]" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">
                Advanced Support Ecosystem
              </h3>
              <ul className="space-y-2 text-indigo-200/70 mb-4">
                <li className="flex items-center">
                  <div className="h-1.5 w-1.5 rounded-full bg-[#EA3A70] mr-2"></div>
                  First-Tier Customer Support
                </li>
                <li className="flex items-center">
                  <div className="h-1.5 w-1.5 rounded-full bg-[#EA3A70] mr-2"></div>
                  AI-Powered Chat Widget
                </li>
                <li className="flex items-center">
                  <div className="h-1.5 w-1.5 rounded-full bg-[#EA3A70] mr-2"></div>
                  AI-Generated Email Responses
                </li>
              </ul>
              <Link to="/solutions/support" className="inline-flex items-center text-[#EA3A70] font-medium hover:underline">
                Learn more
                <ArrowRightIcon className="h-4 w-4 ml-2" />
              </Link>
            </div>
          </div>
          <div className="text-center mt-12">
            <Link to="/solutions" className="px-6 py-3 bg-[#EA3A70] text-white rounded-lg hover:bg-[#EA3A70]/90 transition-colors inline-flex items-center">
              Explore All Solutions
              <ArrowRightIcon className="h-5 w-5 ml-2" />
            </Link>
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
            time and money with our innovative platform.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link to="/demo" className="px-8 py-4 bg-[#EA3A70] text-white rounded-lg hover:bg-[#EA3A70]/90 transition-colors text-lg font-medium flex items-center">
              Schedule a Demo
              <ArrowRightIcon className="h-5 w-5 ml-2" />
            </Link>
            <Link to="/contact" className="px-8 py-4 bg-indigo-900/50 text-white rounded-lg border border-indigo-500/30 hover:bg-indigo-800/50 transition-colors text-lg font-medium">
              Contact Sales
            </Link>
          </div>
        </div>
      </div>
    </div>;
}