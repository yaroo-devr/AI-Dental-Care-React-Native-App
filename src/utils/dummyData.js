/**
 * Dummy Data for DentalCare AI App
 * Mock data for development and testing purposes
 */

// Mock User Credentials for Testing
export const MOCK_USERS = [
    {
        id: '1',
        name: 'John Doe',
        email: 'john@example.com',
        password: 'password123',
        phone: '+1 (555) 123-4567',
        dateOfBirth: '1990-05-15',
        avatar: '👤',
        healthScore: 85,
        brushingStreak: 12,
        nextAppointment: '2024-02-15',
    },
    {
        id: '2',
        name: 'Jane Smith',
        email: 'jane@example.com',
        password: 'password123',
        phone: '+1 (555) 987-6543',
        dateOfBirth: '1988-09-22',
        avatar: '👤',
        healthScore: 92,
        brushingStreak: 25,
        nextAppointment: '2024-02-20',
    },
    {
        id: '3',
        name: 'Demo User',
        email: 'demo@dentalcare.com',
        password: 'demo123',
        phone: '+1 (555) 000-0000',
        dateOfBirth: '1995-01-01',
        avatar: '👤',
        healthScore: 78,
        brushingStreak: 5,
        nextAppointment: '2024-02-18',
    },
];

// Default test credentials
export const TEST_CREDENTIALS = {
    email: 'demo@dentalcare.com',
    password: 'demo123',
};

export const DOCTORS = [
    {
        id: '1',
        name: 'Dr. Sarah Johnson',
        specialty: 'General Dentistry',
        rating: 4.8,
        experience: '15 years',
        avatar: '👩‍⚕️',
        available: true,
    },
    {
        id: '2',
        name: 'Dr. Michael Chen',
        specialty: 'Orthodontics',
        rating: 4.9,
        experience: '12 years',
        avatar: '👨‍⚕️',
        available: true,
    },
    {
        id: '3',
        name: 'Dr. Emily Rodriguez',
        specialty: 'Endodontics',
        rating: 4.7,
        experience: '10 years',
        avatar: '👩‍⚕️',
        available: false,
    },
    {
        id: '4',
        name: 'Dr. James Wilson',
        specialty: 'Oral Surgery',
        rating: 4.9,
        experience: '18 years',
        avatar: '👨‍⚕️',
        available: true,
    },
];

export const APPOINTMENT_TYPES = [
    {
        id: '1',
        name: 'Regular Checkup',
        duration: '30 min',
        description: 'Routine dental examination and cleaning',
        icon: '🦷',
    },
    {
        id: '2',
        name: 'Teeth Cleaning',
        duration: '45 min',
        description: 'Professional teeth cleaning and polishing',
        icon: '✨',
    },
    {
        id: '3',
        name: 'Root Canal',
        duration: '90 min',
        description: 'Root canal treatment procedure',
        icon: '🔧',
    },
    {
        id: '4',
        name: 'Tooth Extraction',
        duration: '60 min',
        description: 'Safe tooth removal procedure',
        icon: '🪥',
    },
    {
        id: '5',
        name: 'Dental Filling',
        duration: '45 min',
        description: 'Cavity filling treatment',
        icon: '🩹',
    },
    {
        id: '6',
        name: 'Orthodontic Consultation',
        duration: '60 min',
        description: 'Braces and alignment consultation',
        icon: '😁',
    },
];

export const APPOINTMENTS = [
    {
        id: '1',
        doctorId: '1',
        doctorName: 'Dr. Sarah Johnson',
        type: 'Regular Checkup',
        date: '2025-10-20',
        time: '10:00 AM',
        status: 'upcoming',
        qrCode: 'APT-001-2025',
    },
    {
        id: '2',
        doctorId: '2',
        doctorName: 'Dr. Michael Chen',
        type: 'Orthodontic Consultation',
        date: '2025-11-05',
        time: '2:30 PM',
        status: 'upcoming',
        qrCode: 'APT-002-2025',
    },
    {
        id: '3',
        doctorId: '1',
        doctorName: 'Dr. Sarah Johnson',
        type: 'Teeth Cleaning',
        date: '2025-09-15',
        time: '9:00 AM',
        status: 'completed',
        qrCode: 'APT-003-2025',
    },
];

export const TREATMENT_HISTORY = [
    {
        id: '1',
        date: '2025-09-15',
        doctorName: 'Dr. Sarah Johnson',
        type: 'Teeth Cleaning',
        description: 'Professional cleaning and fluoride treatment',
        cost: '$120',
        status: 'completed',
        notes: 'No cavities detected. Excellent oral hygiene.',
    },
    {
        id: '2',
        date: '2025-06-10',
        doctorName: 'Dr. Emily Rodriguez',
        type: 'Root Canal',
        description: 'Root canal therapy on tooth #14',
        cost: '$850',
        status: 'completed',
        notes: 'Follow-up recommended in 6 months.',
    },
    {
        id: '3',
        date: '2025-03-22',
        doctorName: 'Dr. Sarah Johnson',
        type: 'Regular Checkup',
        description: 'Routine examination and X-rays',
        cost: '$80',
        status: 'completed',
        notes: 'Minor cavity detected on tooth #14.',
    },
    {
        id: '4',
        date: '2024-12-05',
        doctorName: 'Dr. James Wilson',
        type: 'Tooth Extraction',
        description: 'Wisdom tooth extraction',
        cost: '$300',
        status: 'completed',
        notes: 'Healing completed successfully.',
    },
    {
        id: '5',
        date: '2024-09-18',
        doctorName: 'Dr. Sarah Johnson',
        type: 'Teeth Cleaning',
        description: 'Regular cleaning session',
        cost: '$120',
        status: 'completed',
        notes: 'Maintain good oral hygiene.',
    },
];

export const ORAL_CARE_TIPS = [
    {
        id: '1',
        category: 'Daily Care',
        title: 'Brush Twice Daily',
        description: 'Brush your teeth for at least 2 minutes, twice a day with fluoride toothpaste.',
        icon: '🪥',
    },
    {
        id: '2',
        category: 'Daily Care',
        title: 'Floss Daily',
        description: 'Flossing removes plaque and food particles between teeth where your brush can\'t reach.',
        icon: '🧵',
    },
    {
        id: '3',
        category: 'Diet',
        title: 'Limit Sugary Foods',
        description: 'Reduce sugar intake to prevent cavities and tooth decay.',
        icon: '🍬',
    },
    {
        id: '4',
        category: 'Prevention',
        title: 'Regular Checkups',
        description: 'Visit your dentist every 6 months for professional cleaning and examination.',
        icon: '📅',
    },
    {
        id: '5',
        category: 'Technique',
        title: 'Use Proper Brushing Technique',
        description: 'Hold your brush at a 45-degree angle and use gentle circular motions.',
        icon: '↗️',
    },
    {
        id: '6',
        category: 'Tools',
        title: 'Replace Your Toothbrush',
        description: 'Change your toothbrush every 3-4 months or when bristles become frayed.',
        icon: '🔄',
    },
];

export const AI_CHAT_RESPONSES = {
    greeting: 'Hello! I\'m your AI Dental Assistant. How can I help you with your oral health today?',
    brushing: 'For optimal oral health, brush your teeth twice daily for 2 minutes each time. Use a soft-bristled brush and fluoride toothpaste. Don\'t forget to brush your tongue!',
    flossing: 'Flossing should be done once daily, preferably before bedtime. Gently slide the floss between teeth using a C-shape motion. This removes plaque that brushing can\'t reach.',
    pain: 'Dental pain should be evaluated by a professional. In the meantime, rinse with warm salt water and take over-the-counter pain relief. Avoid very hot or cold foods. Please book an urgent appointment.',
    whitening: 'Professional whitening is safest and most effective. Avoid excessive coffee, tea, and red wine. Brush regularly and consider whitening toothpaste for maintenance.',
    sensitivity: 'Tooth sensitivity can be caused by worn enamel, exposed roots, or cavities. Use toothpaste for sensitive teeth and avoid acidic foods. If it persists, please consult your dentist.',
    default: 'That\'s a great question! For specific concerns, I recommend booking an appointment with one of our dentists. They can provide personalized advice based on your oral health.',
};

export const CARE_STREAK = {
    currentStreak: 28,
    longestStreak: 45,
    totalDays: 156,
    lastBrushed: new Date().toISOString(),
};

export const HEALTH_STATS = {
    nextCheckup: '2025-10-20',
    lastVisit: '2025-09-15',
    appointmentsThisYear: 3,
    missedAppointments: 0,
    oralHealthScore: 92,
};
