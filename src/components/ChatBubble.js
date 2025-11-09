import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    Animated,
} from 'react-native';
import { COLORS } from '../utils/colors';

/**
 * ChatBubble Component
 * Displays chat messages in a bubble format
 * 
 * @param {string} message - The message text
 * @param {string} sender - 'user' or 'ai'
 * @param {string} timestamp - Message timestamp
 */
const ChatBubble = ({ message, sender = 'user', timestamp, style }) => {
    const isUser = sender === 'user';
    const fadeAnim = React.useRef(new Animated.Value(0)).current;
    const slideAnim = React.useRef(new Animated.Value(20)).current;

    React.useEffect(() => {
        Animated.parallel([
            Animated.timing(fadeAnim, {
                toValue: 1,
                duration: 300,
                useNativeDriver: true,
            }),
            Animated.spring(slideAnim, {
                toValue: 0,
                friction: 8,
                tension: 40,
                useNativeDriver: true,
            }),
        ]).start();
    }, []);

    return (
        <Animated.View
            style={[
                styles.container,
                isUser ? styles.userContainer : styles.aiContainer,
                style,
                {
                    opacity: fadeAnim,
                    transform: [{ translateY: slideAnim }],
                },
            ]}
        >
            {!isUser && (
                <View style={styles.aiAvatar}>
                    <Text style={styles.aiAvatarText}>🤖</Text>
                </View>
            )}

            <View
                style={[
                    styles.bubble,
                    isUser ? styles.userBubble : styles.aiBubble,
                ]}
            >
                {!isUser && (
                    <Text style={styles.senderName}>AI Dental Assistant</Text>
                )}
                <Text
                    style={[
                        styles.message,
                        isUser ? styles.userMessage : styles.aiMessage,
                    ]}
                >
                    {message}
                </Text>
                {timestamp && (
                    <Text style={styles.timestamp}>{timestamp}</Text>
                )}
            </View>

            {isUser && (
                <View style={styles.userAvatar}>
                    <Text style={styles.userAvatarText}>👤</Text>
                </View>
            )}
        </Animated.View>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        marginVertical: 8,
        paddingHorizontal: 16,
    },
    userContainer: {
        justifyContent: 'flex-end',
    },
    aiContainer: {
        justifyContent: 'flex-start',
    },
    bubble: {
        maxWidth: '75%',
        borderRadius: 20,
        padding: 12,
        shadowColor: COLORS.shadow,
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 2,
    },
    userBubble: {
        backgroundColor: COLORS.primary,
        borderBottomRightRadius: 4,
    },
    aiBubble: {
        backgroundColor: COLORS.background,
        borderWidth: 1,
        borderColor: COLORS.border,
        borderBottomLeftRadius: 4,
    },
    message: {
        fontSize: 15,
        lineHeight: 22,
    },
    userMessage: {
        color: COLORS.textWhite,
    },
    aiMessage: {
        color: COLORS.textPrimary,
    },
    senderName: {
        fontSize: 12,
        fontWeight: '600',
        color: COLORS.primary,
        marginBottom: 4,
    },
    timestamp: {
        fontSize: 11,
        color: COLORS.textLight,
        marginTop: 4,
        textAlign: 'right',
    },
    aiAvatar: {
        width: 36,
        height: 36,
        borderRadius: 18,
        backgroundColor: COLORS.backgroundMint,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 8,
    },
    aiAvatarText: {
        fontSize: 20,
    },
    userAvatar: {
        width: 36,
        height: 36,
        borderRadius: 18,
        backgroundColor: COLORS.primaryLight,
        justifyContent: 'center',
        alignItems: 'center',
        marginLeft: 8,
    },
    userAvatarText: {
        fontSize: 18,
    },
});

export default ChatBubble;
