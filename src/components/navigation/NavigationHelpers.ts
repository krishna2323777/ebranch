/**
 * @STATUS: ACTIVE_PRODUCTION
 * @USAGE: Additional navigation helper functions (non-intrusive)
 * @ROUTE_USAGE: Optional utilities, don't affect existing navigation
 * @IMPORT_COUNT: Not imported by default
 * @LAST_MODIFIED: 2024-02-20
 *
 * This file contains pure utility functions that can be optionally used
 * without modifying any existing components or navigation structure.
 */
import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
/**
 * Tracks page views for analytics without modifying navigation
 * Does NOT modify existing components
 */
export const usePageViewTracking = (trackingFunction?: (path: string) => void) => {
  const location = useLocation();
  useEffect(() => {
    // Default tracking just logs to console
    const defaultTracker = (path: string) => {
      console.log(`Page view: ${path}`);
    };
    // Use provided function or default
    const tracker = trackingFunction || defaultTracker;
    // Track the page view
    tracker(location.pathname);
  }, [location.pathname, trackingFunction]);
};
/**
 * Creates a navigation event logger for debugging
 * Does NOT modify existing components
 */
export const createNavigationLogger = () => {
  return {
    logNavigation: (from: string, to: string) => {
      console.log(`Navigation: ${from} → ${to}`);
    },
    logModalOpen: (modalName: string) => {
      console.log(`Modal opened: ${modalName}`);
    },
    logModalClose: (modalName: string) => {
      console.log(`Modal closed: ${modalName}`);
    }
  };
};
/**
 * Extracts query parameters from URL
 * Does NOT modify existing components
 */
export const useQueryParams = () => {
  const location = useLocation();
  return new URLSearchParams(location.search);
};
/**
 * Safely navigate with confirmation if needed
 * Does NOT modify existing components
 */
export const useSafeNavigation = () => {
  const navigate = useNavigate();
  return {
    navigateWithConfirmation: (path: string, shouldConfirm: boolean = false, confirmMessage: string = 'Are you sure you want to navigate away? Changes may be lost.') => {
      if (!shouldConfirm || window.confirm(confirmMessage)) {
        navigate(path);
        return true;
      }
      return false;
    }
  };
};
/**
 * Formats a route for display
 * Does NOT modify existing components
 */
export const formatRouteForDisplay = (route: string): string => {
  if (route === '/') return 'Home';
  return route.split('/').filter(Boolean).map(segment => segment.replace(/-/g, ' ').replace(/_/g, ' ').split(' ').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')).join(' > ');
};
// Example usage (won't modify existing components):
//
// import { usePageViewTracking } from './components/navigation/NavigationHelpers';
//
// function App() {
//   // Track page views without modifying navigation
//   usePageViewTracking();
//   
//   return (
//     <Router>
//       {/* Existing components unchanged */}
//     </Router>
//   );
// }