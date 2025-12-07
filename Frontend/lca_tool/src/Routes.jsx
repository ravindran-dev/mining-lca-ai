import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import NotFound from "pages/NotFound";
import ManualEntryWizard from './pages/manual-entry-wizard';
import CSVUploadInterface from './pages/csv-upload-interface';
import InputMethodSelectionLandingPage from './pages/input-method-selection-landing-page';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Define your route here */}
        <Route path="/" element={<InputMethodSelectionLandingPage />} />
        <Route path="/input-method-selection-landing-page" element={<InputMethodSelectionLandingPage />} />
        <Route path="/manual-entry-wizard" element={<ManualEntryWizard />} />
        <Route path="/csv-upload-interface" element={<CSVUploadInterface />} />
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;