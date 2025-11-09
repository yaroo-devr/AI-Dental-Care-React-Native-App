import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
} from 'react-native';
import { COLORS } from '../utils/colors';
import { formatDate } from '../utils/helpers';

/**
 * TreatmentItem Component
 * Displays treatment history in a timeline format
 * 
 * @param {Object} treatment - Treatment data
 * @param {Function} onPress - Callback when item is pressed
 * @param {boolean} isLast - Whether this is the last item in the list
 */
const TreatmentItem = ({ treatment, onPress, isLast = false, style }) => {
    return (
        <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => onPress && onPress(treatment)}
            style={[styles.container, style]}
        >
            <View style={styles.timelineContainer}>
                <View style={styles.timelineDot} />
                {!isLast && <View style={styles.timelineLine} />}
            </View>

            <View style={styles.contentContainer}>
                <View style={styles.card}>
                    <View style={styles.header}>
                        <View style={styles.titleContainer}>
                            <Text style={styles.typeIcon}>🦷</Text>
                            <Text style={styles.type}>{treatment.type}</Text>
                        </View>
                        <Text style={styles.cost}>{treatment.cost}</Text>
                    </View>

                    <View style={styles.dateContainer}>
                        <Text style={styles.dateIcon}>📅</Text>
                        <Text style={styles.date}>{formatDate(treatment.date, 'long')}</Text>
                    </View>

                    <View style={styles.doctorContainer}>
                        <Text style={styles.doctorIcon}>👨‍⚕️</Text>
                        <Text style={styles.doctorName}>{treatment.doctorName}</Text>
                    </View>

                    <Text style={styles.description}>{treatment.description}</Text>

                    {treatment.notes && (
                        <View style={styles.notesContainer}>
                            <Text style={styles.notesLabel}>Notes:</Text>
                            <Text style={styles.notes}>{treatment.notes}</Text>
                        </View>
                    )}

                    <View style={styles.statusContainer}>
                        <View style={[styles.statusBadge, getStatusStyle(treatment.status)]}>
                            <Text style={styles.statusText}>
                                {treatment.status.charAt(0).toUpperCase() + treatment.status.slice(1)}
                            </Text>
                        </View>
                    </View>
                </View>
            </View>
        </TouchableOpacity>
    );
};

const getStatusStyle = (status) => {
    const styles = {
        completed: { backgroundColor: COLORS.success },
        pending: { backgroundColor: COLORS.warning },
        cancelled: { backgroundColor: COLORS.error },
    };
    return styles[status] || styles.completed;
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        marginBottom: 16,
    },
    timelineContainer: {
        width: 30,
        alignItems: 'center',
        marginRight: 12,
    },
    timelineDot: {
        width: 16,
        height: 16,
        borderRadius: 8,
        backgroundColor: COLORS.primary,
        borderWidth: 3,
        borderColor: COLORS.backgroundMint,
        zIndex: 1,
    },
    timelineLine: {
        width: 2,
        flex: 1,
        backgroundColor: COLORS.border,
        marginTop: 4,
    },
    contentContainer: {
        flex: 1,
    },
    card: {
        backgroundColor: COLORS.background,
        borderRadius: 16,
        padding: 16,
        shadowColor: COLORS.shadow,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 3,
        borderWidth: 1,
        borderColor: COLORS.border,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 12,
    },
    titleContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
    },
    typeIcon: {
        fontSize: 20,
        marginRight: 8,
    },
    type: {
        fontSize: 18,
        fontWeight: '700',
        color: COLORS.textPrimary,
        flex: 1,
    },
    cost: {
        fontSize: 18,
        fontWeight: '700',
        color: COLORS.primary,
    },
    dateContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 8,
    },
    dateIcon: {
        fontSize: 14,
        marginRight: 6,
    },
    date: {
        fontSize: 14,
        color: COLORS.textSecondary,
    },
    doctorContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 12,
    },
    doctorIcon: {
        fontSize: 14,
        marginRight: 6,
    },
    doctorName: {
        fontSize: 14,
        color: COLORS.textSecondary,
        fontWeight: '500',
    },
    description: {
        fontSize: 14,
        color: COLORS.textPrimary,
        lineHeight: 20,
        marginBottom: 12,
    },
    notesContainer: {
        backgroundColor: COLORS.backgroundMint,
        padding: 12,
        borderRadius: 8,
        marginBottom: 12,
    },
    notesLabel: {
        fontSize: 12,
        fontWeight: '600',
        color: COLORS.primary,
        marginBottom: 4,
    },
    notes: {
        fontSize: 13,
        color: COLORS.textSecondary,
        lineHeight: 18,
    },
    statusContainer: {
        alignItems: 'flex-start',
    },
    statusBadge: {
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 12,
    },
    statusText: {
        fontSize: 12,
        fontWeight: '600',
        color: COLORS.textWhite,
    },
});

export default TreatmentItem;
