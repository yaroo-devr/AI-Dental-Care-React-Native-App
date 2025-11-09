/**
 * Helper utilities for DentalCare AI App
 * Common functions used throughout the application
 */

/**
 * Format date to readable string
 * @param {string|Date} date - Date to format
 * @param {string} format - Format type ('short', 'long', 'time')
 * @returns {string} Formatted date string
 */
export const formatDate = (date, format = 'short') => {
    const dateObj = typeof date === 'string' ? new Date(date) : date;

    const options = {
        short: { month: 'short', day: 'numeric', year: 'numeric' },
        long: { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' },
        time: { hour: 'numeric', minute: '2-digit', hour12: true },
        monthDay: { month: 'short', day: 'numeric' },
    };

    return dateObj.toLocaleDateString('en-US', options[format] || options.short);
};

/**
 * Calculate days until a date
 * @param {string|Date} targetDate - Target date
 * @returns {number} Number of days
 */
export const daysUntil = (targetDate) => {
    const target = typeof targetDate === 'string' ? new Date(targetDate) : targetDate;
    const today = new Date();
    const diffTime = target - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
};

/**
 * Get greeting based on time of day
 * @returns {string} Greeting message
 */
export const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 18) return 'Good Afternoon';
    return 'Good Evening';
};

/**
 * Generate time slots for appointments
 * @param {number} startHour - Start hour (24-hour format)
 * @param {number} endHour - End hour (24-hour format)
 * @param {number} intervalMinutes - Interval in minutes
 * @returns {Array} Array of time slots
 */
export const generateTimeSlots = (startHour = 9, endHour = 17, intervalMinutes = 30) => {
    const slots = [];
    for (let hour = startHour; hour < endHour; hour++) {
        for (let minute = 0; minute < 60; minute += intervalMinutes) {
            const time = new Date();
            time.setHours(hour, minute, 0, 0);
            slots.push({
                value: time.toTimeString().slice(0, 5),
                label: time.toLocaleTimeString('en-US', {
                    hour: 'numeric',
                    minute: '2-digit',
                    hour12: true
                }),
            });
        }
    }
    return slots;
};

/**
 * Validate email format
 * @param {string} email - Email to validate
 * @returns {boolean} Is valid email
 */
export const validateEmail = (email) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
};

/**
 * Validate phone number format
 * @param {string} phone - Phone number to validate
 * @returns {boolean} Is valid phone
 */
export const validatePhone = (phone) => {
    const regex = /^\+?[\d\s\-()]{10,}$/;
    return regex.test(phone);
};

/**
 * Validate password strength
 * @param {string} password - Password to validate
 * @returns {Object} Validation result with isValid and message
 */
export const validatePassword = (password) => {
    if (!password || password.length === 0) {
        return { isValid: false, message: 'Password is required' };
    }
    if (password.length < 8) {
        return { isValid: false, message: 'Password must be at least 8 characters' };
    }
    if (!/[A-Z]/.test(password)) {
        return { isValid: false, message: 'Password must contain at least one uppercase letter' };
    }
    if (!/[0-9]/.test(password)) {
        return { isValid: false, message: 'Password must contain at least one number' };
    }
    return { isValid: true, message: 'Password is valid' };
};

/**
 * Authenticate user with email and password
 * @param {string} email - User email
 * @param {string} password - User password
 * @param {Array} users - Array of user objects
 * @returns {Object|null} User object if found, null otherwise
 */
export const authenticateUser = (email, password, users) => {
    return users.find(
        user => user.email.toLowerCase() === email.toLowerCase() && user.password === password
    ) || null;
};

/**
 * Store user session (mock implementation)
 * In production, use AsyncStorage or secure storage
 * @param {Object} user - User object
 * @returns {Promise<boolean>} Success status
 */
export const storeUserSession = async (user) => {
    try {
        // Mock implementation - in real app use AsyncStorage
        // await AsyncStorage.setItem('userSession', JSON.stringify(user));
        console.log('User session stored:', user.email);
        return true;
    } catch (error) {
        console.error('Error storing user session:', error);
        return false;
    }
};

/**
 * Get stored user session (mock implementation)
 * @returns {Promise<Object|null>} User object or null
 */
export const getUserSession = async () => {
    try {
        // Mock implementation - in real app use AsyncStorage
        // const session = await AsyncStorage.getItem('userSession');
        // return session ? JSON.parse(session) : null;
        return null;
    } catch (error) {
        console.error('Error getting user session:', error);
        return null;
    }
};

/**
 * Clear user session (logout)
 * @returns {Promise<boolean>} Success status
 */
export const clearUserSession = async () => {
    try {
        // Mock implementation - in real app use AsyncStorage
        // await AsyncStorage.removeItem('userSession');
        console.log('User session cleared');
        return true;
    } catch (error) {
        console.error('Error clearing user session:', error);
        return false;
    }
};

/**
 * Get status color based on appointment status
 * @param {string} status - Appointment status
 * @returns {string} Color code
 */
export const getStatusColor = (status) => {
    const colors = {
        upcoming: '#2196F3',
        completed: '#4CAF50',
        cancelled: '#F44336',
        pending: '#FF9800',
    };
    return colors[status] || colors.pending;
};

/**
 * Calculate oral health score based on activities
 * @param {Object} data - Health data
 * @returns {number} Health score (0-100)
 */
export const calculateHealthScore = (data) => {
    const {
        brushingStreak = 0,
        flossingStreak = 0,
        lastCheckup = null,
        missedAppointments = 0,
    } = data;

    let score = 60; // Base score

    // Brushing streak bonus (max 20 points)
    score += Math.min(brushingStreak / 30 * 20, 20);

    // Flossing streak bonus (max 15 points)
    score += Math.min(flossingStreak / 30 * 15, 15);

    // Recent checkup bonus (max 10 points)
    if (lastCheckup) {
        const daysSinceCheckup = daysUntil(lastCheckup);
        if (daysSinceCheckup < 180) {
            score += 10;
        } else if (daysSinceCheckup < 365) {
            score += 5;
        }
    }

    // Penalty for missed appointments
    score -= missedAppointments * 5;

    return Math.max(0, Math.min(100, Math.round(score)));
};

/**
 * Truncate text with ellipsis
 * @param {string} text - Text to truncate
 * @param {number} maxLength - Maximum length
 * @returns {string} Truncated text
 */
export const truncateText = (text, maxLength = 50) => {
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength - 3) + '...';
};

/**
 * Get AI response based on user query
 * @param {string} query - User query
 * @param {Object} responses - Response templates
 * @returns {string} AI response
 */
export const getAIResponse = (query, responses) => {
    const lowerQuery = query.toLowerCase();

    if (lowerQuery.includes('brush')) return responses.brushing;
    if (lowerQuery.includes('floss')) return responses.flossing;
    if (lowerQuery.includes('pain') || lowerQuery.includes('hurt')) return responses.pain;
    if (lowerQuery.includes('whiten') || lowerQuery.includes('white')) return responses.whitening;
    if (lowerQuery.includes('sensiti')) return responses.sensitivity;
    if (lowerQuery.includes('hello') || lowerQuery.includes('hi')) return responses.greeting;

    return responses.default;
};

/**
 * Format currency
 * @param {number} amount - Amount to format
 * @returns {string} Formatted currency
 */
export const formatCurrency = (amount) => {
    return `$${amount.toFixed(2)}`;
};

/**
 * Get initials from name
 * @param {string} name - Full name
 * @returns {string} Initials
 */
export const getInitials = (name) => {
    return name
        .split(' ')
        .map(word => word[0])
        .join('')
        .toUpperCase()
        .slice(0, 2);
};

/**
 * Check if date is today
 * @param {string|Date} date - Date to check
 * @returns {boolean} Is today
 */
export const isToday = (date) => {
    const dateObj = typeof date === 'string' ? new Date(date) : date;
    const today = new Date();
    return dateObj.toDateString() === today.toDateString();
};

/**
 * Check if date is in the past
 * @param {string|Date} date - Date to check
 * @returns {boolean} Is in past
 */
export const isPast = (date) => {
    const dateObj = typeof date === 'string' ? new Date(date) : date;
    return dateObj < new Date();
};
