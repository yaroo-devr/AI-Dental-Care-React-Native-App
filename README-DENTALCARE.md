# 🦷 DentalCare AI - Modern Dental Appointment & Health Tracking App

A beautiful, modern React Native application for managing dental appointments, tracking oral health, and getting AI-powered dental care tips.

## 📱 Features

### Core Functionality

- **Dashboard Screen** - Home screen with:

  - Personalized greeting and oral health score
  - Next appointment summary
  - Brushing streak tracker
  - Quick access to AI assistant
  - Daily oral care tips
  - Quick action buttons
  - Year summary statistics

- **Book Appointment Screen** - Multi-step appointment booking:

  - Select appointment type (Checkup, Cleaning, Root Canal, etc.)
  - Choose from available dentists
  - Pick date and time slots
  - Review and confirm booking
  - Get appointment QR code

- **Treatment History Screen** - Timeline view of past treatments:

  - Smart suggestions based on history
  - Health summary statistics
  - Detailed treatment cards
  - Timeline visualization
  - Treatment detail modal

- **AI Chat Screen** - Interactive dental assistant:
  - Natural language chatbot
  - Quick question shortcuts
  - Oral health tips
  - Preventive care suggestions
  - Real-time responses

## 🎨 Design System

### Color Palette

- **Primary**: `#2E7D32` (Deep green)
- **Background**: `#FFFFFF` (Pure white)
- **Accent**: `#E8F5E9` (Soft mint)
- **Text**: `#212121` (Dark gray)

### Design Principles

- Clean, minimal, clinic-style UI
- Soft shadows and rounded corners
- Smooth animations and transitions
- Accessible color contrast
- Intuitive navigation

## 🗂️ Project Structure

```
/dentalcare-ai
  /src
    /components          # Reusable UI components
      AppointmentCard.js
      DoctorCard.js
      TreatmentItem.js
      ChatBubble.js
      index.js           # Component barrel export
    /screens            # Main application screens
      DashboardScreen.js
      BookAppointmentScreen.js
      HistoryScreen.js
      ChatScreen.js
    /navigation         # Navigation configuration
      AppNavigator.js
    /utils              # Utility functions and constants
      colors.js          # Color palette
      dummyData.js       # Mock data
      helpers.js         # Helper functions
    /assets             # Images and icons
      /icons
      /images
  App.jsx               # Root component
  package.json
  README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js (>= 18)
- React Native development environment
- Android Studio (for Android) or Xcode (for iOS)

### Installation

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **iOS Setup** (macOS only)

   ```bash
   cd ios
   pod install
   cd ..
   ```

3. **Run the app**

   For Android:

   ```bash
   npm run android
   ```

   For iOS:

   ```bash
   npm run ios
   ```

## 📦 Dependencies

### Core Dependencies

- `react-native` - Core framework
- `react` - React library
- `@react-navigation/native` - Navigation
- `@react-navigation/bottom-tabs` - Tab navigation
- `@react-navigation/stack` - Stack navigation

### UI & UX

- `react-native-screens` - Native screens
- `react-native-safe-area-context` - Safe area handling
- `react-native-gesture-handler` - Gesture system
- `react-native-reanimated` - Smooth animations
- `lottie-react-native` - Lottie animations

### Utilities

- `@react-native-community/datetimepicker` - Date/time picker
- `react-native-vector-icons` - Icon library

## 🏗️ Architecture & Best Practices

### Component Design

- **Separation of Concerns**: Each component has a single responsibility
- **Props Validation**: Clear prop interfaces with default values
- **Reusability**: Components designed for multiple use cases
- **Performance**: Optimized with React.memo and proper key usage

### State Management

- Local state with React hooks
- Context API ready for global state
- Clean state update patterns

### Code Organization

- Feature-based folder structure
- Barrel exports for cleaner imports
- Utility functions separated from components
- Constants centralized in utils

### Styling

- StyleSheet.create for performance
- Consistent naming conventions
- Responsive design patterns
- Theme-based colors

### Data Flow

- Mock data separated in utility files
- Clear data transformations with helper functions
- Type-safe (ready for TypeScript)

## 🎯 Key Components

### AppointmentCard

Displays appointment information with two variants:

- `default`: Full appointment details
- `compact`: Condensed view

**Props:**

- `appointment` - Appointment data object
- `onPress` - Callback function
- `variant` - Display variant
- `style` - Additional styles

### DoctorCard

Shows doctor information with selection state.

**Props:**

- `doctor` - Doctor data object
- `onPress` - Selection callback
- `selected` - Selection state
- `style` - Additional styles

### TreatmentItem

Timeline item for treatment history.

**Props:**

- `treatment` - Treatment data
- `onPress` - Detail callback
- `isLast` - Last item indicator
- `style` - Additional styles

### ChatBubble

Message bubble for chat interface.

**Props:**

- `message` - Message text
- `sender` - 'user' or 'ai'
- `timestamp` - Message timestamp
- `style` - Additional styles

## 🔧 Utility Functions

### Helper Functions (`helpers.js`)

- `formatDate()` - Date formatting
- `daysUntil()` - Calculate days to date
- `getGreeting()` - Time-based greeting
- `generateTimeSlots()` - Generate appointment times
- `validateEmail()` - Email validation
- `validatePhone()` - Phone validation
- `getAIResponse()` - AI response logic
- `calculateHealthScore()` - Health score calculation

### Color Utilities (`colors.js`)

- Comprehensive color palette
- `addOpacity()` - Add transparency to colors

### Mock Data (`dummyData.js`)

- `DOCTORS` - Doctor profiles
- `APPOINTMENT_TYPES` - Service types
- `APPOINTMENTS` - Sample appointments
- `TREATMENT_HISTORY` - Past treatments
- `ORAL_CARE_TIPS` - Health tips
- `AI_CHAT_RESPONSES` - AI responses
- `CARE_STREAK` - Brushing streak data
- `HEALTH_STATS` - Health statistics

## 🎨 Customization

### Adding New Appointment Types

Edit `src/utils/dummyData.js`:

```javascript
APPOINTMENT_TYPES.push({
  id: '7',
  name: 'Whitening',
  duration: '60 min',
  description: 'Professional teeth whitening',
  icon: '✨',
});
```

### Changing Theme Colors

Edit `src/utils/colors.js`:

```javascript
export const COLORS = {
  primary: '#YOUR_COLOR',
  // ... other colors
};
```

### Adding New AI Responses

Edit `src/utils/dummyData.js`:

```javascript
AI_CHAT_RESPONSES.yourTopic = 'Your response here';
```

Then update `getAIResponse()` in `helpers.js`.

## 🧪 Testing

### Manual Testing Checklist

- [ ] Navigation between all screens
- [ ] Appointment booking flow (all steps)
- [ ] Date and time selection
- [ ] Doctor selection
- [ ] Treatment history display
- [ ] Chat functionality
- [ ] Modal interactions
- [ ] Back button navigation
- [ ] Input validation

## 🚀 Future Enhancements

### Phase 2 Features

- [ ] User authentication
- [ ] Real backend API integration
- [ ] Push notifications for appointments
- [ ] Payment integration
- [ ] Document upload (X-rays, reports)
- [ ] Prescription management
- [ ] Insurance integration
- [ ] Multi-language support

### Technical Improvements

- [ ] TypeScript migration
- [ ] Unit tests with Jest
- [ ] E2E tests with Detox
- [ ] Redux/MobX for state management
- [ ] Offline support
- [ ] Analytics integration
- [ ] Error boundary implementation
- [ ] Performance monitoring

## 📄 License

This project is for educational purposes.

## 👨‍💻 Development

### Code Style

- Follow React Native best practices
- Use functional components with hooks
- Maintain consistent indentation (2 spaces)
- Write clear comments for complex logic
- Use meaningful variable names

### Git Workflow

```bash
git checkout -b feature/your-feature
git commit -m "feat: add your feature"
git push origin feature/your-feature
```

## 🤝 Contributing

Contributions are welcome! Please follow the existing code style and architecture patterns.

## 📞 Support

For issues or questions, please open an issue in the repository.

---

**Built with ❤️ using React Native**
