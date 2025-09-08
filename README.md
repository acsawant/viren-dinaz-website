# Viren & Dinaz Website 💕

A beautiful, interactive website for Viren and Dinaz to share memories, plan adventures, and have fun together.

## Features ✨

### 🏠 Home Page
- Welcoming hero section with personalized message
- Photo gallery with placeholders for memories
- Responsive design with beautiful gradients

### 📝 Bucket List
- **Vacation & Travel** - Plan your dream destinations
- **Foods to Try** - Discover new culinary adventures
- **Movies & Shows** - Keep track of entertainment
- One-click scheduling to calendar

### 📅 Calendar
- Interactive monthly calendar view
- Schedule bucket list items with beautiful date picker
- Event management with local storage
- Mobile-friendly interface

### 🎮 Activities
- **Drawing Board** - Collaborative drawing with touch support
- **Tic Tac Toe** - Classic game for two players
- Mobile-optimized controls

## Tech Stack 🛠️

- **Frontend**: React 19, Vite
- **Styling**: CSS3 with custom properties
- **Date Picker**: Flatpickr
- **Storage**: LocalStorage (ready for backend integration)
- **Mobile**: Touch-friendly, responsive design

## Getting Started 🚀

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd sandbox
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173`

## Project Structure 📁

```
src/
├── components/          # Reusable React components
│   ├── Header.jsx      # Navigation header
│   ├── DatePickerModal.jsx  # Date selection modal
│   ├── DrawingBoard.jsx     # Interactive canvas
│   └── TicTacToe.jsx        # Game component
├── pages/              # Page components
│   ├── HomePage.jsx    # Welcome and photos
│   ├── BucketListPage.jsx   # Bucket list management
│   ├── CalendarPage.jsx     # Calendar view
│   └── ActivitiesPage.jsx   # Games and activities
├── contexts/           # React Context for state
│   └── AppContext.jsx  # Global state management
├── utils/              # Helper functions
│   ├── dateUtils.js    # Date formatting utilities
│   └── notifications.js     # Toast notifications
└── hooks/              # Custom React hooks (future)
```

## Development Guidelines 👨‍💻

### Code Style
- Use functional React components with hooks
- Document all components with JSDoc comments
- Follow consistent naming conventions
- Keep components focused and reusable

### State Management
- Global state managed through React Context
- Local storage persistence for data
- Immutable state updates through reducers

### Mobile-First Design
- Responsive breakpoints at 768px and 480px
- Touch-friendly interactions
- Hamburger navigation for mobile

## Future Enhancements 🔮

- **Google Calendar Integration** - Sync events with Google Calendar
- **Real-time Collaboration** - Multi-user drawing and games
- **Photo Upload** - Replace placeholders with actual photos
- **User Authentication** - Secure personal data
- **Cloud Sync** - Backup data across devices

## Contributing 🤝

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License 📄

This project is created with ❤️ for Viren and Dinaz.

---

**Built with Claude Code** 🤖