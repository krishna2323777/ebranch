import React from 'react';
import { Link } from 'react-router-dom';
import { EBranchLayout } from '../../components/ebranch/layout/EBranchLayout';
import { ArrowRightIcon, BrainCircuitIcon, CheckCircleIcon, GlobeIcon, HeadphonesIcon, MapPinIcon, UsersIcon } from 'lucide-react';
export function AboutPage() {
  return <EBranchLayout>
      {/* Hero Section */}
      <div className="relative bg-gradient-to-b from-[#1E1B3F] to-[#0A0826] py-16">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-1.2.1&auto=format&fit=crop&w=1600&q=80')] opacity-10 bg-cover bg-center mix-blend-overlay"></div>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-white mb-4">
              About eBranch
            </h1>
            <p className="text-xl text-indigo-200/80 max-w-3xl mx-auto mb-8">
              Revolutionizing corporate service management through innovative AI
              technology and global expertise
            </p>
          </div>
        </div>
      </div>
      {/* Mission Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold text-white mb-6">Our Mission</h2>
            <p className="text-indigo-200/80 mb-6">
              At the heart of our mission lies a commitment to revolutionizing
              corporate service management through innovative technology and
              global expertise. Our journey began with a singular vision: to
              empower businesses by transforming complex back-office operations
              into streamlined, intelligent processes.
            </p>
            <p className="text-indigo-200/80 mb-6">
              We believe that by combining cutting-edge AI agent technology with
              deep industry expertise, we can help Corporate Service Providers
              focus on what truly matters—building client relationships and
              growing their business—while our platform handles the complex
              operational details.
            </p>
            <ul className="space-y-4">
              <li className="flex items-start">
                <CheckCircleIcon className="h-6 w-6 text-[#EA3A70] mr-2 flex-shrink-0" />
                <span className="text-indigo-100">
                  Revolutionize back-office operations through AI-powered
                  automation
                </span>
              </li>
              <li className="flex items-start">
                <CheckCircleIcon className="h-6 w-6 text-[#EA3A70] mr-2 flex-shrink-0" />
                <span className="text-indigo-100">
                  Empower CSPs to deliver exceptional client experiences
                </span>
              </li>
              <li className="flex items-start">
                <CheckCircleIcon className="h-6 w-6 text-[#EA3A70] mr-2 flex-shrink-0" />
                <span className="text-indigo-100">
                  Eliminate operational bottlenecks and compliance risks
                </span>
              </li>
            </ul>
          </div>
          <div className="relative rounded-xl overflow-hidden border border-indigo-500/30 bg-indigo-900/20 backdrop-blur-sm">
            <img src="https://images.unsplash.com/photo-1600880292089-90a7e086ee0c?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80" alt="eBranch Team Collaboration" className="w-full" />
          </div>
        </div>
      </div>
      {/* Global Presence */}
      <div className="bg-[#1E1B3F]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">
              Global Talent, Local Insights
            </h2>
            <p className="text-xl text-indigo-200/80 max-w-3xl mx-auto">
              Our distributed team brings together expertise from around the
              world to deliver a truly global solution
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-[#1E1B3F]/70 backdrop-blur-sm rounded-xl p-6 border border-indigo-500/30 hover:border-[#EA3A70]/50 transition-all">
              <div className="flex items-center mb-4">
                <div className="p-3 bg-indigo-900/50 rounded-lg mr-4">
                  <BrainCircuitIcon className="h-6 w-6 text-[#EA3A70]" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">
                    Development Hub
                  </h3>
                </div>
              </div>
              <p className="text-indigo-200/70 mb-4">
                Our innovation center where cutting-edge AI technology is
                crafted and refined by a team of expert engineers and data
                scientists.
              </p>
              <div className="flex items-center text-indigo-300">
                <MapPinIcon className="h-5 w-5 mr-2 text-[#EA3A70]" />
                <span>Thub Innovation Center</span>
              </div>
            </div>
            <div className="bg-[#1E1B3F]/70 backdrop-blur-sm rounded-xl p-6 border border-indigo-500/30 hover:border-[#EA3A70]/50 transition-all">
              <div className="flex items-center mb-4">
                <div className="p-3 bg-indigo-900/50 rounded-lg mr-4">
                  <HeadphonesIcon className="h-6 w-6 text-[#EA3A70]" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">
                    Support Ecosystem
                  </h3>
                </div>
              </div>
              <p className="text-indigo-200/70 mb-4">
                Our dedicated support team ensures clients receive responsive
                assistance and expert guidance throughout their journey with
                eBranch.
              </p>
              <div className="flex items-center text-indigo-300 mb-2">
                <MapPinIcon className="h-5 w-5 mr-2 text-[#EA3A70]" />
                <span>India Support Center</span>
              </div>
              <div className="flex items-center text-indigo-300">
                <MapPinIcon className="h-5 w-5 mr-2 text-[#EA3A70]" />
                <span>London Strategic Support</span>
              </div>
            </div>
            <div className="bg-[#1E1B3F]/70 backdrop-blur-sm rounded-xl p-6 border border-indigo-500/30 hover:border-[#EA3A70]/50 transition-all">
              <div className="flex items-center mb-4">
                <div className="p-3 bg-indigo-900/50 rounded-lg mr-4">
                  <GlobeIcon className="h-6 w-6 text-[#EA3A70]" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">
                    Global Network
                  </h3>
                </div>
              </div>
              <p className="text-indigo-200/70 mb-4">
                Our expanding network of industry experts across 27 countries
                provides deep local knowledge and insights into regional
                compliance requirements.
              </p>
              <div className="flex items-center text-indigo-300">
                <UsersIcon className="h-5 w-5 mr-2 text-[#EA3A70]" />
                <span>Presence in 27 Countries</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Leadership */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-white mb-4">Leadership</h2>
          <p className="text-xl text-indigo-200/80 max-w-3xl mx-auto">
            Guided by expertise and innovation
          </p>
        </div>
        <div className="bg-[#1E1B3F]/50 rounded-xl p-8 border border-indigo-500/30">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
            <div className="col-span-1">
              <div className="rounded-xl overflow-hidden border border-indigo-500/30">
                <img src="https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80" alt="Dennis Vermeulen" className="w-full" />
              </div>
            </div>
            <div className="col-span-2">
              <h3 className="text-2xl font-bold text-white mb-2">
                Dennis Vermeulen
              </h3>
              <p className="text-[#EA3A70] font-medium mb-4">Founder & CEO</p>
              <p className="text-indigo-200/80 mb-4">
                Dennis brings over a decade of hands-on experience in corporate
                services and international business development. Since 2010, he
                has successfully established and supported the formation of more
                than 1,000 companies across diverse global jurisdictions.
              </p>
              <p className="text-indigo-200/80 mb-4">
                His deep understanding of cross-border business operations stems
                from practical experience working with entrepreneurs from over
                60 nationalities. With expertise spanning tax law, economic
                structures, and international business strategies, Vermeulen has
                developed a nuanced approach to corporate service management.
              </p>
              <p className="text-indigo-200/80">
                His professional journey includes extensive work in key
                financial centers, building a comprehensive network that spans
                27 countries and provides eBranch with unique insights into
                global business ecosystems.
              </p>
            </div>
          </div>
        </div>
      </div>
      {/* Team Values */}
      <div className="bg-[#1E1B3F]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">
              Our Team Values
            </h2>
            <p className="text-xl text-indigo-200/80 max-w-3xl mx-auto">
              The principles that guide our work and relationships
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-indigo-900/30 rounded-lg p-6">
              <h3 className="text-xl font-bold text-white mb-3">Innovation</h3>
              <p className="text-indigo-200/70">
                We constantly push boundaries to create solutions that transform
                how corporate services operate.
              </p>
            </div>
            <div className="bg-indigo-900/30 rounded-lg p-6">
              <h3 className="text-xl font-bold text-white mb-3">Integrity</h3>
              <p className="text-indigo-200/70">
                We maintain the highest standards of honesty and transparency in
                all our interactions.
              </p>
            </div>
            <div className="bg-indigo-900/30 rounded-lg p-6">
              <h3 className="text-xl font-bold text-white mb-3">Excellence</h3>
              <p className="text-indigo-200/70">
                We are committed to delivering exceptional quality in everything
                we do.
              </p>
            </div>
            <div className="bg-indigo-900/30 rounded-lg p-6">
              <h3 className="text-xl font-bold text-white mb-3">
                Collaboration
              </h3>
              <p className="text-indigo-200/70">
                We believe in the power of teamwork and partnership to achieve
                extraordinary results.
              </p>
            </div>
          </div>
        </div>
      </div>
      {/* CTA Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-gradient-to-br from-indigo-900/50 to-[#1E1B3F]/70 rounded-xl p-8 border border-indigo-500/30 text-center">
          <h2 className="text-3xl font-bold text-white mb-6">
            Ready to Innovate Your Corporate Service Operations?
          </h2>
          <p className="text-xl text-indigo-200/80 mb-8 max-w-3xl mx-auto">
            Contact us for a personalized consultation and discover how eBranch
            can elevate your business efficiency.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link to="/ebranch/demo" className="px-8 py-4 bg-[#EA3A70] text-white rounded-lg hover:bg-[#EA3A70]/90 transition-colors text-lg font-medium flex items-center">
              Schedule a Demo
              <ArrowRightIcon className="h-5 w-5 ml-2" />
            </Link>
            <Link to="/ebranch/contact" className="px-8 py-4 bg-indigo-900/50 text-white rounded-lg border border-indigo-500/30 hover:bg-indigo-800/50 transition-colors text-lg font-medium">
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </EBranchLayout>;
}