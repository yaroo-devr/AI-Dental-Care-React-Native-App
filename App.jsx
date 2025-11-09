/**
 * DentalCare AI App
 * A modern dental appointment & health tracking application
 * 
 * Features:
 * - Dashboard with appointment overview and health stats
 * - Book appointments with date/time picker
 * - Treatment history timeline
 * - AI-powered dental assistant chatbot
 * 
 * Architecture:
 * - Component-based design with reusable UI components
 * - React Navigation for screen management
 * - Utility functions for data formatting and validation
 * - Mock data for development and testing
 */

import React from 'react';
import 'react-native-gesture-handler';
import AppNavigator from './src/navigation/AppNavigator';

const App = () => {
  return <AppNavigator />;
};

export default App;