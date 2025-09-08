/**
 * notifications.js
 * 
 * Utility functions for showing toast notifications
 * Provides consistent notification system across the app
 * 
 * @author Claude Code
 */

/**
 * Shows a toast notification to the user
 * @param {string} message - Message to display
 * @param {string} type - Type of notification ('success' | 'error' | 'info')
 */
export function showNotification(message, type = 'success') {
  const notification = document.createElement('div');
  notification.className = `notification ${type}`;
  notification.textContent = message;
  
  document.body.appendChild(notification);
  
  // Trigger show animation after a brief delay
  setTimeout(() => notification.classList.add('show'), 100);
  
  // Remove notification after 3 seconds
  setTimeout(() => {
    notification.classList.remove('show');
    setTimeout(() => {
      if (notification.parentNode) {
        document.body.removeChild(notification);
      }
    }, 300);
  }, 3000);
}