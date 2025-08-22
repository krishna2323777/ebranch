import React, { useState, useRef, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { BrainCircuitIcon, MenuIcon, X, FileTextIcon, ChevronDownIcon } from 'lucide-react';
export function EBranchNavbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCompanyDropdownOpen, setIsCompanyDropdownOpen] = useState(false);
  const location = useLocation();
  const companyDropdownRef = useRef<HTMLDivElement>(null);
  
  // Close mobile menu when clicking outside
  React.useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Element;
      const mobileMenu = document.querySelector('.mobile-menu');
      const mobileMenuButton = document.querySelector('.mobile-menu-button');
      
      if (isMenuOpen && mobileMenu && !mobileMenu.contains(target) && !mobileMenuButton?.contains(target)) {
        setIsMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isMenuOpen]);
  const isActive = (path: string) => {
    return location.pathname === path;
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Element;
      
      // Check if click is outside the company dropdown
      if (isCompanyDropdownOpen && companyDropdownRef.current && !companyDropdownRef.current.contains(target)) {
        setIsCompanyDropdownOpen(false);
      }
    };

    // Use mousedown event for better responsiveness
    document.addEventListener('mousedown', handleClickOutside);
    
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isCompanyDropdownOpen]);
  return <header className="bg-[#1E1B3F]/80 backdrop-blur-sm border-b border-indigo-500/20 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <Link to="/ebranch" className="flex items-center space-x-2">
              <BrainCircuitIcon className="h-8 w-8 text-[#EA3A70]" />
              <span className="text-xl font-bold text-white">eBranch</span>
            </Link>
          </div>
          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            <Link to="/ebranch" className={`px-3 py-2 text-sm font-medium rounded-md ${isActive('/ebranch') ? 'text-[#EA3A70] bg-indigo-900/30' : 'text-indigo-100 hover:text-white hover:bg-indigo-800/20'}`}>
              Home
            </Link>
            <Link to="/ebranch/solutions" className={`px-3 py-2 text-sm font-medium rounded-md ${isActive('/ebranch/solutions') ? 'text-[#EA3A70] bg-indigo-900/30' : 'text-indigo-100 hover:text-white hover:bg-indigo-800/20'}`}>
              Solutions
            </Link>
            <Link to="/ebranch/pricing" className={`px-3 py-2 text-sm font-medium rounded-md ${isActive('/ebranch/pricing') ? 'text-[#EA3A70] bg-indigo-900/30' : 'text-indigo-100 hover:text-white hover:bg-indigo-800/20'}`}>
              Pricing
            </Link>
            
            {/* Company Dropdown */}
            <div ref={companyDropdownRef} className="relative company-dropdown">
              <button
                onClick={() => setIsCompanyDropdownOpen(!isCompanyDropdownOpen)}
                className={`px-3 py-2 text-sm font-medium rounded-md flex items-center space-x-2 ${isCompanyDropdownOpen ? 'text-[#EA3A70] bg-indigo-900/30' : 'text-indigo-100 hover:text-white hover:bg-indigo-800/20'}`}
              >
                <span>Company</span>
                <ChevronDownIcon className={`h-4 w-4 transition-transform ${isCompanyDropdownOpen ? 'rotate-180' : ''}`} />
              </button>
              
              {isCompanyDropdownOpen && (
                <div className="absolute top-full left-0 mt-1 w-80 bg-[#1E1B3F] border border-indigo-500/30 rounded-lg shadow-xl backdrop-blur-sm z-50">
                  <div className="p-3 space-y-1">
                    <Link 
                      to="/ebranch/about" 
                      onClick={() => setIsCompanyDropdownOpen(false)}
                      className="block w-full text-left px-3 py-2 text-sm hover:bg-indigo-800/30 transition-colors text-white rounded"
                    >
                      <div className="font-medium">About Us</div>
                      <div className="text-xs text-indigo-300">Learn more about our company</div>
                    </Link>
                    <Link 
                      to="/ebranch/contact" 
                      onClick={() => setIsCompanyDropdownOpen(false)}
                      className="block w-full text-left px-3 py-2 text-sm hover:bg-indigo-800/30 transition-colors text-white rounded"
                    >
                      <div className="font-medium">Contact Us</div>
                      <div className="text-xs text-indigo-300">Get in touch with our team</div>
                    </Link>
                  </div>
                </div>
              )}
            </div>

            <Link to="/ebranch/case-studies" className={`px-3 py-2 text-sm font-medium rounded-md ${isActive('/ebranch/case-studies') ? 'text-[#EA3A70] bg-indigo-900/30' : 'text-indigo-100 hover:text-white hover:bg-indigo-800/20'}`}>
              Case Studies
            </Link>
            <Link to="/ebranch/brochure" className={`px-3 py-2 text-sm font-medium rounded-md flex items-center ${isActive('/ebranch/brochure') ? 'text-[#EA3A70] bg-indigo-900/30' : 'text-indigo-100 hover:text-white hover:bg-indigo-800/20'}`}>
              <FileTextIcon className="h-4 w-4 mr-1" />
              Brochure
            </Link>
          </nav>
          <div className="hidden md:flex">
            <Link to="/ebranch/demo" className="px-4 py-2 bg-[#EA3A70] text-white rounded-md hover:bg-[#EA3A70]/90 transition-colors">
              Schedule Demo
            </Link>
          </div>
          {/* Mobile menu button */}
          <div className="md:hidden">
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)} 
              className="mobile-menu-button p-2 rounded-md text-indigo-100 hover:text-white hover:bg-indigo-800/20"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>
      {/* Mobile menu */}
              {isMenuOpen && <div className="mobile-menu md:hidden bg-[#1E1B3F] border-b border-indigo-500/20">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {/* Company Dropdown for Mobile */}
              <div className="px-3 py-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-indigo-200">Company</span>
                  <button
                    onClick={() => setIsCompanyDropdownOpen(!isCompanyDropdownOpen)}
                    className="text-indigo-300 hover:text-white"
                  >
                    <ChevronDownIcon className={`h-4 w-4 transition-transform ${isCompanyDropdownOpen ? 'rotate-180' : ''}`} />
                  </button>
                </div>
                {isCompanyDropdownOpen && (
                  <div className="mt-2 ml-4 space-y-1">
                    <Link 
                      to="/ebranch/about" 
                      onClick={() => {
                        setIsCompanyDropdownOpen(false);
                        setIsMenuOpen(false);
                      }}
                      className="block w-full text-left px-2 py-1 text-sm text-indigo-300 hover:text-white hover:bg-indigo-800/30 rounded"
                    >
                      <div className="font-medium">About Us</div>
                      <div className="text-xs text-indigo-400">Learn more about our company</div>
                    </Link>
                    <Link 
                      to="/ebranch/contact" 
                      onClick={() => {
                        setIsCompanyDropdownOpen(false);
                        setIsMenuOpen(false);
                      }}
                      className="block w-full text-left px-2 py-1 text-sm text-indigo-300 hover:text-white hover:bg-indigo-800/30 rounded"
                    >
                      <div className="font-medium">Contact Us</div>
                      <div className="text-xs text-indigo-400">Get in touch with our team</div>
                    </Link>
                  </div>
                )}
              </div>
              
              <Link to="/ebranch" className={`block px-3 py-2 rounded-md text-base font-medium ${isActive('/ebranch') ? 'text-[#EA3A70] bg-indigo-900/30' : 'text-indigo-100 hover:text-white hover:bg-indigo-800/20'}`} onClick={() => setIsMenuOpen(false)}>
                Home
              </Link>
            <Link to="/ebranch/solutions" className={`block px-3 py-2 rounded-md text-base font-medium ${isActive('/ebranch/solutions') ? 'text-[#EA3A70] bg-indigo-900/30' : 'text-indigo-100 hover:text-white hover:bg-indigo-800/20'}`} onClick={() => setIsMenuOpen(false)}>
              Solutions
            </Link>
            <Link to="/ebranch/pricing" className={`block px-3 py-2 rounded-md text-base font-medium ${isActive('/ebranch/pricing') ? 'text-[#EA3A70] bg-indigo-900/30' : 'text-indigo-100 hover:text-white hover:bg-indigo-800/20'}`} onClick={() => setIsMenuOpen(false)}>
              Pricing
            </Link>
            <Link to="/ebranch/about" className={`block px-3 py-2 rounded-md text-base font-medium ${isActive('/ebranch/about') ? 'text-[#EA3A70] bg-indigo-900/30' : 'text-indigo-100 hover:text-white hover:bg-indigo-800/20'}`} onClick={() => setIsMenuOpen(false)}>
              About Us
            </Link>
            <Link to="/ebranch/case-studies" className={`block px-3 py-2 rounded-md text-base font-medium ${isActive('/ebranch/case-studies') ? 'text-[#EA3A70] bg-indigo-900/30' : 'text-indigo-100 hover:text-white hover:bg-indigo-800/20'}`} onClick={() => setIsMenuOpen(false)}>
              Case Studies
            </Link>
            <Link to="/ebranch/brochure" className={`block px-3 py-2 rounded-md text-base font-medium flex items-center ${isActive('/ebranch/brochure') ? 'text-[#EA3A70] bg-indigo-900/30' : 'text-indigo-100 hover:text-white hover:bg-indigo-800/20'}`} onClick={() => setIsMenuOpen(false)}>
              <FileTextIcon className="h-4 w-4 mr-1" />
              Brochure
            </Link>
            <Link to="/ebranch/demo" className="block w-full text-center px-4 py-2 bg-[#EA3A70] text-white rounded-md hover:bg-[#EA3A70]/90 transition-colors mt-4" onClick={() => setIsMenuOpen(false)}>
              Schedule Demo
            </Link>
          </div>
        </div>}
    </header>;
}