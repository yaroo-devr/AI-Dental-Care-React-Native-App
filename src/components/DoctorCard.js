import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    Animated,
} from 'react-native';
import { COLORS } from '../utils/colors';

/**
 * DoctorCard Component
 * Displays doctor information in a card format
 * 
 * @param {Object} doctor - Doctor data
 * @param {Function} onPress - Callback when card is pressed
 * @param {boolean} selected - Whether the doctor is selected
 */
const DoctorCard = ({ doctor, onPress, selected = false, style }) => {
    const scaleAnim = React.useRef(new Animated.Value(1)).current;

    const handlePressIn = () => {
        Animated.spring(scaleAnim, {
            toValue: 0.95,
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

    return (
        <TouchableOpacity
            activeOpacity={0.9}
            onPressIn={handlePressIn}
            onPressOut={handlePressOut}
            onPress={() => onPress && onPress(doctor)}
        >
            <Animated.View
                style={[
                    styles.card,
                    selected && styles.selectedCard,
                    !doctor.available && styles.unavailableCard,
                    style,
                    { transform: [{ scale: scaleAnim }] },
                ]}
            >
                <View style={styles.avatarContainer}>
                    <Text style={styles.avatar}>{doctor.avatar}</Text>
                    {selected && (
                        <View style={styles.selectedBadge}>
                            <Text style={styles.checkmark}>✓</Text>
                        </View>
                    )}
                    {!doctor.available && (
                        <View style={styles.unavailableBadge}>
                            <Text style={styles.unavailableText}>Busy</Text>
                        </View>
                    )}
                </View>

                <View style={styles.infoContainer}>
                    <Text style={styles.doctorName} numberOfLines={1}>
                        {doctor.name}
                    </Text>
                    <Text style={styles.specialty} numberOfLines={1}>
                        {doctor.specialty}
                    </Text>

                    <View style={styles.detailsRow}>
                        <View style={styles.ratingContainer}>
                            <Text style={styles.star}>⭐</Text>
                            <Text style={styles.rating}>{doctor.rating}</Text>
                        </View>
                        <Text style={styles.experience}>{doctor.experience}</Text>
                    </View>
                </View>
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
        marginHorizontal: 4,
        shadowColor: COLORS.shadow,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 3,
        borderWidth: 2,
        borderColor: COLORS.border,
        flexDirection: 'row',
        alignItems: 'center',
    },
    selectedCard: {
        borderColor: COLORS.primary,
        backgroundColor: COLORS.backgroundMint,
    },
    unavailableCard: {
        opacity: 0.6,
    },
    avatarContainer: {
        width: 70,
        height: 70,
        borderRadius: 35,
        backgroundColor: COLORS.backgroundMint,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 16,
        position: 'relative',
    },
    avatar: {
        fontSize: 36,
    },
    selectedBadge: {
        position: 'absolute',
        top: -2,
        right: -2,
        backgroundColor: COLORS.primary,
        width: 24,
        height: 24,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 2,
        borderColor: COLORS.background,
    },
    checkmark: {
        color: COLORS.textWhite,
        fontSize: 14,
        fontWeight: 'bold',
    },
    unavailableBadge: {
        position: 'absolute',
        bottom: -4,
        backgroundColor: COLORS.error,
        paddingHorizontal: 8,
        paddingVertical: 2,
        borderRadius: 8,
    },
    unavailableText: {
        color: COLORS.textWhite,
        fontSize: 10,
        fontWeight: '600',
    },
    infoContainer: {
        flex: 1,
    },
    doctorName: {
        fontSize: 18,
        fontWeight: '700',
        color: COLORS.textPrimary,
        marginBottom: 4,
    },
    specialty: {
        fontSize: 14,
        color: COLORS.textSecondary,
        marginBottom: 8,
    },
    detailsRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    ratingContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: COLORS.backgroundMint,
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 8,
    },
    star: {
        fontSize: 14,
        marginRight: 4,
    },
    rating: {
        fontSize: 14,
        fontWeight: '600',
        color: COLORS.textPrimary,
    },
    experience: {
        fontSize: 13,
        color: COLORS.textSecondary,
        fontWeight: '500',
    },
});

export default DoctorCard;
