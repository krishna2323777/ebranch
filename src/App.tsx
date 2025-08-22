import React, { memo } from 'react';
/**
 * @STATUS: ACTIVE_PRODUCTION
 * @USAGE: Main application router and layout wrapper
 * @ROUTE_USAGE: Root component for all application routes
 * @IMPORT_COUNT: Root component
 * @LAST_MODIFIED: 2024-02-20
 *
 * @USER_JOURNEY: ALL_JOURNEYS
 * @JOURNEY_STEP: 0 - Application Entry
 * @USER_VALUE: Unified access to all platform features
 * @PROCESS_SEQUENCE: Route Definition → Layout Application → Content Rendering
 * @UX_ENHANCEMENT: Seamless navigation between features
 * @COMPETITIVE_ADVANTAGE: All-in-One Global Business Management
 *
 * @PARENT_COMPONENT: None (root component)
 * @CHILD_COMPONENTS:
 * - AppLayout: Main layout wrapper
 * - All page components
 *
 * @DATA_PROVIDERS:
 * - RouterProvider: Provides routing context
 * - GlobalStateProvider: Manages application state
 *
 * @DATA_CONSUMERS:
 * - All application components
 * - Analytics: Tracks route changes
 */
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';










import { AppLayout } from './components/layout/AppLayout';

















import './styles/globals.css';








// Import eBranch pages
import { HomePage } from './pages/ebranch/HomePage';
import { SolutionsPage } from './pages/ebranch/SolutionsPage';
import { PricingPage } from './pages/ebranch/PricingPage';
import { AboutPage } from './pages/ebranch/AboutPage';
import { Contact } from './pages/ebranch/Contact';
import { CaseStudiesPage } from './pages/ebranch/CaseStudiesPage';
import { BrochurePage } from './pages/ebranch/BrochurePage';
import { HouseOfCompaniesBrochure } from './pages/HouseOfCompaniesBrochure';
import { KvKLetter } from './pages/KvKLetter';
import { OfficialKvKLetter } from './pages/OfficialKvKLetter';
import { StartupSurveyLetter } from './pages/StartupSurveyLetter';
import { AbstractVisuals } from './pages/AbstractVisuals';
/**
 * @UX_IMPROVEMENTS
 * - Implements "Unified Navigation" from UX plan
 * - Features consistent layout across all routes
 * - Includes global state management
 * - Optimized route transitions
 */
export function App() {
  return <Router>
      <Routes>
        {/* Root route - redirects to ebranch */}
        <Route path="/" element={<HomePage />} />
        {/* eBranch Routes - without AppLayout */}
        <Route path="/ebranch" element={<HomePage />} />
        <Route path="/ebranch/solutions" element={<SolutionsPage />} />
        <Route path="/ebranch/pricing" element={<PricingPage />} />
        <Route path="/ebranch/about" element={<AboutPage />} />
        <Route path="/ebranch/contact" element={<Contact />} />
        <Route path="/ebranch/case-studies" element={<CaseStudiesPage />} />
        <Route path="/ebranch/brochure" element={<BrochurePage />} />
        {/* Main App Routes - with AppLayout */}

        <Route path="/house-of-companies-brochure" element={<HouseOfCompaniesBrochure />} />
        <Route path="/kvk-letter" element={<KvKLetter />} />
        <Route path="/official-kvk-letter" element={<OfficialKvKLetter />} />
        <Route path="/startup-survey-letter" element={<StartupSurveyLetter />} />

        <Route path="/abstract-visuals" element={<AbstractVisuals />} />

































      </Routes>
    </Router>;
}