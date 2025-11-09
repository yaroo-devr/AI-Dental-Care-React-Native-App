import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { COLORS } from '../utils/colors';

// Import screens
import SplashScreen from '../screens/SplashScreen';
import LoginScreen from '../screens/LoginScreen';
import SignUpScreen from '../screens/SignUpScreen';
import DashboardScreen from '../screens/DashboardScreen';
import BookAppointmentScreen from '../screens/BookAppointmentScreen';
import HistoryScreen from '../screens/HistoryScreen';
import ChatScreen from '../screens/ChatScreen';

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

/**
 * Main Tab Navigator
 * Bottom tab navigation for primary screens
 */
const TabNavigator = () => {
    return (
        <Tab.Navigator
            screenOptions={{
                headerShown: false,
                tabBarStyle: styles.tabBar,
                tabBarActiveTintColor: COLORS.primary,
                tabBarInactiveTintColor: COLORS.textLight,
                tabBarLabelStyle: styles.tabLabel,
                tabBarShowLabel: true,
            }}
        >
            <Tab.Screen
                name="Dashboard"
                component={DashboardScreen}
                options={{
                    tabBarLabel: 'Home',
                    tabBarIcon: ({ focused, color, size }) => (
                        <Icon name="home" size={size || 26} color={color} />
                    ),
                }}
            />
            <Tab.Screen
                name="BookAppointment"
                component={BookAppointmentScreen}
                options={{
                    tabBarLabel: 'Book',
                    tabBarIcon: ({ focused, color, size }) => (
                        <Icon name="event" size={size || 26} color={color} />
                    ),
                }}
            />
            <Tab.Screen
                name="History"
                component={HistoryScreen}
                options={{
                    tabBarLabel: 'History',
                    tabBarIcon: ({ focused, color, size }) => (
                        <Icon name="history" size={size || 26} color={color} />
                    ),
                }}
            />
            <Tab.Screen
                name="Chat"
                component={ChatScreen}
                options={{
                    tabBarLabel: 'AI Chat',
                    tabBarIcon: ({ focused, color, size }) => (
                        <Icon name="chat" size={size || 26} color={color} />
                    ),
                }}
            />
        </Tab.Navigator>
    );
};

/**
 * Root Navigator
 * Main navigation container with auth flow: Splash -> Login/SignUp -> Main App
 */
const AppNavigator = () => {
    return (
        <NavigationContainer>
            <Stack.Navigator
                screenOptions={{
                    headerShown: false,
                    cardStyle: { backgroundColor: COLORS.background },
                }}
                initialRouteName="Splash"
            >
                {/* Auth Flow Screens */}
                <Stack.Screen
                    name="Splash"
                    component={SplashScreen}
                    options={{
                        animationEnabled: false,
                    }}
                />
                <Stack.Screen
                    name="Login"
                    component={LoginScreen}
                    options={{
                        animationTypeForReplace: 'push',
                    }}
                />
                <Stack.Screen
                    name="SignUp"
                    component={SignUpScreen}
                    options={{
                        animationTypeForReplace: 'push',
                    }}
                />

                {/* Main App */}
                <Stack.Screen
                    name="MainApp"
                    component={TabNavigator}
                    options={{
                        animationEnabled: false,
                    }}
                />
            </Stack.Navigator>
        </NavigationContainer>
    );
};

const styles = StyleSheet.create({
    tabBar: {
        backgroundColor: COLORS.background,
        borderTopWidth: 1,
        borderTopColor: COLORS.border,
        height: 60,
        paddingBottom: 8,
        paddingTop: 8,
        elevation: 8,
        shadowColor: COLORS.shadow,
        shadowOffset: { width: 0, height: -2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
    },
    tabLabel: {
        fontSize: 12,
        fontWeight: '600',
    },
});

export default AppNavigator;
