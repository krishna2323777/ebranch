import React, { Component } from 'react';
/**
 * @STATUS: ACTIVE_PRODUCTION
 * @USAGE: Secondary navigation for company profile sections
 * @ROUTE_USAGE: Used within /corporate/* routes
 * @IMPORT_COUNT: Used by 3 components
 * @LAST_MODIFIED: 2024-02-20
 *
 * @USER_JOURNEY: COMPANY_MANAGEMENT
 * @JOURNEY_STEP: 1 - Section Navigation
 * @USER_VALUE: Easy access to company profile sections
 * @PROCESS_SEQUENCE: Section Selection → Content Update → State Management
 * @UX_ENHANCEMENT: Visual section indicators with icons
 * @COMPETITIVE_ADVANTAGE: Streamlined Company Management
 *
 * @PARENT_COMPONENT: Company.tsx
 * @CHILD_COMPONENTS:
 * - None (self-contained navigation component)
 *
 * @DATA_PROVIDERS:
 * - RouterProvider: Provides routing context
 * - CompanyContext: Provides section access control
 *
 * @DATA_CONSUMERS:
 * - Analytics: Tracks section navigation
 * - Company sections (Overview, Documents, Directors, Mailbox)
 */

import { Link, useLocation } from 'react-router-dom';
import { BuildingIcon, FileTextIcon, UsersIcon, MailIcon } from 'lucide-react';
/**
 * @DATA_MODELS
 * Core data structures for profile navigation
 */
interface NavigationItem {
  name: string;
  href: string;
  icon: ComponentType;
}
/**
 * @UX_IMPROVEMENTS
 * - Implements "Section Navigation" from UX plan
 * - Features active state indicators
 * - Includes icon-based recognition
 * - Consistent styling with main navigation
 */
export function ProfileNav() {
  const location = useLocation();
  const path = location.pathname;
  const navigation: NavigationItem[] = [{
    name: 'Overview',
    href: '/corporate',
    icon: BuildingIcon
  }, {
    name: 'Documents',
    href: '/corporate/documents',
    icon: FileTextIcon
  }, {
    name: 'Directors',
    href: '/corporate/directors',
    icon: UsersIcon
  }, {
    name: 'Mailbox',
    href: '/corporate/mailbox',
    icon: MailIcon
  }];
  return <div className="bg-white border-b border-gray-200">
      <div className="container mx-auto px-4">
        <div className="flex space-x-8">
          {navigation.map(item => {
          const Icon = item.icon;
          return <Link key={item.name} to={item.href} className={`flex items-center py-4 px-1 border-b-2 font-medium text-sm
                  ${path === item.href ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}>
                <Icon className={`mr-2 h-5 w-5 ${path === item.href ? 'text-blue-500' : 'text-gray-400'}`} />
                {item.name}
              </Link>;
        })}
        </div>
      </div>
    </div>;
}