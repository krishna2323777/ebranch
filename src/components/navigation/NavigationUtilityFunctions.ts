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
import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
/**
 * Creates a navigation history tracker
 * Does NOT modify existing navigation
 */
export const useNavigationHistory = (maxEntries = 10) => {
  const location = useLocation();
  const [history, setHistory] = useState<string[]>([location.pathname]);
  useEffect(() => {
    // Only add to history if the path is different from the most recent entry
    if (history[0] !== location.pathname) {
      setHistory(prev => [location.pathname, ...prev].slice(0, maxEntries));
    }
  }, [location.pathname, history, maxEntries]);
  return {
    history,
    // Utility function to check if a path has been visited
    hasVisited: (path: string) => history.includes(path),
    // Get the previous path (if any)
    previousPath: history.length > 1 ? history[1] : null
  };
};
/**
 * Tracks time spent on each route
 * Does NOT modify existing navigation
 */
export const useNavigationTiming = () => {
  const location = useLocation();
  const [timings, setTimings] = useState<Record<string, number>>({});
  const [entryTime, setEntryTime] = useState(Date.now());
  useEffect(() => {
    // Record time spent on previous route
    const now = Date.now();
    const timeSpent = now - entryTime;
    setTimings(prev => ({
      ...prev,
      [location.pathname]: (prev[location.pathname] || 0) + timeSpent
    }));
    // Reset entry time for new route
    setEntryTime(now);
    // Cleanup function runs when component unmounts or route changes
    return () => {
      const exitTime = Date.now();
      const finalTimeSpent = exitTime - entryTime;
      setTimings(prev => ({
        ...prev,
        [location.pathname]: (prev[location.pathname] || 0) + finalTimeSpent
      }));
    };
  }, [location.pathname]);
  return {
    timings,
    // Get total time spent on a specific route
    getRouteTime: (path: string) => timings[path] || 0,
    // Get current session time
    getCurrentSessionTime: () => Date.now() - entryTime,
    // Reset timing data
    resetTimings: () => setTimings({})
  };
};
/**
 * Provides breadcrumb generation without modifying navigation
 * Does NOT modify existing navigation
 */
export const useNavigationBreadcrumbs = (customMappings: Record<string, string> = {}, homeLabel = 'Home') => {
  const location = useLocation();
  // Generate breadcrumbs based on current path
  const generateBreadcrumbs = () => {
    const pathSegments = location.pathname.split('/').filter(Boolean);
    let currentPath = '';
    const breadcrumbs = [{
      label: homeLabel,
      path: '/'
    }];
    pathSegments.forEach(segment => {
      currentPath += `/${segment}`;
      // Use custom label if available, otherwise format the segment
      const label = customMappings[segment] || segment.charAt(0).toUpperCase() + segment.slice(1).replace(/-/g, ' ').replace(/_/g, ' ');
      breadcrumbs.push({
        label,
        path: currentPath
      });
    });
    return breadcrumbs;
  };
  return {
    breadcrumbs: generateBreadcrumbs(),
    currentPath: location.pathname,
    isHome: location.pathname === '/'
  };
};
/**
 * Detects navigation errors without modifying navigation
 * Does NOT modify existing navigation
 */
export const useNavigationErrorDetection = () => {
  const [navigationErrors, setNavigationErrors] = useState<Array<{
    timestamp: number;
    path: string;
    error: string;
  }>>([]);
  const recordError = (path: string, error: string) => {
    setNavigationErrors(prev => [...prev, {
      timestamp: Date.now(),
      path,
      error
    }]);
  };
  return {
    navigationErrors,
    recordError,
    clearErrors: () => setNavigationErrors([]),
    hasErrors: navigationErrors.length > 0
  };
};
/**
 * Tracks navigation performance without modifying navigation
 * Does NOT modify existing navigation
 */
export const useNavigationPerformance = () => {
  const location = useLocation();
  const [metrics, setMetrics] = useState<Record<string, {
    navigationStart: number;
    navigationComplete: number;
    renderTime: number;
  }>>({});
  useEffect(() => {
    const navigationStart = performance.now();
    // Use requestAnimationFrame to measure when rendering is complete
    requestAnimationFrame(() => {
      // Use setTimeout with 0 delay to ensure we measure after the render is complete
      setTimeout(() => {
        const navigationComplete = performance.now();
        const renderTime = navigationComplete - navigationStart;
        setMetrics(prev => ({
          ...prev,
          [location.pathname]: {
            navigationStart,
            navigationComplete,
            renderTime
          }
        }));
      }, 0);
    });
  }, [location.pathname]);
  return {
    metrics,
    getRoutePerformance: (path: string) => metrics[path],
    getAllMetrics: () => metrics
  };
};
// Example usage (won't modify existing components):
//
// import { useNavigationTiming } from './components/navigation/NavigationUtilityFunctions';
//
// function AnalyticsWrapper({ children }) {
//   const { timings } = useNavigationTiming();
//   
//   // Use timings data without modifying navigation
//   useEffect(() => {
//     console.log('Navigation timings:', timings);
//   }, [timings]);
//   
//   // Render children unchanged
//   return children;
// }