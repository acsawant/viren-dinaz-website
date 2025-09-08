// Viren & Dinaz Website - Main Application
import flatpickr from 'flatpickr';
import 'flatpickr/dist/flatpickr.min.css';

// Global state management
const state = {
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
  }
};

// Navigation System
function initNavigation() {
  const navButtons = document.querySelectorAll('.nav-btn');
  const hamburger = document.getElementById('hamburger-btn');
  const navigation = document.getElementById('navigation');

  navButtons.forEach(button => {
    button.addEventListener('click', () => {
      const targetPage = button.getAttribute('data-page');
      showPage(targetPage);
      // Close mobile menu when nav item is clicked
      if (window.innerWidth <= 768) {
        closeMobileMenu();
      }
    });
  });

  // Hamburger menu functionality
  hamburger.addEventListener('click', (e) => {
    e.stopPropagation();
    toggleMobileMenu();
  });

  // Close menu when clicking outside
  document.addEventListener('click', (e) => {
    if (window.innerWidth <= 768 && 
        !navigation.contains(e.target) && 
        !hamburger.contains(e.target) &&
        navigation.classList.contains('active')) {
      closeMobileMenu();
    }
  });

  // Handle window resize
  window.addEventListener('resize', () => {
    if (window.innerWidth > 768) {
      closeMobileMenu();
    }
  });
}

function toggleMobileMenu() {
  const hamburger = document.getElementById('hamburger-btn');
  const navigation = document.getElementById('navigation');
  
  hamburger.classList.toggle('active');
  navigation.classList.toggle('active');
}

function closeMobileMenu() {
  const hamburger = document.getElementById('hamburger-btn');
  const navigation = document.getElementById('navigation');
  
  hamburger.classList.remove('active');
  navigation.classList.remove('active');
}

function showPage(pageName) {
  document.querySelectorAll('.page').forEach(page => page.classList.remove('active'));
  document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));
  
  document.getElementById(`${pageName}-page`).classList.add('active');
  document.querySelector(`[data-page="${pageName}"]`).classList.add('active');
  
  state.currentPage = pageName;

  if (pageName === 'calendar') {
    renderCalendar();
  } else if (pageName === 'activities') {
    initActivities();
  }
}

// Bucket List Functionality
function initBucketList() {
  renderBucketItems();
  window.addBucketItem = addBucketItem;
}

function addBucketItem(category) {
  const input = document.getElementById(`${category}-input`);
  const text = input.value.trim();
  
  if (text) {
    state.bucketList[category].push({
      id: Date.now(),
      text: text,
      dateAdded: new Date().toLocaleDateString()
    });
    
    localStorage.setItem(`bucketList_${category}`, JSON.stringify(state.bucketList[category]));
    input.value = '';
    renderBucketItems();
  }
}

function renderBucketItems() {
  Object.keys(state.bucketList).forEach(category => {
    const container = document.getElementById(`${category}-items`);
    container.innerHTML = state.bucketList[category].map(item => `
      <div class="bucket-item">
        <span>${item.text}</span>
        <div>
          <button class="add-to-calendar" onclick="addToCalendar('${category}', ${item.id}, '${item.text}')">📅 Add to Calendar</button>
          <button onclick="removeBucketItem('${category}', ${item.id})" style="background: #dc3545; color: white; border: none; padding: 0.3rem 0.5rem; border-radius: 4px; margin-left: 0.5rem; cursor: pointer;">×</button>
        </div>
      </div>
    `).join('');
  });
}

function removeBucketItem(category, id) {
  state.bucketList[category] = state.bucketList[category].filter(item => item.id !== id);
  localStorage.setItem(`bucketList_${category}`, JSON.stringify(state.bucketList[category]));
  renderBucketItems();
}

function addToCalendar(category, itemId, text) {
  // Create a modal for the date picker
  const modal = document.createElement('div');
  modal.className = 'date-picker-modal';
  modal.innerHTML = `
    <div class="date-picker-content">
      <h3>Schedule "${text}"</h3>
      <p>Choose a date:</p>
      <input type="text" id="date-picker-input" placeholder="Select date..." readonly>
      <div class="date-picker-buttons">
        <button id="confirm-date" class="confirm-btn">Add to Calendar</button>
        <button id="cancel-date" class="cancel-btn">Cancel</button>
      </div>
    </div>
  `;
  
  document.body.appendChild(modal);
  
  // Initialize Flatpickr
  const dateInput = document.getElementById('date-picker-input');
  const fp = flatpickr(dateInput, {
    dateFormat: "Y-m-d",
    minDate: "today",
    allowInput: false,
    clickOpens: true,
    mobile: true, // Enable mobile-friendly interface
    theme: "material_red" // Use a red theme to match our color scheme
  });
  
  // Open the date picker immediately
  setTimeout(() => fp.open(), 100);
  
  // Handle confirm button
  document.getElementById('confirm-date').addEventListener('click', () => {
    const selectedDate = dateInput.value;
    if (selectedDate) {
      const event = {
        id: Date.now(),
        title: text,
        date: selectedDate,
        category: category,
        bucketItemId: itemId
      };
      
      state.calendar.events.push(event);
      localStorage.setItem('calendar_events', JSON.stringify(state.calendar.events));
      
      // Show success message
      showNotification(`"${text}" has been added to your calendar for ${selectedDate}!`);
      
      if (state.currentPage === 'calendar') {
        renderCalendar();
      }
      
      closeDatePicker();
    } else {
      showNotification('Please select a date first', 'error');
    }
  });
  
  // Handle cancel button
  document.getElementById('cancel-date').addEventListener('click', closeDatePicker);
  
  // Close on modal background click
  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      closeDatePicker();
    }
  });
  
  function closeDatePicker() {
    fp.destroy();
    document.body.removeChild(modal);
  }
}

function isValidDate(dateStr) {
  const regex = /^\d{4}-\d{2}-\d{2}$/;
  if (!regex.test(dateStr)) return false;
  const date = new Date(dateStr);
  return date.getTime() && date.toISOString().slice(0, 10) === dateStr;
}

function showNotification(message, type = 'success') {
  const notification = document.createElement('div');
  notification.className = `notification ${type}`;
  notification.textContent = message;
  
  document.body.appendChild(notification);
  
  // Trigger animation
  setTimeout(() => notification.classList.add('show'), 100);
  
  // Remove after 3 seconds
  setTimeout(() => {
    notification.classList.remove('show');
    setTimeout(() => {
      if (notification.parentNode) {
        document.body.removeChild(notification);
      }
    }, 300);
  }, 3000);
}

// Calendar Functionality
function initCalendar() {
  document.getElementById('prev-month').addEventListener('click', () => {
    state.calendar.currentMonth--;
    if (state.calendar.currentMonth < 0) {
      state.calendar.currentMonth = 11;
      state.calendar.currentYear--;
    }
    renderCalendar();
  });

  document.getElementById('next-month').addEventListener('click', () => {
    state.calendar.currentMonth++;
    if (state.calendar.currentMonth > 11) {
      state.calendar.currentMonth = 0;
      state.calendar.currentYear++;
    }
    renderCalendar();
  });
}

function renderCalendar() {
  const monthNames = ['January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'];
  
  document.getElementById('current-month').textContent = 
    `${monthNames[state.calendar.currentMonth]} ${state.calendar.currentYear}`;

  const firstDay = new Date(state.calendar.currentYear, state.calendar.currentMonth, 1).getDay();
  const daysInMonth = new Date(state.calendar.currentYear, state.calendar.currentMonth + 1, 0).getDate();

  const calendarGrid = document.getElementById('calendar-grid');
  calendarGrid.innerHTML = '';

  const dayHeaders = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  dayHeaders.forEach(day => {
    const dayHeader = document.createElement('div');
    dayHeader.className = 'calendar-day-header';
    dayHeader.textContent = day;
    dayHeader.style.fontWeight = 'bold';
    dayHeader.style.background = 'var(--pinkish)';
    calendarGrid.appendChild(dayHeader);
  });

  for (let i = 0; i < firstDay; i++) {
    const emptyDay = document.createElement('div');
    emptyDay.className = 'calendar-day';
    emptyDay.style.opacity = '0.3';
    calendarGrid.appendChild(emptyDay);
  }

  for (let day = 1; day <= daysInMonth; day++) {
    const dayElement = document.createElement('div');
    dayElement.className = 'calendar-day';
    dayElement.textContent = day;

    const dateStr = `${state.calendar.currentYear}-${String(state.calendar.currentMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    const hasEvent = state.calendar.events.some(event => event.date === dateStr);
    
    if (hasEvent) {
      dayElement.classList.add('has-event');
    }

    calendarGrid.appendChild(dayElement);
  }

  renderScheduledItems();
}

function renderScheduledItems() {
  const scheduledList = document.getElementById('scheduled-list');
  const sortedEvents = state.calendar.events.sort((a, b) => new Date(a.date) - new Date(b.date));
  
  scheduledList.innerHTML = sortedEvents.map(event => `
    <div class="scheduled-item" style="padding: 1rem; margin: 0.5rem 0; background: var(--off-white); border-radius: 8px; border-left: 4px solid var(--soft-red);">
      <strong>${event.title}</strong>
      <br>
      <span style="color: var(--text-dark); opacity: 0.7;">${event.date} • ${event.category}</span>
      <button onclick="removeCalendarEvent(${event.id})" style="float: right; background: #dc3545; color: white; border: none; padding: 0.3rem 0.5rem; border-radius: 4px; cursor: pointer;">Remove</button>
    </div>
  `).join('') || '<p style="text-align: center; opacity: 0.6;">No scheduled activities yet.</p>';
}

function removeCalendarEvent(eventId) {
  state.calendar.events = state.calendar.events.filter(event => event.id !== eventId);
  localStorage.setItem('calendar_events', JSON.stringify(state.calendar.events));
  renderCalendar();
}

// Activities Page
function initActivities() {
  initDrawingBoard();
  initTicTacToe();
}

// Drawing Board
function initDrawingBoard() {
  const canvas = document.getElementById('drawing-canvas');
  const ctx = canvas.getContext('2d');
  const colorPicker = document.getElementById('color-picker');
  const brushSize = document.getElementById('brush-size');
  const clearBtn = document.getElementById('clear-canvas');

  let isDrawing = false;

  // Mouse events
  canvas.addEventListener('mousedown', startDrawing);
  canvas.addEventListener('mousemove', draw);
  canvas.addEventListener('mouseup', stopDrawing);
  canvas.addEventListener('mouseout', stopDrawing);

  // Touch events for mobile
  canvas.addEventListener('touchstart', handleTouch);
  canvas.addEventListener('touchmove', handleTouch);
  canvas.addEventListener('touchend', stopDrawing);

  clearBtn.addEventListener('click', () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  });

  function startDrawing(e) {
    isDrawing = true;
    draw(e);
  }

  function handleTouch(e) {
    e.preventDefault();
    const touch = e.touches[0];
    const mouseEvent = new MouseEvent(e.type === 'touchstart' ? 'mousedown' : 
                                     e.type === 'touchmove' ? 'mousemove' : 'mouseup', {
      clientX: touch.clientX,
      clientY: touch.clientY
    });
    
    if (e.type === 'touchstart') {
      startDrawing(mouseEvent);
    } else if (e.type === 'touchmove') {
      draw(mouseEvent);
    }
  }

  function draw(e) {
    if (!isDrawing) return;

    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    ctx.lineWidth = brushSize.value;
    ctx.lineCap = 'round';
    ctx.strokeStyle = colorPicker.value;

    ctx.lineTo(x, y);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x, y);
  }

  function stopDrawing() {
    if (isDrawing) {
      ctx.beginPath();
      isDrawing = false;
    }
  }
}

// Tic Tac Toe Game
function initTicTacToe() {
  const resetBtn = document.getElementById('reset-game');

  renderTicTacToeBoard();

  resetBtn.addEventListener('click', resetTicTacToe);
}

function renderTicTacToeBoard() {
  const gameBoard = document.getElementById('game-board');
  gameBoard.innerHTML = '';

  for (let i = 0; i < 9; i++) {
    const cell = document.createElement('div');
    cell.className = 'game-cell';
    cell.textContent = state.ticTacToe.board[i];
    cell.addEventListener('click', () => makeMove(i));
    
    if (!state.ticTacToe.gameActive || state.ticTacToe.board[i] !== '') {
      cell.classList.add('disabled');
    }
    
    gameBoard.appendChild(cell);
  }

  updateGameStatus();
}

function makeMove(index) {
  if (state.ticTacToe.board[index] !== '' || !state.ticTacToe.gameActive) {
    return;
  }

  state.ticTacToe.board[index] = state.ticTacToe.currentPlayer;
  
  if (checkWin()) {
    state.ticTacToe.gameActive = false;
  } else if (state.ticTacToe.board.every(cell => cell !== '')) {
    state.ticTacToe.gameActive = false;
  } else {
    state.ticTacToe.currentPlayer = state.ticTacToe.currentPlayer === 'X' ? 'O' : 'X';
  }

  renderTicTacToeBoard();
}

function checkWin() {
  const winPatterns = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
    [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
    [0, 4, 8], [2, 4, 6] // diagonals
  ];

  return winPatterns.some(pattern => {
    const [a, b, c] = pattern;
    return state.ticTacToe.board[a] && 
           state.ticTacToe.board[a] === state.ticTacToe.board[b] && 
           state.ticTacToe.board[a] === state.ticTacToe.board[c];
  });
}

function updateGameStatus() {
  const gameStatus = document.getElementById('game-status');
  
  if (!state.ticTacToe.gameActive) {
    if (state.ticTacToe.board.every(cell => cell !== '')) {
      if (checkWin()) {
        const winner = state.ticTacToe.currentPlayer;
        gameStatus.textContent = `Player ${winner} wins! 🎉`;
      } else {
        gameStatus.textContent = "It's a tie! 🤝";
      }
    } else {
      gameStatus.textContent = `Player ${state.ticTacToe.currentPlayer} wins! 🎉`;
    }
  } else {
    gameStatus.textContent = `Player ${state.ticTacToe.currentPlayer}'s turn`;
  }
}

function resetTicTacToe() {
  state.ticTacToe = {
    board: Array(9).fill(''),
    currentPlayer: 'X',
    gameActive: true
  };
  renderTicTacToeBoard();
}

// Global functions for HTML onclick handlers
window.addBucketItem = addBucketItem;
window.removeBucketItem = removeBucketItem;
window.addToCalendar = addToCalendar;
window.removeCalendarEvent = removeCalendarEvent;

// Initialize the application
document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  initBucketList();
  initCalendar();
  renderCalendar();
});
