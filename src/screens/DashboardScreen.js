import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    SafeAreaView,
    StatusBar,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { COLORS } from '../utils/colors';
import { getGreeting, daysUntil, formatDate } from '../utils/helpers';
import { APPOINTMENTS, CARE_STREAK, HEALTH_STATS, ORAL_CARE_TIPS } from '../utils/dummyData';
import { AppointmentCard } from '../components';

/**
 * DashboardScreen Component
 * Home screen with welcome banner, next appointment, AI dentist section, and care streak
 */
const DashboardScreen = ({ navigation }) => {
    const [userName] = useState('Alex'); // In production, this would come from auth state

    const nextAppointment = APPOINTMENTS.find(apt => apt.status === 'upcoming');
    const upcomingAppointments = APPOINTMENTS.filter(apt => apt.status === 'upcoming');

    const handleAIAssistant = () => {
        navigation.navigate('Chat');
    };

    const handleBookAppointment = () => {
        navigation.navigate('BookAppointment');
    };

    const handleViewHistory = () => {
        navigation.navigate('History');
    };

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />
            <ScrollView
                style={styles.scrollView}
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
            >
                {/* Header / Welcome Banner */}
                <View style={styles.header}>
                    <View>
                        <Text style={styles.greeting}>{getGreeting()},</Text>
                        <Text style={styles.userName}>{userName}!</Text>
                    </View>
                    <TouchableOpacity style={styles.profileButton}>
                        <Icon name="account-circle" size={40} color={COLORS.primary} />
                    </TouchableOpacity>
                </View>

                {/* Oral Health Score Card */}
                <View style={styles.scoreCard}>
                    <View style={styles.scoreContent}>
                        <Text style={styles.scoreLabel}>Oral Health Score</Text>
                        <Text style={styles.scoreValue}>{HEALTH_STATS.oralHealthScore}</Text>
                        <Text style={styles.scoreSubtext}>Great job! Keep it up</Text>
                    </View>
                    <View style={styles.scoreCircle}>
                        <Icon name="mood" size={48} color={COLORS.textWhite} />
                    </View>
                </View>

                {/* Next Appointment Section */}
                {nextAppointment && (
                    <View style={styles.section}>
                        <View style={styles.sectionHeader}>
                            <Text style={styles.sectionTitle}>Next Appointment</Text>
                            <Text style={styles.daysUntil}>
                                {daysUntil(nextAppointment.date)} days
                            </Text>
                        </View>
                        <AppointmentCard
                            appointment={nextAppointment}
                            onPress={() => handleViewHistory()}
                        />
                    </View>
                )}

                {/* Care Streak Card */}
                <View style={styles.streakCard}>
                    <View style={styles.streakHeader}>
                        <View style={styles.streakTitleRow}>
                            <Text style={styles.streakTitle}>Brushing Streak</Text>
                            <Icon name="local-fire-department" size={24} color={COLORS.warning} />
                        </View>
                        <Text style={styles.streakDays}>{CARE_STREAK.currentStreak} days</Text>
                    </View>
                    <View style={styles.streakStats}>
                        <View style={styles.streakStat}>
                            <Text style={styles.streakStatLabel}>Total Days</Text>
                            <Text style={styles.streakStatValue}>{CARE_STREAK.totalDays}</Text>
                        </View>
                        <View style={styles.streakDivider} />
                        <View style={styles.streakStat}>
                            <Text style={styles.streakStatLabel}>Best Streak</Text>
                            <Text style={styles.streakStatValue}>{CARE_STREAK.longestStreak}</Text>
                        </View>
                    </View>
                </View>

                {/* Ask AI Dentist Section */}
                <TouchableOpacity
                    style={styles.aiCard}
                    activeOpacity={0.8}
                    onPress={handleAIAssistant}
                >
                    <View style={styles.aiIcon}>
                        <Icon name="smart-toy" size={32} color={COLORS.primary} />
                    </View>
                    <View style={styles.aiContent}>
                        <Text style={styles.aiTitle}>Ask AI Dentist</Text>
                        <Text style={styles.aiSubtext}>
                            Get instant answers to your oral health questions
                        </Text>
                    </View>
                    <Icon name="arrow-forward" size={24} color={COLORS.primary} />
                </TouchableOpacity>

                {/* Quick Tips */}
                <View style={styles.section}>
                    <View style={styles.sectionTitleRow}>
                        <Text style={styles.sectionTitle}>Daily Oral Care Tips</Text>
                        <Icon name="lightbulb" size={20} color={COLORS.warning} />
                    </View>
                    <ScrollView
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        style={styles.tipsScroll}
                    >
                        {ORAL_CARE_TIPS.slice(0, 3).map((tip) => (
                            <View key={tip.id} style={styles.tipCard}>
                                <Text style={styles.tipIcon}>{tip.icon}</Text>
                                <Text style={styles.tipTitle}>{tip.title}</Text>
                                <Text style={styles.tipCategory}>{tip.category}</Text>
                            </View>
                        ))}
                    </ScrollView>
                </View>

                {/* Quick Actions */}
                <View style={styles.actionsSection}>
                    <Text style={styles.sectionTitle}>Quick Actions</Text>
                    <View style={styles.actionsGrid}>
                        <TouchableOpacity
                            style={styles.actionButton}
                            onPress={handleBookAppointment}
                        >
                            <Icon name="event" size={32} color={COLORS.primary} />
                            <Text style={styles.actionText}>Book Appointment</Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            style={styles.actionButton}
                            onPress={handleViewHistory}
                        >
                            <Icon name="history" size={32} color={COLORS.primary} />
                            <Text style={styles.actionText}>View History</Text>
                        </TouchableOpacity>
                    </View>
                </View>
          

            {/* Stats Summary */}
            <View style={styles.statsCard}>
                <Text style={styles.statsTitle}>This Year Summary</Text>
                <View style={styles.statsGrid}>
                    <View style={styles.statItem}>
                        <Text style={styles.statValue}>{HEALTH_STATS.appointmentsThisYear}</Text>
                        <Text style={styles.statLabel}>Visits</Text>
                    </View>
                    <View style={styles.statItem}>
                        <Text style={styles.statValue}>{HEALTH_STATS.missedAppointments}</Text>
                        <Text style={styles.statLabel}>Missed</Text>
                    </View>
                    <View style={styles.statItem}>
                        <Text style={styles.statValue}>{upcomingAppointments.length}</Text>
                        <Text style={styles.statLabel}>Upcoming</Text>
                    </View>
                </View>
            </View>
        </ScrollView>
        </SafeAreaView >
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.backgroundGray,
    },
    scrollView: {
        flex: 1,
    },
    scrollContent: {
        padding: 16,
        paddingBottom: 24,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20,
    },
    greeting: {
        fontSize: 16,
        color: COLORS.textSecondary,
    },
    userName: {
        fontSize: 28,
        fontWeight: '700',
        color: COLORS.textPrimary,
        marginTop: 4,
    },
    profileButton: {
        width: 48,
        height: 48,
        borderRadius: 24,
        backgroundColor: COLORS.backgroundMint,
        justifyContent: 'center',
        alignItems: 'center',
    },
    scoreCard: {
        backgroundColor: COLORS.primary,
        borderRadius: 20,
        padding: 20,
        marginBottom: 24,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        shadowColor: COLORS.shadow,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.15,
        shadowRadius: 12,
        elevation: 5,
    },
    scoreContent: {
        flex: 1,
    },
    scoreLabel: {
        fontSize: 14,
        color: COLORS.backgroundMint,
        marginBottom: 8,
    },
    scoreValue: {
        fontSize: 48,
        fontWeight: '700',
        color: COLORS.textWhite,
    },
    scoreSubtext: {
        fontSize: 14,
        color: COLORS.backgroundMint,
        marginTop: 4,
    },
    scoreCircle: {
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: COLORS.primaryLight,
        justifyContent: 'center',
        alignItems: 'center',
    },
    section: {
        marginBottom: 24,
    },
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 12,
    },
    sectionTitleRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        marginBottom: 12,
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: '700',
        color: COLORS.textPrimary,
        marginBottom: 12,
    },
    daysUntil: {
        fontSize: 14,
        color: COLORS.primary,
        fontWeight: '600',
        backgroundColor: COLORS.backgroundMint,
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 12,
    },
    streakCard: {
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
    streakHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 16,
    },
    streakTitleRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    streakTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: COLORS.textPrimary,
    },
    streakDays: {
        fontSize: 24,
        fontWeight: '700',
        color: COLORS.primary,
    },
    streakStats: {
        flexDirection: 'row',
        justifyContent: 'space-around',
    },
    streakStat: {
        alignItems: 'center',
        flex: 1,
    },
    streakStatLabel: {
        fontSize: 12,
        color: COLORS.textSecondary,
        marginBottom: 4,
    },
    streakStatValue: {
        fontSize: 20,
        fontWeight: '600',
        color: COLORS.textPrimary,
    },
    streakDivider: {
        width: 1,
        backgroundColor: COLORS.border,
        marginHorizontal: 16,
    },
    aiCard: {
        backgroundColor: COLORS.backgroundMint,
        borderRadius: 16,
        padding: 16,
        marginBottom: 24,
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 2,
        borderColor: COLORS.primary,
    },
    aiIcon: {
        width: 50,
        height: 50,
        borderRadius: 25,
        backgroundColor: COLORS.background,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
    },
    aiContent: {
        flex: 1,
    },
    aiTitle: {
        fontSize: 16,
        fontWeight: '700',
        color: COLORS.textPrimary,
        marginBottom: 4,
    },
    aiSubtext: {
        fontSize: 13,
        color: COLORS.textSecondary,
    },
    tipsScroll: {
        marginTop: 8,
    },
    tipCard: {
        backgroundColor: COLORS.background,
        borderRadius: 12,
        padding: 16,
        marginRight: 12,
        width: 140,
        shadowColor: COLORS.shadow,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 2,
    },
    tipIcon: {
        fontSize: 32,
        marginBottom: 8,
    },
    tipTitle: {
        fontSize: 14,
        fontWeight: '600',
        color: COLORS.textPrimary,
        marginBottom: 4,
    },
    tipCategory: {
        fontSize: 11,
        color: COLORS.textSecondary,
    },
    actionsSection: {
        marginBottom: 24,
    },
    actionsGrid: {
        flexDirection: 'row',
        gap: 12,
    },
    actionButton: {
        flex: 1,
        backgroundColor: COLORS.background,
        borderRadius: 12,
        padding: 16,
        alignItems: 'center',
        shadowColor: COLORS.shadow,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 2,
    },
    actionText: {
        fontSize: 13,
        fontWeight: '600',
        color: COLORS.textPrimary,
        textAlign: 'center',
        marginTop: 8,
    },
    statsCard: {
        backgroundColor: COLORS.background,
        borderRadius: 16,
        padding: 20,
        shadowColor: COLORS.shadow,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 3,
    },
    statsTitle: {
        fontSize: 16,
        fontWeight: '700',
        color: COLORS.textPrimary,
        marginBottom: 16,
    },
    statsGrid: {
        flexDirection: 'row',
        justifyContent: 'space-around',
    },
    statItem: {
        alignItems: 'center',
    },
    statValue: {
        fontSize: 28,
        fontWeight: '700',
        color: COLORS.primary,
        marginBottom: 4,
    },
    statLabel: {
        fontSize: 13,
        color: COLORS.textSecondary,
    },
});

export default DashboardScreen;
