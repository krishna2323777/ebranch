import React from 'react';
import { CheckCircleIcon, ArrowRightIcon, GlobeIcon, BarChart3Icon, LightbulbIcon, BuildingIcon, DownloadIcon, StarIcon, ShieldIcon, RocketIcon, ServerIcon, FileTextIcon, CoinsIcon } from 'lucide-react';
export function StartupSurveyLetter() {
  const today = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
  return <div className="bg-gray-100 py-4 px-4 min-h-screen print:bg-white print:p-0">
      <div className="max-w-[210mm] mx-auto bg-white shadow-md rounded-lg overflow-hidden print:shadow-none print:rounded-none">
        {/* A4 Letter Container */}
        <div className="print:w-[210mm] print:h-[297mm] print:overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-purple-800 to-indigo-900 px-5 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <div className="bg-white p-2 rounded-lg mr-3">
                  <RocketIcon className="h-6 w-6 text-purple-800" />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-white">T-Hub</h1>
                  <p className="text-purple-200 text-xs">
                    Partner of House of Companies
                  </p>
                </div>
              </div>
              <div className="text-right">
                <div className="bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full">
                  <p className="text-white text-xs font-medium">
                    Ref: TH-HOC-{new Date().getFullYear()}-
                    {Math.floor(1000 + Math.random() * 9000)}
                  </p>
                </div>
                <p className="text-purple-200 text-xs mt-1">{today}</p>
              </div>
            </div>
          </div>
          {/* Official Stamp-like Element */}
          <div className="relative">
            <div className="absolute -top-3 right-8 bg-purple-100 border-2 border-purple-500 rounded-full px-3 py-1 rotate-6 z-10">
              <p className="text-purple-800 text-xs font-bold">PRE-SELECTED</p>
            </div>
          </div>
          {/* Letter Content */}
          <div className="p-6 space-y-4">
            <div>
              <p className="text-gray-700 mb-2">
                Dear Innovative Entrepreneur,
              </p>
              <p className="text-gray-700">
                <span className="font-semibold">Congratulations!</span> Your
                startup has been{' '}
                <span className="font-semibold text-purple-800">
                  pre-selected
                </span>{' '}
                for potential access to the House of Companies platform through
                T-Hub's exclusive partnership program — connecting Indian
                entrepreneurs directly with European markets without expensive
                intermediaries.
              </p>
            </div>
            {/* Exclusive Selection Box */}
            <div className="bg-gradient-to-r from-purple-50 to-indigo-50 p-4 rounded-lg border-l-4 border-purple-600">
              <h2 className="text-purple-800 font-bold text-lg mb-1">
                One Step Away From Your EU Business Account
              </h2>
              <p className="text-gray-700">
                To complete your selection process and secure your access to
                this powerful platform, we need your insights through our
                strategic survey. Your responses will help us customize your
                House of Companies account for your specific EU expansion needs.
              </p>
            </div>
            {/* Why You Were Selected */}
            <div className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm">
              <h3 className="font-bold text-gray-800 mb-2 flex items-center">
                <StarIcon className="h-4 w-4 text-yellow-500 mr-2" />
                Why Your Startup Was Pre-Selected:
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="flex items-start">
                  <CheckCircleIcon className="h-5 w-5 text-green-600 mr-2 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">
                    Demonstrated innovation potential in your sector
                  </span>
                </div>
                <div className="flex items-start">
                  <CheckCircleIcon className="h-5 w-5 text-green-600 mr-2 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">
                    Growth trajectory matching our expansion criteria
                  </span>
                </div>
                <div className="flex items-start">
                  <CheckCircleIcon className="h-5 w-5 text-green-600 mr-2 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">
                    Product/service with European market potential
                  </span>
                </div>
                <div className="flex items-start">
                  <CheckCircleIcon className="h-5 w-5 text-green-600 mr-2 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">
                    Identified by our AI-powered market fit analysis
                  </span>
                </div>
              </div>
            </div>
            {/* What House of Companies Platform Offers */}
            <div>
              <h3 className="font-bold text-gray-800 mb-3 flex items-center">
                <ServerIcon className="h-4 w-4 text-purple-700 mr-2" />
                Complete Our Survey To Access The House of Companies Platform:
              </h3>
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-white border border-gray-200 rounded-lg p-3 shadow-sm">
                  <div className="flex items-start">
                    <div className="bg-purple-100 p-2 rounded-full mr-2 flex-shrink-0">
                      <BuildingIcon className="h-5 w-5 text-purple-700" />
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-800 text-sm">
                        Branch Registration
                      </h4>
                      <p className="text-sm text-gray-600">
                        Register your EU branch without lawyers or consultants
                      </p>
                    </div>
                  </div>
                </div>
                <div className="bg-white border border-gray-200 rounded-lg p-3 shadow-sm">
                  <div className="flex items-start">
                    <div className="bg-purple-100 p-2 rounded-full mr-2 flex-shrink-0">
                      <FileTextIcon className="h-5 w-5 text-purple-700" />
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-800 text-sm">
                        Tax ID Applications
                      </h4>
                      <p className="text-sm text-gray-600">
                        Self-service VAT and tax registration for EU operations
                      </p>
                    </div>
                  </div>
                </div>
                <div className="bg-white border border-gray-200 rounded-lg p-3 shadow-sm">
                  <div className="flex items-start">
                    <div className="bg-purple-100 p-2 rounded-full mr-2 flex-shrink-0">
                      <CoinsIcon className="h-5 w-5 text-purple-700" />
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-800 text-sm">
                        Compliance Dashboard
                      </h4>
                      <p className="text-sm text-gray-600">
                        Manage all EU filing deadlines without an accountant
                      </p>
                    </div>
                  </div>
                </div>
                <div className="bg-white border border-gray-200 rounded-lg p-3 shadow-sm">
                  <div className="flex items-start">
                    <div className="bg-purple-100 p-2 rounded-full mr-2 flex-shrink-0">
                      <GlobeIcon className="h-5 w-5 text-purple-700" />
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-800 text-sm">
                        EU Business Address
                      </h4>
                      <p className="text-sm text-gray-600">
                        Instant EU business presence with official address
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* Platform Highlight */}
            <div className="bg-gradient-to-r from-purple-600 to-indigo-700 p-4 rounded-lg text-white">
              <div className="flex items-center">
                <div className="mr-4 bg-white/20 backdrop-blur-sm p-2 rounded-full">
                  <ServerIcon className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-1">
                    Replace Expensive Consultants with Technology
                  </h3>
                  <p className="text-purple-100">
                    House of Companies provides a self-service platform that
                    eliminates the need for lawyers, accountants, and
                    consultants. Handle all your EU business operations directly
                    through your online account at a fraction of the traditional
                    cost.
                  </p>
                </div>
              </div>
            </div>
            {/* Cost Comparison */}
            <div className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm">
              <h3 className="font-bold text-gray-800 mb-3">
                Cost Comparison: Traditional vs House of Companies
              </h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-red-50 p-3 rounded-lg border border-red-100">
                  <h4 className="font-medium text-red-800 mb-2">
                    Traditional Approach
                  </h4>
                  <ul className="space-y-2">
                    <li className="flex items-start">
                      <div className="h-5 w-5 bg-red-100 rounded-full flex items-center justify-center text-red-700 mr-2 flex-shrink-0 mt-0.5">
                        €
                      </div>
                      <span className="text-gray-700 text-sm">
                        Legal counsel: €3,000-5,000
                      </span>
                    </li>
                    <li className="flex items-start">
                      <div className="h-5 w-5 bg-red-100 rounded-full flex items-center justify-center text-red-700 mr-2 flex-shrink-0 mt-0.5">
                        €
                      </div>
                      <span className="text-gray-700 text-sm">
                        Accountant: €200-400/month
                      </span>
                    </li>
                    <li className="flex items-start">
                      <div className="h-5 w-5 bg-red-100 rounded-full flex items-center justify-center text-red-700 mr-2 flex-shrink-0 mt-0.5">
                        €
                      </div>
                      <span className="text-gray-700 text-sm">
                        Tax consultant: €1,500-3,000/year
                      </span>
                    </li>
                  </ul>
                </div>
                <div className="bg-green-50 p-3 rounded-lg border border-green-100">
                  <h4 className="font-medium text-green-800 mb-2">
                    House of Companies
                  </h4>
                  <ul className="space-y-2">
                    <li className="flex items-start">
                      <div className="h-5 w-5 bg-green-100 rounded-full flex items-center justify-center text-green-700 mr-2 flex-shrink-0 mt-0.5">
                        ✓
                      </div>
                      <span className="text-gray-700 text-sm">
                        All-inclusive platform: €1,495/year
                      </span>
                    </li>
                    <li className="flex items-start">
                      <div className="h-5 w-5 bg-green-100 rounded-full flex items-center justify-center text-green-700 mr-2 flex-shrink-0 mt-0.5">
                        ✓
                      </div>
                      <span className="text-gray-700 text-sm">
                        No hidden fees or hourly rates
                      </span>
                    </li>
                    <li className="flex items-start">
                      <div className="h-5 w-5 bg-green-100 rounded-full flex items-center justify-center text-green-700 mr-2 flex-shrink-0 mt-0.5">
                        ✓
                      </div>
                      <span className="text-gray-700 text-sm">
                        Savings of 60-80% on EU operations
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            {/* Exclusive Guide Highlight */}
            <div className="bg-gradient-to-r from-blue-600 to-indigo-700 p-4 rounded-lg text-white">
              <div className="flex items-center">
                <div className="mr-4 bg-white/20 backdrop-blur-sm p-2 rounded-full">
                  <DownloadIcon className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-1">
                    Immediate Access: EU Market Entry Guide
                  </h3>
                  <p className="text-blue-100">
                    All survey participants receive our comprehensive guide
                    (valued at ₹25,000) with step-by-step instructions for using
                    technology to replace traditional service providers when
                    entering European markets.
                  </p>
                </div>
              </div>
            </div>
            {/* Call to Action */}
            <div className="bg-gray-50 p-5 rounded-lg border border-gray-200 shadow-sm">
              <h3 className="font-bold text-gray-800 text-lg mb-3 text-center">
                Complete Your Selection Process Now
              </h3>
              <p className="text-gray-700 mb-4 text-center">
                Your pre-selection expires in{' '}
                <span className="font-bold text-purple-800">7 days</span>. Take
                5 minutes to complete our survey and secure your access to the
                House of Companies platform.
              </p>
              <div className="flex justify-center gap-4">
                <a href="#" className="bg-purple-700 text-white font-medium px-5 py-2 rounded-lg flex items-center justify-center hover:bg-purple-800 transition-colors shadow-sm">
                  Complete Selection Survey{' '}
                  <ArrowRightIcon className="ml-2 h-4 w-4" />
                </a>
                <a href="#" className="border border-purple-700 text-purple-700 font-medium px-5 py-2 rounded-lg flex items-center justify-center hover:bg-purple-50 transition-colors">
                  Platform Details
                </a>
              </div>
            </div>
            <div className="pt-2">
              <p className="text-gray-700">
                We look forward to potentially welcoming your startup to the
                House of Companies platform through our exclusive T-Hub
                partnership.
              </p>
              <p className="text-gray-700 mt-3">
                Sincerely,
                <br />
                <span className="font-medium text-gray-900">Ravi Narayan</span>
                <br />
                <span className="text-gray-600">CEO, T-Hub Hyderabad</span>
                <br />
                <span className="text-gray-600">
                  Partner of House of Companies
                </span>
              </p>
            </div>
          </div>
          {/* Footer */}
          <div className="bg-gray-100 px-6 py-3 border-t border-gray-200">
            <div className="flex flex-col md:flex-row justify-between items-center">
              <div>
                <p className="text-gray-600 text-sm">
                  T-Hub, IIIT-H Campus, Gachibowli, Hyderabad, Telangana 500032
                </p>
                <p className="text-gray-600 text-sm">
                  In partnership with House of Companies B.V.
                </p>
              </div>
              <div className="flex space-x-4 mt-2 md:mt-0">
                <a href="#" className="text-purple-700 hover:text-purple-900 text-sm">
                  Privacy Policy
                </a>
                <a href="#" className="text-purple-700 hover:text-purple-900 text-sm">
                  Contact Us
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Print styles */}
      <style jsx global>{`
        @media print {
          @page {
            size: A4;
            margin: 0;
          }
          body {
            margin: 0;
            padding: 0;
          }
        }
      `}</style>
    </div>;
}