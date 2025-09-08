/**
 * CalendarPage.jsx
 * 
 * Interactive calendar page for viewing and managing scheduled activities
 * Features month navigation and event management
 * 
 * @author Claude Code
 */

import React, { useMemo } from 'react';
import { useApp } from '../contexts/AppContext';
import { getMonthNames, getDayNames, formatEventDate } from '../utils/dateUtils';

/**
 * Calendar day component
 * @param {Object} props - Component properties
 * @param {number|null} props.day - Day number (null for empty cells)
 * @param {boolean} props.hasEvent - Whether this day has events
 */
function CalendarDay({ day, hasEvent }) {
  if (!day) {
    return <div className="calendar-day" style={{ opacity: '0.3' }}></div>;
  }

  return (
    <div className={`calendar-day ${hasEvent ? 'has-event' : ''}`}>
      {day}
    </div>
  );
}

/**
 * Scheduled event item component
 * @param {Object} props - Component properties
 * @param {Object} props.event - Event data
 * @param {function} props.onRemove - Function to call when removing event
 */
function ScheduledItem({ event, onRemove }) {
  return (
    <div className="scheduled-item" style={{
      padding: '1rem',
      margin: '0.5rem 0',
      background: 'var(--off-white)',
      borderRadius: '8px',
      borderLeft: '4px solid var(--soft-red)'
    }}>
      <strong>{event.title}</strong>
      <br />
      <span style={{ color: 'var(--text-dark)', opacity: '0.7' }}>
        {formatEventDate(event.date)} • {event.category}
      </span>
      <button 
        onClick={() => onRemove(event.id)}
        style={{
          float: 'right',
          background: '#dc3545',
          color: 'white',
          border: 'none',
          padding: '0.3rem 0.5rem',
          borderRadius: '4px',
          cursor: 'pointer'
        }}
      >
        Remove
      </button>
    </div>
  );
}

/**
 * Main calendar page component
 */
export default function CalendarPage() {
  const { state, dispatch, ActionTypes } = useApp();
  const { calendar } = state;
  const monthNames = getMonthNames();
  const dayNames = getDayNames();

  /**
   * Navigate to previous month
   */
  const handlePrevMonth = () => {
    let newMonth = calendar.currentMonth - 1;
    let newYear = calendar.currentYear;
    
    if (newMonth < 0) {
      newMonth = 11;
      newYear--;
    }
    
    dispatch({
      type: ActionTypes.SET_CALENDAR_MONTH,
      payload: { currentMonth: newMonth, currentYear: newYear }
    });
  };

  /**
   * Navigate to next month
   */
  const handleNextMonth = () => {
    let newMonth = calendar.currentMonth + 1;
    let newYear = calendar.currentYear;
    
    if (newMonth > 11) {
      newMonth = 0;
      newYear++;
    }
    
    dispatch({
      type: ActionTypes.SET_CALENDAR_MONTH,
      payload: { currentMonth: newMonth, currentYear: newYear }
    });
  };

  /**
   * Remove an event from the calendar
   * @param {number} eventId - ID of event to remove
   */
  const handleRemoveEvent = (eventId) => {
    dispatch({ type: ActionTypes.REMOVE_CALENDAR_EVENT, payload: eventId });
  };

  // Memoized calendar grid calculation
  const calendarGrid = useMemo(() => {
    const firstDay = new Date(calendar.currentYear, calendar.currentMonth, 1).getDay();
    const daysInMonth = new Date(calendar.currentYear, calendar.currentMonth + 1, 0).getDate();
    const grid = [];

    // Add day headers
    dayNames.forEach(day => {
      grid.push(
        <div 
          key={`header-${day}`}
          className="calendar-day-header"
          style={{ 
            fontWeight: 'bold', 
            background: 'var(--pinkish)',
            padding: '1rem',
            textAlign: 'center'
          }}
        >
          {day}
        </div>
      );
    });

    // Add empty days before first day of month
    for (let i = 0; i < firstDay; i++) {
      grid.push(<CalendarDay key={`empty-${i}`} day={null} hasEvent={false} />);
    }

    // Add days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      const dateStr = `${calendar.currentYear}-${String(calendar.currentMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
      const hasEvent = calendar.events.some(event => event.date === dateStr);
      
      grid.push(
        <CalendarDay 
          key={`day-${day}`}
          day={day} 
          hasEvent={hasEvent} 
        />
      );
    }

    return grid;
  }, [calendar.currentMonth, calendar.currentYear, calendar.events, dayNames]);

  // Sort events by date for display
  const sortedEvents = useMemo(() => {
    return [...calendar.events].sort((a, b) => new Date(a.date) - new Date(b.date));
  }, [calendar.events]);

  return (
    <section className="page active">
      <h2 className="page-title">Our Calendar</h2>
      
      {/* Calendar container */}
      <div className="calendar-container">
        {/* Calendar header with navigation */}
        <div className="calendar-header">
          <button onClick={handlePrevMonth}>&lt;</button>
          <h3>
            {monthNames[calendar.currentMonth]} {calendar.currentYear}
          </h3>
          <button onClick={handleNextMonth}>&gt;</button>
        </div>
        
        {/* Calendar grid */}
        <div className="calendar-grid">
          {calendarGrid}
        </div>
      </div>
      
      {/* Scheduled items section */}
      <div className="scheduled-items">
        <h3>Scheduled Activities</h3>
        <div>
          {sortedEvents.length > 0 ? (
            sortedEvents.map(event => (
              <ScheduledItem 
                key={event.id} 
                event={event} 
                onRemove={handleRemoveEvent}
              />
            ))
          ) : (
            <p style={{ textAlign: 'center', opacity: '0.6' }}>
              No scheduled activities yet.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}