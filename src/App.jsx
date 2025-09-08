/**
 * App.jsx
 * 
 * Main application component that orchestrates the entire website
 * Manages page routing, global state, and component rendering
 * 
 * @author Claude Code
 */

import React from 'react';
import { AppProvider, useApp } from './contexts/AppContext';
import Header from './components/Header';
import HomePage from './pages/HomePage';
import BucketListPage from './pages/BucketListPage';
import CalendarPage from './pages/CalendarPage';
import ActivitiesPage from './pages/ActivitiesPage';

/**
 * Main content component that renders different pages based on current route
 */
function AppContent() {
  const { state } = useApp();

  /**
   * Renders the current page based on state.currentPage
   */
  const renderCurrentPage = () => {
    switch (state.currentPage) {
      case 'home':
        return <HomePage />;
      case 'bucket-list':
        return <BucketListPage />;
      case 'calendar':
        return <CalendarPage />;
      case 'activities':
        return <ActivitiesPage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <>
      {/* Header with navigation */}
      <Header />
      
      {/* Main content area */}
      <main id="app">
        {renderCurrentPage()}
      </main>
    </>
  );
}

/**
 * Root App component with context provider
 * Wraps the entire application with global state management
 */
export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}