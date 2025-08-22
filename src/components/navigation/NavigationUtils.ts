/**
 * @STATUS: ACTIVE_PRODUCTION
 * @USAGE: Navigation utility functions (non-intrusive)
 * @ROUTE_USAGE: Optional utilities, don't affect existing navigation
 * @IMPORT_COUNT: Not imported by default
 * @LAST_MODIFIED: 2024-02-20
 *
 * This file contains pure utility functions that can be optionally used
 * without modifying any existing components or navigation structure.
 */
import { useLocation } from 'react-router-dom';
/**
 * Extracts section from current URL path
 * Does NOT modify existing navigation
 */
export const useCurrentSection = () => {
  const location = useLocation();
  const pathSegments = location.pathname.split('/').filter(Boolean);
  return pathSegments[0] || 'home';
};
/**
 * Formats breadcrumb labels from URL segments
 * Does NOT modify existing navigation
 */
export const formatBreadcrumbLabel = (segment: string): string => {
  if (!segment) return 'Home';
  // Convert kebab-case or snake_case to Title Case
  return segment.replace(/-/g, ' ').replace(/_/g, ' ').split(' ').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
};
/**
 * Groups routes by section for documentation
 * Does NOT modify existing routes
 */
export const getRouteGroups = (routes: Array<{
  path: string;
  name: string;
}>) => {
  const groups: Record<string, Array<{
    path: string;
    name: string;
  }>> = {};
  routes.forEach(route => {
    const segments = route.path.split('/').filter(Boolean);
    const section = segments[0] || 'home';
    if (!groups[section]) {
      groups[section] = [];
    }
    groups[section].push(route);
  });
  return groups;
};
/**
 * Determines if a route is active or parent of active route
 * Does NOT modify existing navigation
 */
export const isRouteActive = (routePath: string, currentPath: string): boolean => {
  if (routePath === '/') {
    return currentPath === '/';
  }
  return currentPath === routePath || currentPath.startsWith(`${routePath}/`);
};
// Example usage (won't modify existing components):
//
// import { useCurrentSection } from './components/navigation/NavigationUtils';
//
// function SomeComponent() {
//   const currentSection = useCurrentSection();
//   // Use this information without modifying navigation
//   return <div>{/* existing content */}</div>;
// }