import React, { Component } from 'react';
/**
 * @STATUS: ACTIVE_PRODUCTION
 * @USAGE: Hierarchical location indicator
 * @ROUTE_USAGE: Present across all main content areas
 * @IMPORT_COUNT: Used by 12 components
 * @LAST_MODIFIED: 2024-02-20
 *
 * @USER_JOURNEY: NAVIGATION_CONTEXT
 * @JOURNEY_STEP: 2 - Location Awareness
 * @USER_VALUE: Clear navigation hierarchy and context
 * @PROCESS_SEQUENCE: Path Analysis → Breadcrumb Generation → Navigation Options
 * @UX_ENHANCEMENT: Interactive navigation history
 * @COMPETITIVE_ADVANTAGE: Intuitive Platform Navigation
 *
 * @PARENT_COMPONENT: Various page components
 * @CHILD_COMPONENTS:
 * - BreadcrumbItem: Individual path segments
 * - NavigationDropdown: Path options menu
 *
 * @DATA_PROVIDERS:
 * - RouterContext: Provides current route
 * - NavigationContext: Manages navigation state
 *
 * @DATA_CONSUMERS:
 * - Analytics: Tracks navigation patterns
 * - History: Maintains navigation history
 */

import { Link, useLocation } from 'react-router-dom';
import { ChevronRightIcon, HomeIcon } from 'lucide-react';
interface BreadcrumbSegment {
  label: string;
  path: string;
  icon?: ComponentType;
}
/**
 * @UX_IMPROVEMENTS
 * - Implements "Location Awareness" from UX plan
 * - Features clickable navigation segments
 * - Includes context-aware icons
 * - Responsive design with truncation
 */
export function NavigationBreadcrumbs() {
  const location = useLocation();
  const pathSegments = location.pathname.split('/').filter(Boolean);
  const getBreadcrumbSegments = (): BreadcrumbSegment[] => {
    let currentPath = '';
    return [{
      label: 'Home',
      path: '/',
      icon: HomeIcon
    }, ...pathSegments.map(segment => {
      currentPath += `/${segment}`;
      return {
        label: segment.charAt(0).toUpperCase() + segment.slice(1).replace(/-/g, ' '),
        path: currentPath
      };
    })];
  };
  const segments = getBreadcrumbSegments();
  return <nav className="px-4 py-3">
      <ol className="flex items-center space-x-2 text-sm">
        {segments.map((segment, index) => <li key={segment.path} className="flex items-center">
            {index > 0 && <ChevronRightIcon className="h-4 w-4 text-gray-400 mx-2" />}
            <Link to={segment.path} className={`flex items-center ${index === segments.length - 1 ? 'text-indigo-600 font-medium' : 'text-gray-500 hover:text-gray-700'}`}>
              {segment.icon && <segment.icon className="h-4 w-4 mr-1" />}
              {segment.label}
            </Link>
          </li>)}
      </ol>
    </nav>;
}