/**
 * @STATUS: ACTIVE_PRODUCTION
 * @USAGE: Advanced navigation utility functions (non-intrusive)
 * @ROUTE_USAGE: Optional utilities, don't affect existing navigation
 * @IMPORT_COUNT: Not imported by default
 * @LAST_MODIFIED: 2024-02-20
 *
 * This file contains pure utility functions that can be optionally used
 * without modifying any existing components or navigation structure.
 */
import { useCallback, useEffect, useState, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
/**
 * Route grouping utility for navigation analysis
 * Does NOT modify existing navigation
 */
interface RouteGroup {
  name: string;
  routes: string[];
  isActive: (path: string) => boolean;
}
export const useRouteGroups = () => {
  // Define route groups without modifying existing navigation
  const routeGroups: RouteGroup[] = [{
    name: 'Company Management',
    routes: ['/corporate', '/corporate/documents', '/corporate/directors', '/corporate/mailbox', '/kyc'],
    isActive: path => path.startsWith('/corporate') || path === '/kyc'
  }, {
    name: 'Financial Management',
    routes: ['/financial', '/taxes', '/taxes/corporate-tax', '/taxes/international-planner', '/taxes/memo/full-view'],
    isActive: path => path.startsWith('/financial') || path.startsWith('/taxes')
  }, {
    name: 'Service Management',
    routes: ['/services/eu', '/plans', '/products/dutch-bv', '/registration/branch'],
    isActive: path => path.startsWith('/services') || path.startsWith('/products') || path.startsWith('/registration') || path === '/plans'
  }, {
    name: 'Legal Management',
    routes: ['/legal-drafts', '/agreements/nda'],
    isActive: path => path.startsWith('/legal-drafts') || path.startsWith('/agreements')
  }, {
    name: 'Communication',
    routes: ['/mailbox', '/marketing', '/calendar', '/events'],
    isActive: path => path === '/mailbox' || path === '/marketing' || path === '/calendar' || path === '/events'
  }, {
    name: 'Resources',
    routes: ['/library', '/discover', '/ai-agent'],
    isActive: path => path === '/library' || path === '/discover' || path === '/ai-agent'
  }, {
    name: 'User Management',
    routes: ['/settings', '/tasks'],
    isActive: path => path.startsWith('/settings') || path === '/tasks'
  }];
  const location = useLocation();
  // Find the active group based on current path
  const getActiveGroup = useCallback(() => {
    return routeGroups.find(group => group.isActive(location.pathname)) || null;
  }, [location.pathname]);
  return {
    routeGroups,
    getActiveGroup,
    // Check if a route belongs to a specific group
    isInGroup: (path: string, groupName: string) => {
      const group = routeGroups.find(g => g.name === groupName);
      return group ? group.isActive(path) : false;
    },
    // Get all routes in a specific group
    getGroupRoutes: (groupName: string) => {
      const group = routeGroups.find(g => g.name === groupName);
      return group ? group.routes : [];
    }
  };
};
/**
 * Modal stack management utility
 * Does NOT modify existing navigation
 */
export const useModalStack = () => {
  const [modalStack, setModalStack] = useState<Array<{
    id: string;
    data?: any;
  }>>([]);
  // Add a modal to the stack
  const pushModal = useCallback((id: string, data?: any) => {
    setModalStack(prev => [...prev, {
      id,
      data
    }]);
  }, []);
  // Remove the top modal from the stack
  const popModal = useCallback(() => {
    setModalStack(prev => prev.slice(0, -1));
  }, []);
  // Replace the top modal with a new one
  const replaceModal = useCallback((id: string, data?: any) => {
    setModalStack(prev => [...prev.slice(0, -1), {
      id,
      data
    }]);
  }, []);
  // Clear the entire modal stack
  const clearModals = useCallback(() => {
    setModalStack([]);
  }, []);
  return {
    modalStack,
    pushModal,
    popModal,
    replaceModal,
    clearModals,
    // Check if a specific modal is in the stack
    hasModal: (id: string) => modalStack.some(modal => modal.id === id),
    // Get the top modal
    topModal: modalStack.length > 0 ? modalStack[modalStack.length - 1] : null,
    // Get data for a specific modal
    getModalData: (id: string) => {
      const modal = modalStack.find(m => m.id === id);
      return modal ? modal.data : undefined;
    }
  };
};
/**
 * Navigation state persistence across sessions
 * Does NOT modify existing navigation
 */
export const useNavigationPersistence = (storageKey = 'navigation_state') => {
  const location = useLocation();
  // Store current path in session storage
  useEffect(() => {
    try {
      sessionStorage.setItem(storageKey, JSON.stringify({
        path: location.pathname,
        timestamp: Date.now()
      }));
    } catch (error) {
      console.error('Error saving navigation state', error);
    }
  }, [location.pathname, storageKey]);
  // Get the last visited path
  const getLastPath = useCallback(() => {
    try {
      const saved = sessionStorage.getItem(storageKey);
      if (saved) {
        const {
          path
        } = JSON.parse(saved);
        return path;
      }
    } catch (error) {
      console.error('Error retrieving navigation state', error);
    }
    return null;
  }, [storageKey]);
  return {
    getLastPath,
    // Clear saved navigation state
    clearSavedNavigation: () => {
      try {
        sessionStorage.removeItem(storageKey);
      } catch (error) {
        console.error('Error clearing navigation state', error);
      }
    },
    // Check if there's a saved path
    hasSavedNavigation: () => {
      try {
        return !!sessionStorage.getItem(storageKey);
      } catch (error) {
        return false;
      }
    }
  };
};
/**
 * Workflow navigation state management
 * Does NOT modify existing navigation
 */
export const useWorkflowNavigation = (workflowId: string) => {
  const storageKey = `workflow_${workflowId}`;
  const [currentStep, setCurrentStep] = useState(0);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);
  const [workflowData, setWorkflowData] = useState<Record<string, any>>({});
  // Load workflow state from storage
  useEffect(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved) {
        const {
          step,
          completed,
          data
        } = JSON.parse(saved);
        setCurrentStep(step);
        setCompletedSteps(completed);
        setWorkflowData(data || {});
      }
    } catch (error) {
      console.error('Error loading workflow state', error);
    }
  }, [storageKey]);
  // Save workflow state to storage
  const saveState = useCallback(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify({
        step: currentStep,
        completed: completedSteps,
        data: workflowData
      }));
    } catch (error) {
      console.error('Error saving workflow state', error);
    }
  }, [currentStep, completedSteps, workflowData, storageKey]);
  // Save state when it changes
  useEffect(() => {
    saveState();
  }, [currentStep, completedSteps, workflowData, saveState]);
  return {
    currentStep,
    completedSteps,
    workflowData,
    // Navigate to a specific step
    goToStep: (step: number) => {
      setCurrentStep(step);
    },
    // Mark a step as completed
    completeStep: (step: number) => {
      if (!completedSteps.includes(step)) {
        setCompletedSteps(prev => [...prev, step]);
      }
    },
    // Go to next step
    nextStep: () => {
      setCurrentStep(prev => prev + 1);
    },
    // Go to previous step
    prevStep: () => {
      setCurrentStep(prev => Math.max(0, prev - 1));
    },
    // Update workflow data
    updateData: (data: Record<string, any>) => {
      setWorkflowData(prev => ({
        ...prev,
        ...data
      }));
    },
    // Reset workflow
    resetWorkflow: () => {
      setCurrentStep(0);
      setCompletedSteps([]);
      setWorkflowData({});
      try {
        localStorage.removeItem(storageKey);
      } catch (error) {
        console.error('Error resetting workflow', error);
      }
    },
    // Check if a step is completed
    isStepCompleted: (step: number) => completedSteps.includes(step),
    // Get step data
    getStepData: (step: number) => {
      return workflowData[`step_${step}`] || {};
    }
  };
};
/**
 * Navigation event logging for debugging
 * Does NOT modify existing navigation
 */
export const useNavigationLogger = (enabled = true) => {
  const location = useLocation();
  const prevLocationRef = useRef(location);
  useEffect(() => {
    if (!enabled) return;
    const from = prevLocationRef.current.pathname;
    const to = location.pathname;
    if (from !== to) {
      console.log(`Navigation: ${from} → ${to}`);
      // Log query params if they exist
      if (location.search) {
        console.log(`Query params: ${location.search}`);
      }
      // Log state if it exists
      if (location.state) {
        console.log('Navigation state:', location.state);
      }
      prevLocationRef.current = location;
    }
  }, [location, enabled]);
  return {
    // Enable/disable logging
    setLoggingEnabled: (value: boolean) => {
      enabled = value;
    },
    // Log a custom navigation event
    logEvent: (event: string, details?: any) => {
      if (enabled) {
        console.log(`Navigation event: ${event}`, details || '');
      }
    }
  };
};
// Example usage (won't modify existing components):
//
// import { useRouteGroups } from './components/navigation/AdvancedNavigationUtilities';
//
// function NavigationAnalytics() {
//   const { getActiveGroup } = useRouteGroups();
//   const activeGroup = getActiveGroup();
//   
//   // Use this information without modifying navigation
//   useEffect(() => {
//     if (activeGroup) {
//       console.log(`User is in ${activeGroup.name} section`);
//     }
//   }, [activeGroup]);
//   
//   // This component doesn't render anything
//   return null;
// }