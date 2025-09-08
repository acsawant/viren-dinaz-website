/**
 * AppContext.jsx
 * 
 * Global state management for the Viren & Dinaz website.
 * Manages bucket list items, calendar events, tic-tac-toe game state, 
 * and provides context to all components.
 * 
 * @author Claude Code
 */

import React, { createContext, useContext, useReducer, useEffect } from 'react';

// Initial application state
const initialState = {
  currentPage: 'home',
  bucketList: {
    vacation: JSON.parse(localStorage.getItem('bucketList_vacation') || '[]'),
    food: JSON.parse(localStorage.getItem('bucketList_food') || '[]'),
    movie: JSON.parse(localStorage.getItem('bucketList_movie') || '[]')
  },
  calendar: {
    events: JSON.parse(localStorage.getItem('calendar_events') || '[]'),
    currentMonth: new Date().getMonth(),
    currentYear: new Date().getFullYear()
  },
  ticTacToe: {
    board: Array(9).fill(''),
    currentPlayer: 'X',
    gameActive: true
  },
  mobileMenuOpen: false
};

// Action types
const ActionTypes = {
  SET_CURRENT_PAGE: 'SET_CURRENT_PAGE',
  ADD_BUCKET_ITEM: 'ADD_BUCKET_ITEM',
  REMOVE_BUCKET_ITEM: 'REMOVE_BUCKET_ITEM',
  ADD_CALENDAR_EVENT: 'ADD_CALENDAR_EVENT',
  REMOVE_CALENDAR_EVENT: 'REMOVE_CALENDAR_EVENT',
  SET_CALENDAR_MONTH: 'SET_CALENDAR_MONTH',
  MAKE_TICTACTOE_MOVE: 'MAKE_TICTACTOE_MOVE',
  RESET_TICTACTOE: 'RESET_TICTACTOE',
  TOGGLE_MOBILE_MENU: 'TOGGLE_MOBILE_MENU',
  CLOSE_MOBILE_MENU: 'CLOSE_MOBILE_MENU'
};

// Reducer function to handle state updates
function appReducer(state, action) {
  switch (action.type) {
    case ActionTypes.SET_CURRENT_PAGE:
      return { ...state, currentPage: action.payload };

    case ActionTypes.ADD_BUCKET_ITEM:
      const { category, text } = action.payload;
      const newItem = {
        id: Date.now(),
        text: text,
        dateAdded: new Date().toLocaleDateString()
      };
      const updatedBucketList = {
        ...state.bucketList,
        [category]: [...state.bucketList[category], newItem]
      };
      localStorage.setItem(`bucketList_${category}`, JSON.stringify(updatedBucketList[category]));
      return { ...state, bucketList: updatedBucketList };

    case ActionTypes.REMOVE_BUCKET_ITEM:
      const { category: removeCategory, id } = action.payload;
      const filteredBucketList = {
        ...state.bucketList,
        [removeCategory]: state.bucketList[removeCategory].filter(item => item.id !== id)
      };
      localStorage.setItem(`bucketList_${removeCategory}`, JSON.stringify(filteredBucketList[removeCategory]));
      return { ...state, bucketList: filteredBucketList };

    case ActionTypes.ADD_CALENDAR_EVENT:
      const newEvent = action.payload;
      const updatedEvents = [...state.calendar.events, newEvent];
      localStorage.setItem('calendar_events', JSON.stringify(updatedEvents));
      return {
        ...state,
        calendar: { ...state.calendar, events: updatedEvents }
      };

    case ActionTypes.REMOVE_CALENDAR_EVENT:
      const filteredEvents = state.calendar.events.filter(event => event.id !== action.payload);
      localStorage.setItem('calendar_events', JSON.stringify(filteredEvents));
      return {
        ...state,
        calendar: { ...state.calendar, events: filteredEvents }
      };

    case ActionTypes.SET_CALENDAR_MONTH:
      return {
        ...state,
        calendar: { ...state.calendar, ...action.payload }
      };

    case ActionTypes.MAKE_TICTACTOE_MOVE:
      const { index, player } = action.payload;
      const newBoard = [...state.ticTacToe.board];
      newBoard[index] = player;
      
      const gameWon = checkWin(newBoard);
      const boardFull = newBoard.every(cell => cell !== '');
      
      return {
        ...state,
        ticTacToe: {
          board: newBoard,
          currentPlayer: gameWon || boardFull ? state.ticTacToe.currentPlayer : (player === 'X' ? 'O' : 'X'),
          gameActive: !gameWon && !boardFull
        }
      };

    case ActionTypes.RESET_TICTACTOE:
      return {
        ...state,
        ticTacToe: {
          board: Array(9).fill(''),
          currentPlayer: 'X',
          gameActive: true
        }
      };

    case ActionTypes.TOGGLE_MOBILE_MENU:
      return { ...state, mobileMenuOpen: !state.mobileMenuOpen };

    case ActionTypes.CLOSE_MOBILE_MENU:
      return { ...state, mobileMenuOpen: false };

    default:
      return state;
  }
}

/**
 * Helper function to check for winning condition in Tic Tac Toe
 * @param {Array} board - Current game board state
 * @returns {boolean} - True if there's a winner
 */
function checkWin(board) {
  const winPatterns = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
    [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
    [0, 4, 8], [2, 4, 6] // diagonals
  ];

  return winPatterns.some(pattern => {
    const [a, b, c] = pattern;
    return board[a] && board[a] === board[b] && board[a] === board[c];
  });
}

// Create the context
const AppContext = createContext();

/**
 * AppProvider component that wraps the entire application
 * Provides global state and dispatch functions to all child components
 */
export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  // Close mobile menu on window resize (desktop view)
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 768 && state.mobileMenuOpen) {
        dispatch({ type: ActionTypes.CLOSE_MOBILE_MENU });
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [state.mobileMenuOpen]);

  return (
    <AppContext.Provider value={{ state, dispatch, ActionTypes }}>
      {children}
    </AppContext.Provider>
  );
}

/**
 * Custom hook to use the App context
 * @returns {Object} - State and dispatch from AppContext
 */
export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}