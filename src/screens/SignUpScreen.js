import React, { useState } from 'react';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    ScrollView,
    KeyboardAvoidingView,
    Platform,
    Alert,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { COLORS } from '../utils/colors';
import { validateEmail, validatePassword } from '../utils/helpers';

const SignUpScreen = ({ navigation }) => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        password: '',
        confirmPassword: '',
    });
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [errors, setErrors] = useState({});
    const [agreedToTerms, setAgreedToTerms] = useState(false);

    const handleInputChange = (field, value) => {
        setFormData(prev => ({ ...prev, [field]: value }));
        // Clear error when user starts typing
        if (errors[field]) {
            setErrors(prev => ({ ...prev, [field]: '' }));
        }
    };

    const handleSignUp = () => {
        // Reset errors
        setErrors({});
        const newErrors = {};

        // Validate name
        if (!formData.name.trim()) {
            newErrors.name = 'Name is required';
        } else if (formData.name.trim().length < 2) {
            newErrors.name = 'Name must be at least 2 characters';
        }

        // Validate email
        if (!formData.email.trim()) {
            newErrors.email = 'Email is required';
        } else if (!validateEmail(formData.email)) {
            newErrors.email = 'Please enter a valid email';
        }

        // Validate phone (optional but if provided, should be valid)
        if (formData.phone && formData.phone.trim().length > 0) {
            const phoneRegex = /^[+]?[\d\s()-]{10,}$/;
            if (!phoneRegex.test(formData.phone)) {
                newErrors.phone = 'Please enter a valid phone number';
            }
        }

        // Validate password
        const passwordValidation = validatePassword(formData.password);
        if (!passwordValidation.isValid) {
            newErrors.password = passwordValidation.message;
        }

        // Validate confirm password
        if (!formData.confirmPassword.trim()) {
            newErrors.confirmPassword = 'Please confirm your password';
        } else if (formData.password !== formData.confirmPassword) {
            newErrors.confirmPassword = 'Passwords do not match';
        }

        // Validate terms agreement
        if (!agreedToTerms) {
            newErrors.terms = 'You must agree to the terms and conditions';
        }

        // If there are errors, show them
        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            return;
        }

        // Sign up successful (in real app, would call API)
        Alert.alert(
            'Success!',
            `Welcome to DentalCare AI, ${formData.name}! 🎉\n\nYour account has been created successfully.`,
            [
                {
                    text: 'Get Started',
                    onPress: () => navigation.replace('MainApp'),
                },
            ]
        );
    };

    return (
        <KeyboardAvoidingView
            style={styles.container}
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        >
            <ScrollView
                contentContainerStyle={styles.scrollContainer}
                keyboardShouldPersistTaps="handled"
                showsVerticalScrollIndicator={false}
            >
                {/* Header */}
                <View style={styles.header}>
                    <TouchableOpacity
                        style={styles.backButton}
                        onPress={() => navigation.goBack()}
                    >
                        <Icon name="arrow-back" size={24} color={COLORS.primary} />
                    </TouchableOpacity>
                    <View style={styles.iconCircle}>
                        <Icon name="person-add" size={50} color={COLORS.primary} />
                    </View>
                    <Text style={styles.title}>Create Account</Text>
                    <Text style={styles.subtitle}>Join DentalCare AI today</Text>
                </View>

                {/* Sign Up Form */}
                <View style={styles.formContainer}>
                    {/* Name Input */}
                    <View style={styles.inputContainer}>
                        <Icon name="person" size={24} color={COLORS.textSecondary} style={styles.inputIcon} />
                        <TextInput
                            style={[styles.input, errors.name && styles.inputError]}
                            placeholder="Full Name"
                            placeholderTextColor={COLORS.textSecondary}
                            value={formData.name}
                            onChangeText={(value) => handleInputChange('name', value)}
                            autoCapitalize="words"
                            autoCorrect={false}
                        />
                    </View>
                    {errors.name && <Text style={styles.errorText}>{errors.name}</Text>}

                    {/* Email Input */}
                    <View style={styles.inputContainer}>
                        <Icon name="email" size={24} color={COLORS.textSecondary} style={styles.inputIcon} />
                        <TextInput
                            style={[styles.input, errors.email && styles.inputError]}
                            placeholder="Email"
                            placeholderTextColor={COLORS.textSecondary}
                            value={formData.email}
                            onChangeText={(value) => handleInputChange('email', value)}
                            keyboardType="email-address"
                            autoCapitalize="none"
                            autoCorrect={false}
                        />
                    </View>
                    {errors.email && <Text style={styles.errorText}>{errors.email}</Text>}

                    {/* Phone Input */}
                    <View style={styles.inputContainer}>
                        <Icon name="phone" size={24} color={COLORS.textSecondary} style={styles.inputIcon} />
                        <TextInput
                            style={[styles.input, errors.phone && styles.inputError]}
                            placeholder="Phone (Optional)"
                            placeholderTextColor={COLORS.textSecondary}
                            value={formData.phone}
                            onChangeText={(value) => handleInputChange('phone', value)}
                            keyboardType="phone-pad"
                            autoCorrect={false}
                        />
                    </View>
                    {errors.phone && <Text style={styles.errorText}>{errors.phone}</Text>}

                    {/* Password Input */}
                    <View style={styles.inputContainer}>
                        <Icon name="lock" size={24} color={COLORS.textSecondary} style={styles.inputIcon} />
                        <TextInput
                            style={[styles.input, errors.password && styles.inputError]}
                            placeholder="Password"
                            placeholderTextColor={COLORS.textSecondary}
                            value={formData.password}
                            onChangeText={(value) => handleInputChange('password', value)}
                            secureTextEntry={!showPassword}
                            autoCapitalize="none"
                            autoCorrect={false}
                            textContentType="newPassword"
                            keyboardType="default"
                            importantForAutofill="no"
                        />
                        <TouchableOpacity
                            onPress={() => setShowPassword(!showPassword)}
                            style={styles.eyeIcon}
                        >
                            <Icon
                                name={showPassword ? 'visibility' : 'visibility-off'}
                                size={24}
                                color={COLORS.textSecondary}
                            />
                        </TouchableOpacity>
                    </View>
                    {errors.password && <Text style={styles.errorText}>{errors.password}</Text>}

                    {/* Confirm Password Input */}
                    <View style={styles.inputContainer}>
                        <Icon name="lock-outline" size={24} color={COLORS.textSecondary} style={styles.inputIcon} />
                        <TextInput
                            style={[styles.input, errors.confirmPassword && styles.inputError]}
                            placeholder="Confirm Password"
                            placeholderTextColor={COLORS.textSecondary}
                            value={formData.confirmPassword}
                            onChangeText={(value) => handleInputChange('confirmPassword', value)}
                            secureTextEntry={!showConfirmPassword}
                            autoCapitalize="none"
                            autoCorrect={false}
                            textContentType="newPassword"
                            keyboardType="default"
                            importantForAutofill="no"
                        />
                        <TouchableOpacity
                            onPress={() => setShowConfirmPassword(!showConfirmPassword)}
                            style={styles.eyeIcon}
                        >
                            <Icon
                                name={showConfirmPassword ? 'visibility' : 'visibility-off'}
                                size={24}
                                color={COLORS.textSecondary}
                            />
                        </TouchableOpacity>
                    </View>
                    {errors.confirmPassword && <Text style={styles.errorText}>{errors.confirmPassword}</Text>}

                    {/* Password Requirements */}
                    <View style={styles.requirementsContainer}>
                        <Text style={styles.requirementsTitle}>Password must contain:</Text>
                        <View style={styles.requirementRow}>
                            <Icon
                                name={formData.password.length >= 8 ? 'check-circle' : 'radio-button-unchecked'}
                                size={16}
                                color={formData.password.length >= 8 ? COLORS.primary : COLORS.textSecondary}
                            />
                            <Text style={styles.requirementText}>At least 8 characters</Text>
                        </View>
                        <View style={styles.requirementRow}>
                            <Icon
                                name={/[A-Z]/.test(formData.password) ? 'check-circle' : 'radio-button-unchecked'}
                                size={16}
                                color={/[A-Z]/.test(formData.password) ? COLORS.primary : COLORS.textSecondary}
                            />
                            <Text style={styles.requirementText}>One uppercase letter</Text>
                        </View>
                        <View style={styles.requirementRow}>
                            <Icon
                                name={/[0-9]/.test(formData.password) ? 'check-circle' : 'radio-button-unchecked'}
                                size={16}
                                color={/[0-9]/.test(formData.password) ? COLORS.primary : COLORS.textSecondary}
                            />
                            <Text style={styles.requirementText}>One number</Text>
                        </View>
                    </View>

                    {/* Terms and Conditions */}
                    <TouchableOpacity
                        style={styles.termsContainer}
                        onPress={() => setAgreedToTerms(!agreedToTerms)}
                        activeOpacity={0.7}
                    >
                        <Icon
                            name={agreedToTerms ? 'check-box' : 'check-box-outline-blank'}
                            size={24}
                            color={agreedToTerms ? COLORS.primary : COLORS.textSecondary}
                        />
                        <Text style={styles.termsText}>
                            I agree to the{' '}
                            <Text style={styles.termsLink}>Terms & Conditions</Text>
                            {' '}and{' '}
                            <Text style={styles.termsLink}>Privacy Policy</Text>
                        </Text>
                    </TouchableOpacity>
                    {errors.terms && <Text style={styles.errorText}>{errors.terms}</Text>}

                    {/* Sign Up Button */}
                    <TouchableOpacity
                        style={styles.signUpButton}
                        onPress={handleSignUp}
                        activeOpacity={0.8}
                    >
                        <Text style={styles.signUpButtonText}>Create Account</Text>
                        <Icon name="arrow-forward" size={20} color={COLORS.textWhite} />
                    </TouchableOpacity>

                    {/* Sign In Link */}
                    <View style={styles.signInContainer}>
                        <Text style={styles.signInText}>Already have an account? </Text>
                        <TouchableOpacity onPress={() => navigation.goBack()}>
                            <Text style={styles.signInLink}>Sign In</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </ScrollView>
        </KeyboardAvoidingView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    scrollContainer: {
        flexGrow: 1,
        padding: 24,
        paddingTop: 40,
    },
    header: {
        alignItems: 'center',
        marginBottom: 32,
    },
    backButton: {
        position: 'absolute',
        left: 0,
        top: 0,
        padding: 8,
        zIndex: 10,
    },
    iconCircle: {
        width: 90,
        height: 90,
        borderRadius: 45,
        backgroundColor: COLORS.cardBg,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 16,
        shadowColor: COLORS.primary,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 4,
    },
    title: {
        fontSize: 26,
        fontWeight: 'bold',
        color: COLORS.primary,
        marginBottom: 6,
    },
    subtitle: {
        fontSize: 14,
        color: COLORS.textSecondary,
        textAlign: 'center',
    },
    formContainer: {
        width: '100%',
    },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: COLORS.cardBg,
        borderRadius: 12,
        marginBottom: 8,
        paddingHorizontal: 16,
        height: 56,
        borderWidth: 0.5,
        borderColor: COLORS.border,
    },
    inputIcon: {
        marginRight: 12,
    },
    input: {
        flex: 1,
        fontSize: 16,
        color: COLORS.textPrimary,
    },
    inputError: {
        borderWidth: 0.5,
        borderColor: '#F44336',
    },
    eyeIcon: {
        padding: 4,
    },
    errorText: {
        color: '#F44336',
        fontSize: 12,
        marginBottom: 8,
        marginLeft: 16,
    },
    requirementsContainer: {
        backgroundColor: COLORS.lightGreen,
        borderRadius: 12,
        padding: 16,
        marginTop: 8,
        marginBottom: 16,
    },
    requirementsTitle: {
        fontSize: 14,
        fontWeight: '600',
        color: COLORS.text,
        marginBottom: 8,
    },
    requirementRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 4,
    },
    requirementText: {
        fontSize: 13,
        color: COLORS.textSecondary,
        marginLeft: 8,
    },
    termsContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 8,
        paddingVertical: 8,
    },
    termsText: {
        fontSize: 14,
        color: COLORS.textSecondary,
        marginLeft: 8,
        flex: 1,
    },
    termsLink: {
        color: COLORS.primary,
        fontWeight: '600',
    },
    signUpButton: {
        backgroundColor: COLORS.primary,
        borderRadius: 12,
        height: 56,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 16,
        marginBottom: 24,
        shadowColor: COLORS.primary,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 4,
    },
    signUpButtonText: {
        fontSize: 18,
        fontWeight: 'bold',
        color: COLORS.textWhite,
        marginRight: 8,
    },
    signInContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 24,
    },
    signInText: {
        fontSize: 14,
        color: COLORS.textSecondary,
    },
    signInLink: {
        fontSize: 14,
        color: COLORS.primary,
        fontWeight: 'bold',
    },
});

export default SignUpScreen;
