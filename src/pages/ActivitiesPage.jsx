/**
 * ActivitiesPage.jsx
 * 
 * Interactive activities page featuring drawing board and tic-tac-toe game
 * Provides entertainment and collaborative features for users
 * 
 * @author Claude Code
 */

import React from 'react';
import DrawingBoard from '../components/DrawingBoard';
import TicTacToe from '../components/TicTacToe';

/**
 * Main activities page component
 * Contains drawing board and tic-tac-toe game
 */
export default function ActivitiesPage() {
  return (
    <section className="page active">
      <h2 className="page-title">Fun Activities</h2>
      
      <div className="activities-container">
        {/* Drawing board component */}
        <DrawingBoard />
        
        {/* Tic-tac-toe game component */}
        <TicTacToe />
      </div>
    </section>
  );
}