import React, { useState, createContext, useContext, Component } from 'react';
/**
 * @STATUS: ACTIVE_PRODUCTION
 * @USAGE: Navigation state management
 * @ROUTE_USAGE: Global navigation context provider
 * @IMPORT_COUNT: Used by navigation components
 * @LAST_MODIFIED: 2024-02-20
 *
 * @USER_JOURNEY: ALL_JOURNEYS
 * @JOURNEY_STEP: -1 - Navigation State
 * @USER_VALUE: Consistent navigation state across components
 * @PROCESS_SEQUENCE: State Update → Component Updates → Navigation
 * @UX_ENHANCEMENT: Synchronized navigation state
 * @COMPETITIVE_ADVANTAGE: Seamless Navigation Experience
 *
 * @PARENT_COMPONENT: App.tsx
 * @CHILD_COMPONENTS: None (context provider)
 *
 * @DATA_PROVIDERS:
 * - RouterContext: Access route information
 * - LocalStorage: Persist navigation preferences
 *
 * @DATA_CONSUMERS:
 * - All navigation components
 * - Analytics: Track navigation patterns
 */

import { useLocation } from 'react-router-dom';
interface NavigationState {
  previousRoute: string | null;
  currentRoute: string;
  navigationHistory: string[];
}
interface NavigationContextType {
  state: NavigationState;
  updateNavigationState: (route: string) => void;
}
const NavigationContext = createContext<NavigationContextType | undefined>(undefined);
export function NavigationProvider({
  children
}: {
  children: React.ReactNode;
}) {
  const location = useLocation();
  const [state, setState] = useState<NavigationState>({
    previousRoute: null,
    currentRoute: location.pathname,
    navigationHistory: [location.pathname]
  });
  const updateNavigationState = (route: string) => {
    setState(prev => ({
      previousRoute: prev.currentRoute,
      currentRoute: route,
      navigationHistory: [...prev.navigationHistory, route].slice(-10)
    }));
  };
  return <NavigationContext.Provider value={{
    state,
    updateNavigationState
  }}>
      {children}
    </NavigationContext.Provider>;
}
export const useNavigation = () => {
  const context = useContext(NavigationContext);
  if (context === undefined) {
    throw new Error('useNavigation must be used within a NavigationProvider');
  }
  return context;
};