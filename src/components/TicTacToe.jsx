/**
 * TicTacToe.jsx
 * 
 * Interactive Tic Tac Toe game component for two players
 * Features win detection, game state management, and reset functionality
 * 
 * @author Claude Code
 */

import React from 'react';
import { useApp } from '../contexts/AppContext';

/**
 * Individual game cell component
 * @param {Object} props - Component properties
 * @param {number} props.index - Cell index (0-8)
 * @param {string} props.value - Cell value ('X', 'O', or empty)
 * @param {function} props.onClick - Click handler for the cell
 * @param {boolean} props.disabled - Whether the cell is disabled
 */
function GameCell({ index, value, onClick, disabled }) {
  return (
    <div 
      className={`game-cell ${disabled ? 'disabled' : ''}`}
      onClick={() => !disabled && onClick(index)}
    >
      {value}
    </div>
  );
}

/**
 * Main Tic Tac Toe game component
 */
export default function TicTacToe() {
  const { state, dispatch, ActionTypes } = useApp();
  const { ticTacToe } = state;

  /**
   * Handle a move in the game
   * @param {number} index - Index of the cell clicked
   */
  const handleMove = (index) => {
    // Don't allow moves if game is over or cell is occupied
    if (!ticTacToe.gameActive || ticTacToe.board[index] !== '') {
      return;
    }

    dispatch({
      type: ActionTypes.MAKE_TICTACTOE_MOVE,
      payload: { index, player: ticTacToe.currentPlayer }
    });
  };

  /**
   * Reset the game to initial state
   */
  const handleReset = () => {
    dispatch({ type: ActionTypes.RESET_TICTACTOE });
  };

  /**
   * Check if there's a winner and return game status message
   */
  const getGameStatus = () => {
    // Helper function to check winning patterns
    const checkWin = (board) => {
      const winPatterns = [
        [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
        [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
        [0, 4, 8], [2, 4, 6] // diagonals
      ];

      return winPatterns.some(pattern => {
        const [a, b, c] = pattern;
        return board[a] && board[a] === board[b] && board[a] === board[c];
      });
    };

    const hasWinner = checkWin(ticTacToe.board);
    const boardFull = ticTacToe.board.every(cell => cell !== '');

    if (!ticTacToe.gameActive) {
      if (hasWinner) {
        // Determine winner (the player who just moved)
        const winner = ticTacToe.currentPlayer;
        return `Player ${winner} wins! 🎉`;
      } else if (boardFull) {
        return "It's a tie! 🤝";
      }
    }
    
    return `Player ${ticTacToe.currentPlayer}'s turn`;
  };

  return (
    <div className="activity-section">
      <h3>Tic Tac Toe</h3>
      
      {/* Game board grid */}
      <div className="game-board">
        {ticTacToe.board.map((cell, index) => (
          <GameCell
            key={index}
            index={index}
            value={cell}
            onClick={handleMove}
            disabled={!ticTacToe.gameActive || cell !== ''}
          />
        ))}
      </div>
      
      {/* Game info and controls */}
      <div className="game-info">
        <p style={{
          fontSize: '1.2rem',
          fontWeight: '600',
          color: 'var(--primary-red)',
          margin: '1rem 0'
        }}>
          {getGameStatus()}
        </p>
        
        <button 
          onClick={handleReset}
          style={{
            background: 'var(--soft-red)',
            color: 'white',
            border: 'none',
            padding: '0.8rem 1.5rem',
            borderRadius: '8px',
            cursor: 'pointer',
            fontWeight: '500'
          }}
        >
          New Game
        </button>
      </div>
    </div>
  );
}