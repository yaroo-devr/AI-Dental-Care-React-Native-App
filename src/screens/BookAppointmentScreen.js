import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    SafeAreaView,
    StatusBar,
    Modal,
    TextInput,
} from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { COLORS } from '../utils/colors';
import { formatDate, generateTimeSlots } from '../utils/helpers';
import { DOCTORS, APPOINTMENT_TYPES } from '../utils/dummyData';
import { DoctorCard } from '../components';

/**
 * BookAppointmentScreen Component
 * Screen for booking new appointments with date/time picker and doctor selection
 */
const BookAppointmentScreen = ({ navigation }) => {
    const [selectedDate, setSelectedDate] = useState(new Date());
    const [selectedTime, setSelectedTime] = useState(null);
    const [selectedDoctor, setSelectedDoctor] = useState(null);
    const [selectedType, setSelectedType] = useState(null);
    const [showDatePicker, setShowDatePicker] = useState(false);
    const [showConfirmation, setShowConfirmation] = useState(false);
    const [patientNotes, setPatientNotes] = useState('');
    const [currentStep, setCurrentStep] = useState(1); // 1: Type, 2: Doctor, 3: Date/Time, 4: Confirm

    const timeSlots = generateTimeSlots(9, 17, 30);
    const availableDoctors = DOCTORS.filter(d => d.available);

    const handleDateChange = (event, date) => {
        setShowDatePicker(false);
        if (date) {
            setSelectedDate(date);
        }
    };

    const handleBookAppointment = () => {
        // In production, this would make an API call
        setShowConfirmation(true);
    };

    const handleConfirmationClose = () => {
        setShowConfirmation(false);
        // Reset form
        setSelectedType(null);
        setSelectedDoctor(null);
        setSelectedTime(null);
        setPatientNotes('');
        setCurrentStep(1);
        navigation.navigate('Dashboard');
    };

    const canProceedToNextStep = () => {
        if (currentStep === 1) return selectedType !== null;
        if (currentStep === 2) return selectedDoctor !== null;
        if (currentStep === 3) return selectedTime !== null;
        return true;
    };

    const renderStepIndicator = () => (
        <View style={styles.stepIndicator}>
            {[1, 2, 3, 4].map((step) => (
                <View key={step} style={styles.stepItem}>
                    <View
                        style={[
                            styles.stepCircle,
                            currentStep >= step && styles.stepCircleActive,
                        ]}
                    >
                        <Text
                            style={[
                                styles.stepNumber,
                                currentStep >= step && styles.stepNumberActive,
                            ]}
                        >
                            {step}
                        </Text>
                    </View>
                    {step < 4 && (
                        <View
                            style={[
                                styles.stepLine,
                                currentStep > step && styles.stepLineActive,
                            ]}
                        />
                    )}
                </View>
            ))}
        </View>
    );

    const renderTypeSelection = () => (
        <View style={styles.stepContent}>
            <Text style={styles.stepTitle}>Select Appointment Type</Text>
            <Text style={styles.stepSubtitle}>Choose the service you need</Text>
            {APPOINTMENT_TYPES.map((type) => (
                <TouchableOpacity
                    key={type.id}
                    style={[
                        styles.typeCard,
                        selectedType?.id === type.id && styles.typeCardSelected,
                    ]}
                    onPress={() => setSelectedType(type)}
                >
                    <View style={styles.typeIcon}>
                        <Text style={styles.typeIconText}>{type.icon}</Text>
                    </View>
                    <View style={styles.typeInfo}>
                        <Text style={styles.typeName}>{type.name}</Text>
                        <Text style={styles.typeDescription}>{type.description}</Text>
                    </View>
                    <View style={styles.typeDuration}>
                        <Text style={styles.typeDurationText}>{type.duration}</Text>
                    </View>
                </TouchableOpacity>
            ))}
        </View>
    );

    const renderDoctorSelection = () => (
        <View style={styles.stepContent}>
            <Text style={styles.stepTitle}>Choose Your Dentist</Text>
            <Text style={styles.stepSubtitle}>Select from available dentists</Text>
            {availableDoctors.map((doctor) => (
                <DoctorCard
                    key={doctor.id}
                    doctor={doctor}
                    selected={selectedDoctor?.id === doctor.id}
                    onPress={setSelectedDoctor}
                />
            ))}
        </View>
    );

    const renderDateTimeSelection = () => (
        <View style={styles.stepContent}>
            <Text style={styles.stepTitle}>Pick Date & Time</Text>
            <Text style={styles.stepSubtitle}>When would you like to visit?</Text>

            {/* Date Selection */}
            <TouchableOpacity
                style={styles.dateButton}
                onPress={() => setShowDatePicker(true)}
            >
                <Text style={styles.dateLabel}>📅 Selected Date</Text>
                <Text style={styles.dateValue}>
                    {formatDate(selectedDate, 'long')}
                </Text>
            </TouchableOpacity>

            {showDatePicker && (
                <DateTimePicker
                    value={selectedDate}
                    mode="date"
                    minimumDate={new Date()}
                    onChange={handleDateChange}
                />
            )}

            {/* Time Selection */}
            <Text style={styles.timeLabel}>⏰ Available Time Slots</Text>
            <View style={styles.timeGrid}>
                {timeSlots.map((slot) => (
                    <TouchableOpacity
                        key={slot.value}
                        style={[
                            styles.timeSlot,
                            selectedTime === slot.value && styles.timeSlotSelected,
                        ]}
                        onPress={() => setSelectedTime(slot.value)}
                    >
                        <Text
                            style={[
                                styles.timeSlotText,
                                selectedTime === slot.value && styles.timeSlotTextSelected,
                            ]}
                        >
                            {slot.label}
                        </Text>
                    </TouchableOpacity>
                ))}
            </View>
        </View>
    );

    const renderConfirmation = () => (
        <View style={styles.stepContent}>
            <Text style={styles.stepTitle}>Review & Confirm</Text>
            <Text style={styles.stepSubtitle}>Please review your appointment details</Text>

            <View style={styles.summaryCard}>
                <View style={styles.summaryRow}>
                    <Text style={styles.summaryLabel}>Type:</Text>
                    <Text style={styles.summaryValue}>{selectedType?.name}</Text>
                </View>
                <View style={styles.summaryRow}>
                    <Text style={styles.summaryLabel}>Doctor:</Text>
                    <Text style={styles.summaryValue}>{selectedDoctor?.name}</Text>
                </View>
                <View style={styles.summaryRow}>
                    <Text style={styles.summaryLabel}>Date:</Text>
                    <Text style={styles.summaryValue}>
                        {formatDate(selectedDate, 'long')}
                    </Text>
                </View>
                <View style={styles.summaryRow}>
                    <Text style={styles.summaryLabel}>Time:</Text>
                    <Text style={styles.summaryValue}>
                        {timeSlots.find(t => t.value === selectedTime)?.label}
                    </Text>
                </View>
                <View style={styles.summaryRow}>
                    <Text style={styles.summaryLabel}>Duration:</Text>
                    <Text style={styles.summaryValue}>{selectedType?.duration}</Text>
                </View>
            </View>

            <Text style={styles.notesLabel}>Additional Notes (Optional)</Text>
            <TextInput
                style={styles.notesInput}
                multiline
                numberOfLines={4}
                placeholder="Any specific concerns or questions?"
                value={patientNotes}
                onChangeText={setPatientNotes}
                placeholderTextColor={COLORS.textLight}
            />
        </View>
    );

    const renderCurrentStep = () => {
        switch (currentStep) {
            case 1:
                return renderTypeSelection();
            case 2:
                return renderDoctorSelection();
            case 3:
                return renderDateTimeSelection();
            case 4:
                return renderConfirmation();
            default:
                return null;
        }
    };

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />

            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity
                    onPress={() => {
                        if (currentStep > 1) {
                            setCurrentStep(currentStep - 1);
                        } else {
                            navigation.goBack();
                        }
                    }}
                >
                    <Text style={styles.backButton}>←</Text>
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Book Appointment</Text>
                <View style={styles.placeholder} />
            </View>

            {renderStepIndicator()}

            <ScrollView
                style={styles.scrollView}
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
            >
                {renderCurrentStep()}
            </ScrollView>

            {/* Action Buttons */}
            <View style={styles.footer}>
                {currentStep < 4 ? (
                    <TouchableOpacity
                        style={[
                            styles.nextButton,
                            !canProceedToNextStep() && styles.nextButtonDisabled,
                        ]}
                        onPress={() => setCurrentStep(currentStep + 1)}
                        disabled={!canProceedToNextStep()}
                    >
                        <Text style={styles.nextButtonText}>Continue</Text>
                    </TouchableOpacity>
                ) : (
                    <TouchableOpacity
                        style={styles.bookButton}
                        onPress={handleBookAppointment}
                    >
                        <Text style={styles.bookButtonText}>Confirm Booking</Text>
                    </TouchableOpacity>
                )}
            </View>

            {/* Confirmation Modal */}
            <Modal
                visible={showConfirmation}
                transparent
                animationType="fade"
                onRequestClose={handleConfirmationClose}
            >
                <View style={styles.modalOverlay}>
                    <View style={styles.modalContent}>
                        <Text style={styles.modalIcon}>✅</Text>
                        <Text style={styles.modalTitle}>Appointment Booked!</Text>
                        <Text style={styles.modalMessage}>
                            Your appointment has been successfully scheduled.
                        </Text>
                        <View style={styles.modalQRContainer}>
                            <Text style={styles.modalQRLabel}>Appointment Code</Text>
                            <Text style={styles.modalQRCode}>APT-{Date.now().toString().slice(-6)}</Text>
                        </View>
                        <TouchableOpacity
                            style={styles.modalButton}
                            onPress={handleConfirmationClose}
                        >
                            <Text style={styles.modalButtonText}>Done</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </Modal>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.backgroundGray,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingVertical: 16,
        backgroundColor: COLORS.background,
        borderBottomWidth: 1,
        borderBottomColor: COLORS.border,
    },
    backButton: {
        fontSize: 28,
        color: COLORS.textPrimary,
    },
    headerTitle: {
        fontSize: 20,
        fontWeight: '700',
        color: COLORS.textPrimary,
    },
    placeholder: {
        width: 28,
    },
    stepIndicator: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        paddingVertical: 20,
        backgroundColor: COLORS.background,
    },
    stepItem: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    stepCircle: {
        width: 36,
        height: 36,
        borderRadius: 18,
        backgroundColor: COLORS.backgroundGray,
        borderWidth: 2,
        borderColor: COLORS.border,
        justifyContent: 'center',
        alignItems: 'center',
    },
    stepCircleActive: {
        backgroundColor: COLORS.primary,
        borderColor: COLORS.primary,
    },
    stepNumber: {
        fontSize: 16,
        fontWeight: '600',
        color: COLORS.textLight,
    },
    stepNumberActive: {
        color: COLORS.textWhite,
    },
    stepLine: {
        width: 40,
        height: 2,
        backgroundColor: COLORS.border,
    },
    stepLineActive: {
        backgroundColor: COLORS.primary,
    },
    scrollView: {
        flex: 1,
    },
    scrollContent: {
        padding: 16,
        paddingBottom: 24,
    },
    stepContent: {
        // Container for step content
    },
    stepTitle: {
        fontSize: 24,
        fontWeight: '700',
        color: COLORS.textPrimary,
        marginBottom: 8,
    },
    stepSubtitle: {
        fontSize: 14,
        color: COLORS.textSecondary,
        marginBottom: 20,
    },
    typeCard: {
        backgroundColor: COLORS.background,
        borderRadius: 12,
        padding: 16,
        marginBottom: 12,
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 2,
        borderColor: COLORS.border,
    },
    typeCardSelected: {
        borderColor: COLORS.primary,
        backgroundColor: COLORS.backgroundMint,
    },
    typeIcon: {
        width: 50,
        height: 50,
        borderRadius: 25,
        backgroundColor: COLORS.backgroundMint,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
    },
    typeIconText: {
        fontSize: 24,
    },
    typeInfo: {
        flex: 1,
    },
    typeName: {
        fontSize: 16,
        fontWeight: '600',
        color: COLORS.textPrimary,
        marginBottom: 4,
    },
    typeDescription: {
        fontSize: 13,
        color: COLORS.textSecondary,
    },
    typeDuration: {
        backgroundColor: COLORS.backgroundMint,
        paddingHorizontal: 10,
        paddingVertical: 6,
        borderRadius: 8,
    },
    typeDurationText: {
        fontSize: 12,
        fontWeight: '600',
        color: COLORS.primary,
    },
    dateButton: {
        backgroundColor: COLORS.background,
        borderRadius: 12,
        padding: 16,
        marginBottom: 20,
        borderWidth: 1,
        borderColor: COLORS.border,
    },
    dateLabel: {
        fontSize: 14,
        color: COLORS.textSecondary,
        marginBottom: 8,
    },
    dateValue: {
        fontSize: 16,
        fontWeight: '600',
        color: COLORS.textPrimary,
    },
    timeLabel: {
        fontSize: 16,
        fontWeight: '600',
        color: COLORS.textPrimary,
        marginBottom: 12,
    },
    timeGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 8,
    },
    timeSlot: {
        backgroundColor: COLORS.background,
        borderRadius: 8,
        paddingVertical: 12,
        paddingHorizontal: 16,
        borderWidth: 1,
        borderColor: COLORS.border,
        minWidth: '30%',
        alignItems: 'center',
    },
    timeSlotSelected: {
        backgroundColor: COLORS.primary,
        borderColor: COLORS.primary,
    },
    timeSlotText: {
        fontSize: 13,
        fontWeight: '600',
        color: COLORS.textPrimary,
    },
    timeSlotTextSelected: {
        color: COLORS.textWhite,
    },
    summaryCard: {
        backgroundColor: COLORS.background,
        borderRadius: 12,
        padding: 16,
        marginBottom: 20,
        borderWidth: 1,
        borderColor: COLORS.border,
    },
    summaryRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 12,
    },
    summaryLabel: {
        fontSize: 14,
        color: COLORS.textSecondary,
        fontWeight: '500',
    },
    summaryValue: {
        fontSize: 14,
        color: COLORS.textPrimary,
        fontWeight: '600',
    },
    notesLabel: {
        fontSize: 14,
        fontWeight: '600',
        color: COLORS.textPrimary,
        marginBottom: 8,
    },
    notesInput: {
        backgroundColor: COLORS.background,
        borderRadius: 12,
        padding: 12,
        borderWidth: 1,
        borderColor: COLORS.border,
        fontSize: 14,
        color: COLORS.textPrimary,
        textAlignVertical: 'top',
        minHeight: 100,
    },
    footer: {
        padding: 16,
        backgroundColor: COLORS.background,
        borderTopWidth: 1,
        borderTopColor: COLORS.border,
    },
    nextButton: {
        backgroundColor: COLORS.primary,
        borderRadius: 12,
        paddingVertical: 16,
        alignItems: 'center',
    },
    nextButtonDisabled: {
        backgroundColor: COLORS.disabled,
    },
    nextButtonText: {
        fontSize: 16,
        fontWeight: '700',
        color: COLORS.textWhite,
    },
    bookButton: {
        backgroundColor: COLORS.primary,
        borderRadius: 12,
        paddingVertical: 16,
        alignItems: 'center',
    },
    bookButtonText: {
        fontSize: 16,
        fontWeight: '700',
        color: COLORS.textWhite,
    },
    modalOverlay: {
        flex: 1,
        backgroundColor: COLORS.overlay,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },
    modalContent: {
        backgroundColor: COLORS.background,
        borderRadius: 20,
        padding: 32,
        alignItems: 'center',
        width: '100%',
        maxWidth: 400,
    },
    modalIcon: {
        fontSize: 64,
        marginBottom: 16,
    },
    modalTitle: {
        fontSize: 24,
        fontWeight: '700',
        color: COLORS.textPrimary,
        marginBottom: 8,
    },
    modalMessage: {
        fontSize: 14,
        color: COLORS.textSecondary,
        textAlign: 'center',
        marginBottom: 24,
    },
    modalQRContainer: {
        backgroundColor: COLORS.backgroundMint,
        borderRadius: 12,
        padding: 16,
        marginBottom: 24,
        width: '100%',
        alignItems: 'center',
    },
    modalQRLabel: {
        fontSize: 12,
        color: COLORS.textSecondary,
        marginBottom: 8,
    },
    modalQRCode: {
        fontSize: 20,
        fontWeight: '700',
        color: COLORS.primary,
        fontFamily: 'monospace',
    },
    modalButton: {
        backgroundColor: COLORS.primary,
        borderRadius: 12,
        paddingVertical: 14,
        paddingHorizontal: 48,
    },
    modalButtonText: {
        fontSize: 16,
        fontWeight: '700',
        color: COLORS.textWhite,
    },
});

export default BookAppointmentScreen;
