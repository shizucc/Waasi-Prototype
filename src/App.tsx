import React, { useEffect } from 'react';
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'motion/react';

// Views
import HomeView from './views/HomeView';
import ServicesView from './views/ServicesView';
import PortfolioView from './views/PortfolioView';
import AboutView from './views/AboutView';
import ContactView from './views/ContactView';

// Layout Wrapper
import PageLayout from './components/PageLayout';

// Scroll to top on every route change
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as any });
  }, [pathname]);

  return null;
}

// Animated routes wrapper to manage slide/fade transition states
function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location}>
        <Route 
          path="/" 
          element={
            <PageLayout onOpenContact={() => {}}>
              <HomeView />
            </PageLayout>
          } 
        />
        <Route 
          path="/services" 
          element={
            <PageLayout onOpenContact={() => {}}>
              <ServicesView />
            </PageLayout>
          } 
        />
        <Route 
          path="/portfolio" 
          element={
            <PageLayout onOpenContact={() => {}}>
              <PortfolioView />
            </PageLayout>
          } 
        />
        <Route 
          path="/about" 
          element={
            <PageLayout onOpenContact={() => {}}>
              <AboutView />
            </PageLayout>
          } 
        />
        <Route 
          path="/contact" 
          element={
            <PageLayout onOpenContact={() => {}}>
              <ContactView />
            </PageLayout>
          } 
        />
        {/* Wildcard fallback redirects to Home */}
        <Route 
          path="*" 
          element={
            <PageLayout onOpenContact={() => {}}>
              <HomeView />
            </PageLayout>
          } 
        />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <AnimatedRoutes />
    </Router>
  );
}
