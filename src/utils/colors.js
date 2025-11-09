/**
 * Color Palette for DentalCare AI App
 * Following a clean, clinical aesthetic with mint green accents
 */

export const COLORS = {
    // Primary Colors
    primary: '#2E7D32',        // Deep green for primary actions
    primaryLight: '#4CAF50',   // Lighter green for hover states
    primaryDark: '#1B5E20',    // Darker green for emphasis

    // Background Colors
    background: '#FFFFFF',     // Pure white background
    backgroundMint: '#E8F5E9', // Soft mint background
    backgroundGray: '#F5F5F5', // Light gray for cards

    // Text Colors
    textPrimary: '#212121',    // Primary text (dark gray)
    textSecondary: '#757575',  // Secondary text (medium gray)
    textLight: '#9E9E9E',      // Light text for hints
    textWhite: '#FFFFFF',      // White text for dark backgrounds

    // Accent Colors
    success: '#4CAF50',        // Success messages
    warning: '#FF9800',        // Warning messages
    error: '#F44336',          // Error messages
    info: '#2196F3',           // Info messages

    // UI Elements
    border: '#E0E0E0',         // Border color
    shadow: 'rgba(0, 0, 0, 0.1)', // Shadow color
    overlay: 'rgba(0, 0, 0, 0.5)', // Modal overlay

    // Special
    highlight: '#FFF9C4',      // Highlight color
    disabled: '#BDBDBD',       // Disabled elements
};

/**
 * Color utility functions
 */
export const addOpacity = (color, opacity) => {
    const hex = color.replace('#', '');
    const r = parseInt(hex.substring(0, 2), 16);
    const g = parseInt(hex.substring(2, 4), 16);
    const b = parseInt(hex.substring(4, 6), 16);
    return `rgba(${r}, ${g}, ${b}, ${opacity})`;
};

export default COLORS;
