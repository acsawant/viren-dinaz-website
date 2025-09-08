/**
 * Header.jsx
 * 
 * Main navigation header component with responsive hamburger menu
 * Handles page navigation and mobile menu interactions
 * 
 * @author Claude Code
 */

import React, { useEffect } from 'react';
import { useApp } from '../contexts/AppContext';

/**
 * Header component with navigation
 * Features responsive design with hamburger menu for mobile
 */
export default function Header() {
  const { state, dispatch, ActionTypes } = useApp();

  /**
   * Handles page navigation
   * @param {string} pageName - Name of the page to navigate to
   */
  const handleNavigation = (pageName) => {
    dispatch({ type: ActionTypes.SET_CURRENT_PAGE, payload: pageName });
    
    // Close mobile menu on navigation
    if (window.innerWidth <= 768) {
      dispatch({ type: ActionTypes.CLOSE_MOBILE_MENU });
    }
  };

  /**
   * Toggles the mobile menu open/closed
   */
  const toggleMobileMenu = (e) => {
    e.stopPropagation();
    dispatch({ type: ActionTypes.TOGGLE_MOBILE_MENU });
  };

  // Close mobile menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (window.innerWidth <= 768 && 
          state.mobileMenuOpen && 
          !e.target.closest('.navigation') && 
          !e.target.closest('.hamburger')) {
        dispatch({ type: ActionTypes.CLOSE_MOBILE_MENU });
      }
    };

    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, [state.mobileMenuOpen, dispatch, ActionTypes]);

  return (
    <header className="header">
      <div className="header-content">
        <h1 className="site-title">Viren & Dinaz</h1>
        
        {/* Hamburger menu button for mobile */}
        <button 
          className={`hamburger ${state.mobileMenuOpen ? 'active' : ''}`}
          onClick={toggleMobileMenu}
          aria-label="Toggle navigation menu"
        >
          <span className="hamburger-line"></span>
          <span className="hamburger-line"></span>
          <span className="hamburger-line"></span>
        </button>

        {/* Navigation menu */}
        <nav className={`navigation ${state.mobileMenuOpen ? 'active' : ''}`}>
          <button 
            className={`nav-btn ${state.currentPage === 'home' ? 'active' : ''}`}
            onClick={() => handleNavigation('home')}
          >
            Home
          </button>
          <button 
            className={`nav-btn ${state.currentPage === 'bucket-list' ? 'active' : ''}`}
            onClick={() => handleNavigation('bucket-list')}
          >
            Bucket List
          </button>
          <button 
            className={`nav-btn ${state.currentPage === 'calendar' ? 'active' : ''}`}
            onClick={() => handleNavigation('calendar')}
          >
            Calendar
          </button>
          <button 
            className={`nav-btn ${state.currentPage === 'activities' ? 'active' : ''}`}
            onClick={() => handleNavigation('activities')}
          >
            Activities
          </button>
        </nav>
      </div>
    </header>
  );
}