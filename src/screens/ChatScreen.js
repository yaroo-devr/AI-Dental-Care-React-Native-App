import React, { useState, useRef, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TextInput,
    TouchableOpacity,
    SafeAreaView,
    StatusBar,
    KeyboardAvoidingView,
    Platform,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { COLORS } from '../utils/colors';
import { getAIResponse } from '../utils/helpers';
import { AI_CHAT_RESPONSES, ORAL_CARE_TIPS } from '../utils/dummyData';
import { ChatBubble } from '../components';

/**
 * ChatScreen Component
 * AI-powered chatbot for oral health tips and preventive care suggestions
 */
const ChatScreen = ({ navigation }) => {
    const [messages, setMessages] = useState([
        {
            id: '1',
            message: AI_CHAT_RESPONSES.greeting,
            sender: 'ai',
            timestamp: new Date().toLocaleTimeString('en-US', {
                hour: 'numeric',
                minute: '2-digit',
            }),
        },
    ]);
    const [inputText, setInputText] = useState('');
    const scrollViewRef = useRef(null);

    useEffect(() => {
        // Scroll to bottom when new messages arrive
        scrollViewRef.current?.scrollToEnd({ animated: true });
    }, [messages]);

    const handleSend = () => {
        if (inputText.trim() === '') return;

        const userMessage = {
            id: Date.now().toString(),
            message: inputText,
            sender: 'user',
            timestamp: new Date().toLocaleTimeString('en-US', {
                hour: 'numeric',
                minute: '2-digit',
            }),
        };

        setMessages((prev) => [...prev, userMessage]);
        setInputText('');

        // Simulate AI response with a slight delay
        setTimeout(() => {
            const aiResponse = getAIResponse(inputText, AI_CHAT_RESPONSES);
            const aiMessage = {
                id: (Date.now() + 1).toString(),
                message: aiResponse,
                sender: 'ai',
                timestamp: new Date().toLocaleTimeString('en-US', {
                    hour: 'numeric',
                    minute: '2-digit',
                }),
            };
            setMessages((prev) => [...prev, aiMessage]);
        }, 800);
    };

    const handleQuickQuestion = (question) => {
        setInputText(question);
    };

    const quickQuestions = [
        'How often should I brush?',
        'Is flossing really necessary?',
        'My tooth hurts',
        'How to whiten teeth?',
        'Sensitive teeth help',
    ];

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />

            {/* Header */}
            <View style={styles.header}>
                <View style={styles.headerContent}>
                    <View style={styles.aiAvatar}>
                        <Icon name="smart-toy" size={32} color={COLORS.primary} />
                    </View>
                    <View style={styles.headerInfo}>
                        <Text style={styles.headerTitle}>AI Dental Assistant</Text>
                        <View style={styles.statusIndicator}>
                            <View style={styles.statusDot} />
                            <Text style={styles.statusText}>Online</Text>
                        </View>
                    </View>
                </View>
            </View>

            <KeyboardAvoidingView
                style={styles.keyboardView}
                behavior={Platform.OS === 'ios' ? 'padding' : undefined}
                keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
            >
                {/* Messages Area */}
                <ScrollView
                    ref={scrollViewRef}
                    style={styles.messagesContainer}
                    contentContainerStyle={styles.messagesContent}
                    showsVerticalScrollIndicator={false}
                    onContentSizeChange={() =>
                        scrollViewRef.current?.scrollToEnd({ animated: true })
                    }
                >
                    {/* Welcome Card */}
                    {messages.length === 1 && (
                        <View style={styles.welcomeCard}>
                            <Text style={styles.welcomeTitle}>
                                Welcome to AI Dental Assistant! 🦷
                            </Text>
                            <Text style={styles.welcomeText}>
                                Ask me anything about oral health, dental care, or preventive tips.
                                I'm here to help!
                            </Text>
                        </View>
                    )}

                    {/* Quick Questions (shown only at start) */}
                    {messages.length === 1 && (
                        <View style={styles.quickQuestionsSection}>
                            <Text style={styles.quickQuestionsTitle}>
                                Quick Questions 💡
                            </Text>
                            <View style={styles.quickQuestionsGrid}>
                                {quickQuestions.map((question, index) => (
                                    <TouchableOpacity
                                        key={index}
                                        style={styles.quickQuestionButton}
                                        onPress={() => handleQuickQuestion(question)}
                                    >
                                        <Text style={styles.quickQuestionText}>{question}</Text>
                                    </TouchableOpacity>
                                ))}
                            </View>
                        </View>
                    )}

                    {/* Chat Messages */}
                    {messages.map((msg) => (
                        <ChatBubble
                            key={msg.id}
                            message={msg.message}
                            sender={msg.sender}
                            timestamp={msg.timestamp}
                        />
                    ))}

                    {/* Daily Tips Section (shown in chat) */}
                    {messages.length > 3 && messages.length % 6 === 0 && (
                        <View style={styles.tipsCard}>
                            <Text style={styles.tipsTitle}>💡 Daily Tip</Text>
                            <Text style={styles.tipsText}>
                                {ORAL_CARE_TIPS[Math.floor(Math.random() * ORAL_CARE_TIPS.length)].description}
                            </Text>
                        </View>
                    )}
                </ScrollView>

                {/* Input Area */}
                <View style={styles.inputContainer}>
                    <View style={styles.inputWrapper}>
                        <TextInput
                            style={styles.input}
                            placeholder="Ask me anything about dental care..."
                            placeholderTextColor={COLORS.textLight}
                            value={inputText}
                            onChangeText={setInputText}
                            multiline
                            maxLength={500}
                            onSubmitEditing={handleSend}
                        />
                        <TouchableOpacity
                            style={[
                                styles.sendButton,
                                inputText.trim() === '' && styles.sendButtonDisabled,
                            ]}
                            onPress={handleSend}
                            disabled={inputText.trim() === ''}
                        >
                            <Icon name="send" size={24} color={COLORS.textWhite} />
                        </TouchableOpacity>
                    </View>
                    <View style={styles.suggestedActions}>
                        <TouchableOpacity
                            style={styles.actionChip}
                            onPress={() => handleQuickQuestion('Brushing tips')}
                        >
                            <Text style={styles.actionChipText}>🪥 Brushing</Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            style={styles.actionChip}
                            onPress={() => handleQuickQuestion('Flossing guide')}
                        >
                            <Text style={styles.actionChipText}>🧵 Flossing</Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            style={styles.actionChip}
                            onPress={() => navigation.navigate('BookAppointment')}
                        >
                            <Text style={styles.actionChipText}>📅 Book</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.backgroundGray,
    },
    header: {
        backgroundColor: COLORS.background,
        paddingHorizontal: 16,
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: COLORS.border,
    },
    headerContent: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    aiAvatar: {
        width: 50,
        height: 50,
        borderRadius: 25,
        backgroundColor: COLORS.backgroundMint,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
    },
    aiAvatarText: {
        fontSize: 28,
    },
    headerInfo: {
        flex: 1,
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: COLORS.textPrimary,
        marginBottom: 4,
    },
    statusIndicator: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    statusDot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: COLORS.success,
        marginRight: 6,
    },
    statusText: {
        fontSize: 12,
        color: COLORS.textSecondary,
    },
    keyboardView: {
        flex: 1,
    },
    messagesContainer: {
        flex: 1,
    },
    messagesContent: {
        paddingVertical: 16,
        paddingBottom: 24,
    },
    welcomeCard: {
        backgroundColor: COLORS.backgroundMint,
        borderRadius: 16,
        padding: 20,
        marginHorizontal: 16,
        marginBottom: 16,
        borderWidth: 1,
        borderColor: COLORS.primary,
    },
    welcomeTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: COLORS.textPrimary,
        marginBottom: 8,
    },
    welcomeText: {
        fontSize: 14,
        color: COLORS.textSecondary,
        lineHeight: 20,
    },
    quickQuestionsSection: {
        paddingHorizontal: 16,
        marginBottom: 16,
    },
    quickQuestionsTitle: {
        fontSize: 16,
        fontWeight: '700',
        color: COLORS.textPrimary,
        marginBottom: 12,
    },
    quickQuestionsGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 8,
    },
    quickQuestionButton: {
        backgroundColor: COLORS.background,
        borderRadius: 20,
        paddingVertical: 10,
        paddingHorizontal: 16,
        borderWidth: 1,
        borderColor: COLORS.border,
    },
    quickQuestionText: {
        fontSize: 13,
        color: COLORS.textPrimary,
        fontWeight: '500',
    },
    tipsCard: {
        backgroundColor: '#FFF9C4',
        borderRadius: 12,
        padding: 16,
        marginHorizontal: 16,
        marginVertical: 8,
        borderLeftWidth: 4,
        borderLeftColor: '#FDD835',
    },
    tipsTitle: {
        fontSize: 14,
        fontWeight: '700',
        color: COLORS.textPrimary,
        marginBottom: 6,
    },
    tipsText: {
        fontSize: 13,
        color: COLORS.textSecondary,
        lineHeight: 18,
    },
    inputContainer: {
        backgroundColor: COLORS.background,
        borderTopWidth: 1,
        borderTopColor: COLORS.border,
        padding: 12,
        paddingBottom: Platform.OS === 'ios' ? 12 : 12,
    },
    inputWrapper: {
        flexDirection: 'row',
        alignItems: 'flex-end',
        backgroundColor: COLORS.backgroundGray,
        borderRadius: 24,
        paddingHorizontal: 16,
        paddingVertical: 8,
        marginBottom: 8,
    },
    input: {
        flex: 1,
        fontSize: 15,
        color: COLORS.textPrimary,
        maxHeight: 100,
        paddingVertical: 8,
    },
    sendButton: {
        width: 36,
        height: 36,
        borderRadius: 18,
        backgroundColor: COLORS.primary,
        justifyContent: 'center',
        alignItems: 'center',
        marginLeft: 8,
    },
    sendButtonDisabled: {
        backgroundColor: COLORS.disabled,
    },
    sendButtonText: {
        color: COLORS.textWhite,
        fontSize: 18,
        fontWeight: 'bold',
    },
    suggestedActions: {
        flexDirection: 'row',
        gap: 8,
    },
    actionChip: {
        backgroundColor: COLORS.backgroundMint,
        borderRadius: 16,
        paddingVertical: 8,
        paddingHorizontal: 12,
        borderWidth: 1,
        borderColor: COLORS.primary,
    },
    actionChipText: {
        fontSize: 12,
        color: COLORS.primary,
        fontWeight: '600',
    },
});

export default ChatScreen;
