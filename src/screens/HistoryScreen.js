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
} from 'react-native';
import { COLORS } from '../utils/colors';
import { daysUntil } from '../utils/helpers';
import { TREATMENT_HISTORY, HEALTH_STATS } from '../utils/dummyData';
import { TreatmentItem } from '../components';

/**
 * HistoryScreen Component
 * Displays treatment history in timeline format with smart suggestions
 */
const HistoryScreen = ({ navigation }) => {
    const [selectedTreatment, setSelectedTreatment] = useState(null);
    const [showDetailModal, setShowDetailModal] = useState(false);

    const handleTreatmentPress = (treatment) => {
        setSelectedTreatment(treatment);
        setShowDetailModal(true);
    };

    const handleCloseModal = () => {
        setShowDetailModal(false);
        setSelectedTreatment(null);
    };

    const handleBookAppointment = () => {
        setShowDetailModal(false);
        navigation.navigate('BookAppointment');
    };

    // Calculate days since last checkup
    const daysSinceLastVisit = Math.abs(daysUntil(HEALTH_STATS.lastVisit));
    const daysUntilNextCheckup = daysUntil(HEALTH_STATS.nextCheckup);

    // Smart suggestions based on history
    const getSmartSuggestions = () => {
        const suggestions = [];

        // Check if it's time for regular cleaning
        if (daysSinceLastVisit > 150) {
            suggestions.push({
                id: '1',
                icon: '✨',
                title: 'Time for Teeth Cleaning',
                message: `It's been ${daysSinceLastVisit} days since your last cleaning. Book your next appointment!`,
                action: 'Book Now',
                type: 'warning',
            });
        }

        // Check for upcoming appointment
        if (daysUntilNextCheckup > 0 && daysUntilNextCheckup <= 7) {
            suggestions.push({
                id: '2',
                icon: '📅',
                title: 'Upcoming Appointment',
                message: `Your next checkup is in ${daysUntilNextCheckup} days. Don't forget!`,
                type: 'info',
            });
        }

        // Root canal follow-up reminder
        const rootCanalTreatment = TREATMENT_HISTORY.find(t => t.type === 'Root Canal');
        if (rootCanalTreatment) {
            const daysSinceRootCanal = Math.abs(daysUntil(rootCanalTreatment.date));
            if (daysSinceRootCanal >= 150 && daysSinceRootCanal <= 200) {
                suggestions.push({
                    id: '3',
                    icon: '🔍',
                    title: 'Follow-up Recommended',
                    message: 'Consider scheduling a follow-up for your root canal treatment.',
                    action: 'Schedule',
                    type: 'info',
                });
            }
        }

        // General health tip
        suggestions.push({
            id: '4',
            icon: '💡',
            title: 'Daily Care Reminder',
            message: 'Maintain your oral health by brushing twice daily and flossing regularly.',
            type: 'tip',
        });

        return suggestions;
    };

    const smartSuggestions = getSmartSuggestions();

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />

            {/* Header */}
            <View style={styles.header}>
                <Text style={styles.headerTitle}>Treatment History</Text>
                <View style={styles.headerStats}>
                    <Text style={styles.headerStatsText}>
                        {TREATMENT_HISTORY.length} visits
                    </Text>
                </View>
            </View>

            <ScrollView
                style={styles.scrollView}
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
            >
                {/* Smart Suggestions Section */}
                {smartSuggestions.length > 0 && (
                    <View style={styles.suggestionsSection}>
                        <Text style={styles.sectionTitle}>Smart Suggestions 💡</Text>
                        {smartSuggestions.map((suggestion) => (
                            <View
                                key={suggestion.id}
                                style={[
                                    styles.suggestionCard,
                                    getSuggestionStyle(suggestion.type),
                                ]}
                            >
                                <View style={styles.suggestionHeader}>
                                    <Text style={styles.suggestionIcon}>{suggestion.icon}</Text>
                                    <View style={styles.suggestionContent}>
                                        <Text style={styles.suggestionTitle}>
                                            {suggestion.title}
                                        </Text>
                                        <Text style={styles.suggestionMessage}>
                                            {suggestion.message}
                                        </Text>
                                    </View>
                                </View>
                                {suggestion.action && (
                                    <TouchableOpacity
                                        style={styles.suggestionButton}
                                        onPress={handleBookAppointment}
                                    >
                                        <Text style={styles.suggestionButtonText}>
                                            {suggestion.action}
                                        </Text>
                                    </TouchableOpacity>
                                )}
                            </View>
                        ))}
                    </View>
                )}

                {/* Health Summary Card */}
                <View style={styles.summaryCard}>
                    <Text style={styles.summaryTitle}>Your Health Summary</Text>
                    <View style={styles.summaryGrid}>
                        <View style={styles.summaryItem}>
                            <Text style={styles.summaryValue}>{daysSinceLastVisit}</Text>
                            <Text style={styles.summaryLabel}>Days Since Last Visit</Text>
                        </View>
                        <View style={styles.summaryDivider} />
                        <View style={styles.summaryItem}>
                            <Text style={styles.summaryValue}>
                                {HEALTH_STATS.appointmentsThisYear}
                            </Text>
                            <Text style={styles.summaryLabel}>Visits This Year</Text>
                        </View>
                    </View>
                </View>

                {/* Timeline Section */}
                <View style={styles.timelineSection}>
                    <Text style={styles.sectionTitle}>Treatment Timeline 📋</Text>
                    {TREATMENT_HISTORY.map((treatment, index) => (
                        <TreatmentItem
                            key={treatment.id}
                            treatment={treatment}
                            onPress={handleTreatmentPress}
                            isLast={index === TREATMENT_HISTORY.length - 1}
                        />
                    ))}
                </View>

                {/* Empty State if no history */}
                {TREATMENT_HISTORY.length === 0 && (
                    <View style={styles.emptyState}>
                        <Text style={styles.emptyIcon}>📋</Text>
                        <Text style={styles.emptyTitle}>No Treatment History</Text>
                        <Text style={styles.emptyMessage}>
                            Your treatment history will appear here after your first appointment.
                        </Text>
                        <TouchableOpacity
                            style={styles.emptyButton}
                            onPress={handleBookAppointment}
                        >
                            <Text style={styles.emptyButtonText}>Book Your First Appointment</Text>
                        </TouchableOpacity>
                    </View>
                )}
            </ScrollView>

            {/* Treatment Detail Modal */}
            <Modal
                visible={showDetailModal}
                transparent
                animationType="slide"
                onRequestClose={handleCloseModal}
            >
                <View style={styles.modalOverlay}>
                    <View style={styles.modalContent}>
                        <View style={styles.modalHeader}>
                            <Text style={styles.modalTitle}>Treatment Details</Text>
                            <TouchableOpacity onPress={handleCloseModal}>
                                <Text style={styles.modalClose}>✕</Text>
                            </TouchableOpacity>
                        </View>

                        {selectedTreatment && (
                            <ScrollView style={styles.modalScroll}>
                                <View style={styles.modalDetailRow}>
                                    <Text style={styles.modalDetailLabel}>Treatment Type</Text>
                                    <Text style={styles.modalDetailValue}>
                                        {selectedTreatment.type}
                                    </Text>
                                </View>
                                <View style={styles.modalDetailRow}>
                                    <Text style={styles.modalDetailLabel}>Date</Text>
                                    <Text style={styles.modalDetailValue}>
                                        {selectedTreatment.date}
                                    </Text>
                                </View>
                                <View style={styles.modalDetailRow}>
                                    <Text style={styles.modalDetailLabel}>Doctor</Text>
                                    <Text style={styles.modalDetailValue}>
                                        {selectedTreatment.doctorName}
                                    </Text>
                                </View>
                                <View style={styles.modalDetailRow}>
                                    <Text style={styles.modalDetailLabel}>Cost</Text>
                                    <Text style={styles.modalDetailValue}>
                                        {selectedTreatment.cost}
                                    </Text>
                                </View>
                                <View style={styles.modalDetailRow}>
                                    <Text style={styles.modalDetailLabel}>Status</Text>
                                    <View
                                        style={[
                                            styles.modalStatusBadge,
                                            { backgroundColor: COLORS.success },
                                        ]}
                                    >
                                        <Text style={styles.modalStatusText}>
                                            {selectedTreatment.status}
                                        </Text>
                                    </View>
                                </View>
                                <View style={styles.modalSection}>
                                    <Text style={styles.modalSectionTitle}>Description</Text>
                                    <Text style={styles.modalSectionText}>
                                        {selectedTreatment.description}
                                    </Text>
                                </View>
                                {selectedTreatment.notes && (
                                    <View style={styles.modalSection}>
                                        <Text style={styles.modalSectionTitle}>Doctor's Notes</Text>
                                        <Text style={styles.modalSectionText}>
                                            {selectedTreatment.notes}
                                        </Text>
                                    </View>
                                )}
                            </ScrollView>
                        )}

                        <TouchableOpacity
                            style={styles.modalButton}
                            onPress={handleCloseModal}
                        >
                            <Text style={styles.modalButtonText}>Close</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </Modal>
        </SafeAreaView>
    );
};

const getSuggestionStyle = (type) => {
    const styles = {
        warning: { borderLeftColor: COLORS.warning, backgroundColor: '#FFF3E0' },
        info: { borderLeftColor: COLORS.info, backgroundColor: '#E3F2FD' },
        tip: { borderLeftColor: COLORS.success, backgroundColor: COLORS.backgroundMint },
    };
    return styles[type] || styles.tip;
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
    headerTitle: {
        fontSize: 24,
        fontWeight: '700',
        color: COLORS.textPrimary,
    },
    headerStats: {
        backgroundColor: COLORS.backgroundMint,
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 12,
    },
    headerStatsText: {
        fontSize: 13,
        fontWeight: '600',
        color: COLORS.primary,
    },
    scrollView: {
        flex: 1,
    },
    scrollContent: {
        padding: 16,
        paddingBottom: 24,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: COLORS.textPrimary,
        marginBottom: 12,
    },
    suggestionsSection: {
        marginBottom: 24,
    },
    suggestionCard: {
        backgroundColor: COLORS.background,
        borderRadius: 12,
        padding: 16,
        marginBottom: 12,
        borderLeftWidth: 4,
    },
    suggestionHeader: {
        flexDirection: 'row',
        alignItems: 'flex-start',
    },
    suggestionIcon: {
        fontSize: 24,
        marginRight: 12,
    },
    suggestionContent: {
        flex: 1,
    },
    suggestionTitle: {
        fontSize: 16,
        fontWeight: '700',
        color: COLORS.textPrimary,
        marginBottom: 4,
    },
    suggestionMessage: {
        fontSize: 14,
        color: COLORS.textSecondary,
        lineHeight: 20,
    },
    suggestionButton: {
        backgroundColor: COLORS.primary,
        borderRadius: 8,
        paddingVertical: 10,
        paddingHorizontal: 16,
        alignSelf: 'flex-start',
        marginTop: 12,
    },
    suggestionButtonText: {
        fontSize: 14,
        fontWeight: '600',
        color: COLORS.textWhite,
    },
    summaryCard: {
        backgroundColor: COLORS.background,
        borderRadius: 16,
        padding: 20,
        marginBottom: 24,
        shadowColor: COLORS.shadow,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 3,
    },
    summaryTitle: {
        fontSize: 16,
        fontWeight: '700',
        color: COLORS.textPrimary,
        marginBottom: 16,
    },
    summaryGrid: {
        flexDirection: 'row',
        justifyContent: 'space-around',
    },
    summaryItem: {
        alignItems: 'center',
        flex: 1,
    },
    summaryValue: {
        fontSize: 32,
        fontWeight: '700',
        color: COLORS.primary,
        marginBottom: 4,
    },
    summaryLabel: {
        fontSize: 12,
        color: COLORS.textSecondary,
        textAlign: 'center',
    },
    summaryDivider: {
        width: 1,
        backgroundColor: COLORS.border,
        marginHorizontal: 16,
    },
    timelineSection: {
        marginBottom: 24,
    },
    emptyState: {
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 60,
    },
    emptyIcon: {
        fontSize: 64,
        marginBottom: 16,
    },
    emptyTitle: {
        fontSize: 20,
        fontWeight: '700',
        color: COLORS.textPrimary,
        marginBottom: 8,
    },
    emptyMessage: {
        fontSize: 14,
        color: COLORS.textSecondary,
        textAlign: 'center',
        marginBottom: 24,
        paddingHorizontal: 40,
    },
    emptyButton: {
        backgroundColor: COLORS.primary,
        borderRadius: 12,
        paddingVertical: 14,
        paddingHorizontal: 24,
    },
    emptyButtonText: {
        fontSize: 16,
        fontWeight: '600',
        color: COLORS.textWhite,
    },
    modalOverlay: {
        flex: 1,
        backgroundColor: COLORS.overlay,
        justifyContent: 'flex-end',
    },
    modalContent: {
        backgroundColor: COLORS.background,
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        padding: 24,
        maxHeight: '80%',
    },
    modalHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20,
    },
    modalTitle: {
        fontSize: 22,
        fontWeight: '700',
        color: COLORS.textPrimary,
    },
    modalClose: {
        fontSize: 24,
        color: COLORS.textSecondary,
        fontWeight: '300',
    },
    modalScroll: {
        maxHeight: 400,
        marginBottom: 20,
    },
    modalDetailRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: COLORS.border,
    },
    modalDetailLabel: {
        fontSize: 14,
        color: COLORS.textSecondary,
        fontWeight: '500',
    },
    modalDetailValue: {
        fontSize: 14,
        color: COLORS.textPrimary,
        fontWeight: '600',
    },
    modalStatusBadge: {
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 12,
    },
    modalStatusText: {
        fontSize: 12,
        fontWeight: '600',
        color: COLORS.textWhite,
        textTransform: 'capitalize',
    },
    modalSection: {
        marginTop: 16,
    },
    modalSectionTitle: {
        fontSize: 14,
        fontWeight: '700',
        color: COLORS.textPrimary,
        marginBottom: 8,
    },
    modalSectionText: {
        fontSize: 14,
        color: COLORS.textSecondary,
        lineHeight: 20,
    },
    modalButton: {
        backgroundColor: COLORS.primary,
        borderRadius: 12,
        paddingVertical: 16,
        alignItems: 'center',
    },
    modalButtonText: {
        fontSize: 16,
        fontWeight: '700',
        color: COLORS.textWhite,
    },
});

export default HistoryScreen;
