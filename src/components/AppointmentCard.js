import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    Animated,
} from 'react-native';
import { COLORS } from '../utils/colors';
import { formatDate } from '../utils/helpers';

/**
 * AppointmentCard Component
 * Displays appointment information in a card format
 * 
 * @param {Object} appointment - Appointment data
 * @param {Function} onPress - Callback when card is pressed
 * @param {string} variant - Card variant ('default', 'compact', 'upcoming')
 */
const AppointmentCard = ({
    appointment,
    onPress,
    variant = 'default',
    style
}) => {
    const scaleAnim = React.useRef(new Animated.Value(1)).current;

    const handlePressIn = () => {
        Animated.spring(scaleAnim, {
            toValue: 0.97,
            useNativeDriver: true,
        }).start();
    };

    const handlePressOut = () => {
        Animated.spring(scaleAnim, {
            toValue: 1,
            friction: 3,
            tension: 40,
            useNativeDriver: true,
        }).start();
    };

    const getStatusColor = (status) => {
        const colors = {
            upcoming: COLORS.info,
            completed: COLORS.success,
            cancelled: COLORS.error,
            pending: COLORS.warning,
        };
        return colors[status] || colors.pending;
    };

    const renderCompactView = () => (
        <View style={styles.compactContent}>
            <View style={styles.compactIcon}>
                <Text style={styles.iconText}>🦷</Text>
            </View>
            <View style={styles.compactInfo}>
                <Text style={styles.compactType}>{appointment.type}</Text>
                <Text style={styles.compactDate}>
                    {formatDate(appointment.date, 'monthDay')} at {appointment.time}
                </Text>
            </View>
            <View style={[styles.statusDot, { backgroundColor: getStatusColor(appointment.status) }]} />
        </View>
    );

    const renderDefaultView = () => (
        <View style={styles.defaultContent}>
            <View style={styles.header}>
                <View style={styles.typeContainer}>
                    <Text style={styles.typeIcon}>🦷</Text>
                    <Text style={styles.typeName}>{appointment.type}</Text>
                </View>
                <View style={[styles.statusBadge, { backgroundColor: getStatusColor(appointment.status) }]}>
                    <Text style={styles.statusText}>
                        {appointment.status.charAt(0).toUpperCase() + appointment.status.slice(1)}
                    </Text>
                </View>
            </View>

            <View style={styles.divider} />

            <View style={styles.detailsContainer}>
                <View style={styles.detailRow}>
                    <Text style={styles.detailIcon}>👨‍⚕️</Text>
                    <Text style={styles.detailText}>{appointment.doctorName}</Text>
                </View>
                <View style={styles.detailRow}>
                    <Text style={styles.detailIcon}>📅</Text>
                    <Text style={styles.detailText}>
                        {formatDate(appointment.date, 'long')}
                    </Text>
                </View>
                <View style={styles.detailRow}>
                    <Text style={styles.detailIcon}>⏰</Text>
                    <Text style={styles.detailText}>{appointment.time}</Text>
                </View>
            </View>

            {appointment.qrCode && (
                <View style={styles.qrContainer}>
                    <Text style={styles.qrLabel}>Appointment Code:</Text>
                    <Text style={styles.qrCode}>{appointment.qrCode}</Text>
                </View>
            )}
        </View>
    );

    return (
        <TouchableOpacity
            activeOpacity={0.9}
            onPressIn={handlePressIn}
            onPressOut={handlePressOut}
            onPress={onPress}
            disabled={!onPress}
        >
            <Animated.View
                style={[
                    styles.card,
                    variant === 'compact' && styles.compactCard,
                    style,
                    { transform: [{ scale: scaleAnim }] },
                ]}
            >
                {variant === 'compact' ? renderCompactView() : renderDefaultView()}
            </Animated.View>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    card: {
        backgroundColor: COLORS.background,
        borderRadius: 16,
        padding: 16,
        marginVertical: 8,
        shadowColor: COLORS.shadow,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 3,
        borderWidth: 1,
        borderColor: COLORS.border,
    },
    compactCard: {
        padding: 12,
    },
    // Compact variant styles
    compactContent: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    compactIcon: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: COLORS.backgroundMint,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
    },
    iconText: {
        fontSize: 20,
    },
    compactInfo: {
        flex: 1,
    },
    compactType: {
        fontSize: 16,
        fontWeight: '600',
        color: COLORS.textPrimary,
        marginBottom: 2,
    },
    compactDate: {
        fontSize: 13,
        color: COLORS.textSecondary,
    },
    statusDot: {
        width: 10,
        height: 10,
        borderRadius: 5,
    },
    // Default variant styles
    defaultContent: {
        // Container for default view
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 12,
    },
    typeContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
    },
    typeIcon: {
        fontSize: 24,
        marginRight: 8,
    },
    typeName: {
        fontSize: 18,
        fontWeight: '700',
        color: COLORS.textPrimary,
        flex: 1,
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
    divider: {
        height: 1,
        backgroundColor: COLORS.border,
        marginVertical: 12,
    },
    detailsContainer: {
        gap: 8,
    },
    detailRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    detailIcon: {
        fontSize: 18,
        marginRight: 8,
        width: 24,
    },
    detailText: {
        fontSize: 14,
        color: COLORS.textSecondary,
        flex: 1,
    },
    qrContainer: {
        marginTop: 12,
        padding: 12,
        backgroundColor: COLORS.backgroundMint,
        borderRadius: 8,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    qrLabel: {
        fontSize: 13,
        color: COLORS.textSecondary,
        fontWeight: '500',
    },
    qrCode: {
        fontSize: 14,
        color: COLORS.primary,
        fontWeight: '700',
        fontFamily: 'monospace',
    },
});

export default AppointmentCard;
