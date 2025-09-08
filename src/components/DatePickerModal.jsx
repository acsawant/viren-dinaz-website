/**
 * DatePickerModal.jsx
 * 
 * Modal component with Flatpickr date picker for scheduling bucket list items
 * Features mobile-friendly interface and custom styling
 * 
 * @author Claude Code
 */

import React, { useEffect, useRef } from 'react';
import flatpickr from 'flatpickr';
import 'flatpickr/dist/flatpickr.min.css';
import { showNotification } from '../utils/notifications';
import { useApp } from '../contexts/AppContext';

/**
 * DatePickerModal component
 * @param {Object} props - Component properties
 * @param {string} props.itemText - Text of the bucket list item to schedule
 * @param {string} props.category - Category of the bucket list item
 * @param {number} props.itemId - ID of the bucket list item
 * @param {function} props.onClose - Function to call when modal closes
 */
export default function DatePickerModal({ itemText, category, itemId, onClose }) {
  const { dispatch, ActionTypes } = useApp();
  const dateInputRef = useRef(null);
  const flatpickrRef = useRef(null);

  useEffect(() => {
    // Initialize Flatpickr date picker
    if (dateInputRef.current) {
      flatpickrRef.current = flatpickr(dateInputRef.current, {
        dateFormat: "Y-m-d",
        minDate: "today",
        allowInput: false,
        clickOpens: true,
        mobile: true, // Enable mobile-friendly interface
        theme: "material_red" // Use red theme to match design
      });

      // Open the date picker after a brief delay
      setTimeout(() => flatpickrRef.current?.open(), 100);
    }

    // Cleanup function
    return () => {
      if (flatpickrRef.current) {
        flatpickrRef.current.destroy();
      }
    };
  }, []);

  /**
   * Handles the confirmation of date selection
   */
  const handleConfirm = () => {
    const selectedDate = dateInputRef.current?.value;
    
    if (selectedDate) {
      const event = {
        id: Date.now(),
        title: itemText,
        date: selectedDate,
        category: category,
        bucketItemId: itemId
      };
      
      dispatch({ type: ActionTypes.ADD_CALENDAR_EVENT, payload: event });
      showNotification(`"${itemText}" has been added to your calendar for ${selectedDate}!`);
      onClose();
    } else {
      showNotification('Please select a date first', 'error');
    }
  };

  /**
   * Handles clicks on the modal backdrop
   */
  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div className="date-picker-modal" onClick={handleBackdropClick}>
      <div className="date-picker-content">
        <h3>Schedule "{itemText}"</h3>
        <p>Choose a date:</p>
        
        <input 
          ref={dateInputRef}
          type="text" 
          placeholder="Select date..." 
          readOnly
        />
        
        <div className="date-picker-buttons">
          <button className="confirm-btn" onClick={handleConfirm}>
            Add to Calendar
          </button>
          <button className="cancel-btn" onClick={onClose}>
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}