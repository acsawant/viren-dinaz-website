/**
 * BucketListPage.jsx
 * 
 * Bucket list management page with categories for vacations, foods, and movies
 * Allows adding, removing, and scheduling items to calendar
 * 
 * @author Claude Code
 */

import React, { useState } from 'react';
import { useApp } from '../contexts/AppContext';
import DatePickerModal from '../components/DatePickerModal';

/**
 * Individual bucket list item component
 * @param {Object} props - Component properties
 * @param {Object} props.item - Bucket list item data
 * @param {string} props.category - Category of the item
 */
function BucketItem({ item, category }) {
  const { dispatch, ActionTypes } = useApp();
  const [showDatePicker, setShowDatePicker] = useState(false);

  /**
   * Removes item from bucket list
   */
  const handleRemove = () => {
    dispatch({ 
      type: ActionTypes.REMOVE_BUCKET_ITEM, 
      payload: { category, id: item.id } 
    });
  };

  /**
   * Opens date picker modal for scheduling
   */
  const handleAddToCalendar = () => {
    setShowDatePicker(true);
  };

  return (
    <>
      <div className="bucket-item">
        <span>{item.text}</span>
        <div>
          <button className="add-to-calendar" onClick={handleAddToCalendar}>
            📅 Add to Calendar
          </button>
          <button 
            onClick={handleRemove}
            style={{ 
              background: '#dc3545', 
              color: 'white', 
              border: 'none', 
              padding: '0.3rem 0.5rem', 
              borderRadius: '4px', 
              marginLeft: '0.5rem', 
              cursor: 'pointer' 
            }}
          >
            ×
          </button>
        </div>
      </div>

      {/* Date picker modal */}
      {showDatePicker && (
        <DatePickerModal
          itemText={item.text}
          category={category}
          itemId={item.id}
          onClose={() => setShowDatePicker(false)}
        />
      )}
    </>
  );
}

/**
 * Category component for organizing bucket list items
 * @param {Object} props - Component properties
 * @param {string} props.category - Category name (vacation, food, movie)
 * @param {string} props.title - Display title for the category
 * @param {string} props.icon - Emoji icon for the category
 * @param {string} props.placeholder - Placeholder text for input
 */
function BucketCategory({ category, title, icon, placeholder }) {
  const { state, dispatch, ActionTypes } = useApp();
  const [inputValue, setInputValue] = useState('');
  
  const items = state.bucketList[category] || [];

  /**
   * Handles adding new item to the category
   */
  const handleAddItem = () => {
    if (inputValue.trim()) {
      dispatch({ 
        type: ActionTypes.ADD_BUCKET_ITEM, 
        payload: { category, text: inputValue.trim() } 
      });
      setInputValue('');
    }
  };

  /**
   * Handles enter key press in input
   */
  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleAddItem();
    }
  };

  return (
    <div className="category">
      <h3>{icon} {title}</h3>
      
      {/* List of items in this category */}
      <div className="bucket-items">
        {items.map(item => (
          <BucketItem key={item.id} item={item} category={category} />
        ))}
      </div>

      {/* Add new item form */}
      <div className="add-item-form">
        <input 
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder={placeholder}
        />
        <button onClick={handleAddItem}>Add</button>
      </div>
    </div>
  );
}

/**
 * Main bucket list page component
 */
export default function BucketListPage() {
  return (
    <section className="page active">
      <h2 className="page-title">Our Bucket List</h2>
      
      <div className="bucket-categories">
        {/* Vacation category */}
        <BucketCategory 
          category="vacation"
          title="Vacations & Travel"
          icon="🏝️"
          placeholder="Add a vacation idea..."
        />
        
        {/* Food category */}
        <BucketCategory 
          category="food"
          title="Foods to Try"
          icon="🍽️"
          placeholder="Add a food to try..."
        />
        
        {/* Movie category */}
        <BucketCategory 
          category="movie"
          title="Movies & Shows"
          icon="🎬"
          placeholder="Add a movie or show..."
        />
      </div>
    </section>
  );
}