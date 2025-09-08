/**
 * HomePage.jsx
 * 
 * Welcome page for Viren & Dinaz website
 * Features hero section and photo gallery placeholders
 * 
 * @author Claude Code
 */

import React from 'react';

/**
 * PhotoPlaceholder component for individual photo slots
 * @param {Object} props - Component properties
 * @param {number} props.number - Photo number for display
 */
function PhotoPlaceholder({ number }) {
  return (
    <div className="photo-placeholder">
      <div className="photo-icon">📷</div>
      <p>Photo {number}</p>
    </div>
  );
}

/**
 * Home page component with welcome message and photo gallery
 */
export default function HomePage() {
  return (
    <section className="page active">
      {/* Hero section with welcome message */}
      <div className="hero-section">
        <h2 className="page-title">Welcome to Our Space</h2>
        <p className="hero-description">
          A special place for Viren and Dinaz to share memories, plan adventures, and have fun together.
        </p>
      </div>
      
      {/* Photo gallery section */}
      <div className="photo-gallery">
        <h3>Our Memories</h3>
        <div className="photo-grid">
          {/* Generate 4 photo placeholders */}
          {[1, 2, 3, 4].map(number => (
            <PhotoPlaceholder key={number} number={number} />
          ))}
        </div>
      </div>
    </section>
  );
}