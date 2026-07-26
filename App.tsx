import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { DarkTheme, DefaultTheme, NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';
import { useCallback, useEffect, useRef } from 'react';
import { Animated, Text } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { SidePanel } from './src/components/SidePanel';
import { navigationRef } from './src/navigation/navigationRef';
import { MainTabParamList, RootStackParamList } from './src/navigation/types';
import { AccountScreen } from './src/screens/AccountScreen';
import { AddressesScreen } from './src/screens/AddressesScreen';
import { CartScreen } from './src/screens/CartScreen';
import { CategoryScreen } from './src/screens/CategoryScreen';
import { CheckEmailScreen } from './src/screens/CheckEmailScreen';
import { CustomerSupportScreen } from './src/screens/CustomerSupportScreen';
import { FaqScreen } from './src/screens/FaqScreen';
import { HomeScreen } from './src/screens/HomeScreen';
import { LoginScreen } from './src/screens/LoginScreen';
import { OrderConfirmationScreen } from './src/screens/OrderConfirmationScreen';
import { OrdersScreen } from './src/screens/OrdersScreen';
import { PaymentsScreen } from './src/screens/PaymentsScreen';
import { PrivacyPolicyScreen } from './src/screens/PrivacyPolicyScreen';
import { ProductDetailScreen } from './src/screens/ProductDetailScreen';
import { ProfileScreen } from './src/screens/ProfileScreen';
import { SavingsReportScreen } from './src/screens/SavingsReportScreen';
import { SearchScreen } from './src/screens/SearchScreen';
import { SettingsScreen } from './src/screens/SettingsScreen';
import { SignUpScreen } from './src/screens/SignUpScreen';
import { AuthProvider, useAuth } from './src/state/AuthContext';
import { CartProvider, useCart } from './src/state/CartContext';
import { CatalogProvider } from './src/state/CatalogContext';
import { LocationProvider } from './src/state/LocationContext';
import { SidePanelProvider } from './src/state/SidePanelContext';
import { ThemeProvider, useTheme } from './src/state/ThemeContext';
import { UserProfileProvider } from './src/state/UserProfileContext';

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<MainTabParamList>();

const TAB_ICONS: Record<keyof MainTabParamList, string> = {
  Home: '🏠',
  Search: '🔍',
  Cart: '🛒',
  Account: '👤',
};

function TabIcon({ icon, focused }: { icon: string; focused: boolean }) {
  const scale = useRef(new Animated.Value(1)).current;
  const prevFocused = useRef(focused);

  const bounce = useCallback(() => {
    Animated.sequence([
      Animated.spring(scale, { toValue: 1.25, useNativeDriver: true, speed: 22, bounciness: 18 }),
      Animated.spring(scale, { toValue: 1, useNativeDriver: true, speed: 18 }),
    ]).start();
  }, [scale]);

  useEffect(() => {
    if (focused && !prevFocused.current) bounce();
    prevFocused.current = focused;
  }, [focused, bounce]);

  return (
    <Animated.Text style={{ fontSize: 22, opacity: focused ? 1 : 0.5, transform: [{ scale }] }}>
      {icon}
    </Animated.Text>
  );
}

function CartTabIcon({ focused }: { focused: boolean }) {
  const { totalItems } = useCart();
  const scale = useRef(new Animated.Value(1)).current;
  const prevFocused = useRef(focused);
  const prevItems = useRef(totalItems);

  const bounce = useCallback(() => {
    Animated.sequence([
      Animated.spring(scale, { toValue: 1.28, useNativeDriver: true, speed: 22, bounciness: 18 }),
      Animated.spring(scale, { toValue: 1, useNativeDriver: true, speed: 18 }),
    ]).start();
  }, [scale]);

  useEffect(() => {
    if (focused && !prevFocused.current) bounce();
    prevFocused.current = focused;
  }, [focused, bounce]);

  useEffect(() => {
    if (totalItems !== prevItems.current) {
      prevItems.current = totalItems;
      bounce();
    }
  }, [totalItems, bounce]);

  return (
    <Animated.Text style={{ fontSize: 22, opacity: focused ? 1 : 0.5, transform: [{ scale }] }}>
      {TAB_ICONS.Cart}{totalItems > 0 ? ` ${totalItems}` : ''}
    </Animated.Text>
  );
}

function TabLabel({ label, focused, color }: { label: string; focused: boolean; color: string }) {
  return (
    <Text style={{ fontSize: 11, color, fontWeight: focused ? '700' : '400', marginTop: -2 }}>
      {label}
    </Text>
  );
}

function MainTabs() {
  const { colors } = useTheme();
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarStyle: {
          backgroundColor: colors.surface,
          borderTopColor: colors.border,
          borderTopWidth: 1,
          shadowColor: '#000',
          shadowOffset: { width: 0, height: -3 },
          shadowOpacity: 0.08,
          shadowRadius: 10,
          elevation: 12,
        },
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          tabBarIcon: ({ focused }) => <TabIcon icon={TAB_ICONS.Home} focused={focused} />,
          tabBarLabel: ({ focused, color }) => <TabLabel label="Home" focused={focused} color={color} />,
        }}
      />
      <Tab.Screen
        name="Search"
        component={SearchScreen}
        options={{
          tabBarIcon: ({ focused }) => <TabIcon icon={TAB_ICONS.Search} focused={focused} />,
          tabBarLabel: ({ focused, color }) => <TabLabel label="Search" focused={focused} color={color} />,
        }}
      />
      <Tab.Screen
        name="Cart"
        component={CartScreen}
        options={{
          tabBarIcon: ({ focused }) => <CartTabIcon focused={focused} />,
          tabBarLabel: ({ focused, color }) => <TabLabel label="Cart" focused={focused} color={color} />,
        }}
      />
      <Tab.Screen
        name="Account"
        component={AccountScreen}
        options={{
          tabBarIcon: ({ focused }) => <TabIcon icon={TAB_ICONS.Account} focused={focused} />,
          tabBarLabel: ({ focused, color }) => <TabLabel label="Account" focused={focused} color={color} />,
        }}
      />
    </Tab.Navigator>
  );
}

// TEMP: lets you preview the app without going through login.
// Set to true to skip login during development, false to test the login screen.
const SKIP_AUTH_FOR_PREVIEW = false;

function RootNavigator() {
  const { session, isLoading } = useAuth();

  if (isLoading) return null;

  return (
    <Stack.Navigator screenOptions={{ headerShown: false, animation: 'slide_from_right' }}>
      {!session && !SKIP_AUTH_FOR_PREVIEW ? (
        <>
          <Stack.Screen name="Login" component={LoginScreen} />
          <Stack.Screen name="SignUp" component={SignUpScreen} />
          <Stack.Screen name="CheckEmail" component={CheckEmailScreen} />
        </>
      ) : (
        <>
          <Stack.Screen name="MainTabs" component={MainTabs} />
          <Stack.Screen name="Category" component={CategoryScreen} />
          <Stack.Screen name="ProductDetail" component={ProductDetailScreen} />
          <Stack.Screen name="OrderConfirmation" component={OrderConfirmationScreen} />
          <Stack.Screen name="Profile" component={ProfileScreen} />
          <Stack.Screen name="Settings" component={SettingsScreen} />
          <Stack.Screen name="CustomerSupport" component={CustomerSupportScreen} />
          <Stack.Screen name="Faq" component={FaqScreen} />
          <Stack.Screen name="Orders" component={OrdersScreen} />
          <Stack.Screen name="Addresses" component={AddressesScreen} />
          <Stack.Screen name="Payments" component={PaymentsScreen} />
          <Stack.Screen name="SavingsReport" component={SavingsReportScreen} />
          <Stack.Screen name="PrivacyPolicy" component={PrivacyPolicyScreen} />
        </>
      )}
    </Stack.Navigator>
  );
}

function AppContent() {
  const { colors, isDark } = useTheme();
  const navigationTheme = {
    ...(isDark ? DarkTheme : DefaultTheme),
    colors: {
      ...(isDark ? DarkTheme.colors : DefaultTheme.colors),
      background: colors.background,
      card: colors.surface,
      border: colors.border,
      text: colors.text,
      primary: colors.primary,
    },
  };

  return (
    <AuthProvider>
      <UserProfileProvider>
        <CatalogProvider>
          <CartProvider>
            <LocationProvider>
              <SidePanelProvider>
                <NavigationContainer ref={navigationRef} theme={navigationTheme}>
                  <RootNavigator />
                </NavigationContainer>
                <SidePanel />
              </SidePanelProvider>
            </LocationProvider>
            <StatusBar style={isDark ? 'light' : 'dark'} />
          </CartProvider>
        </CatalogProvider>
      </UserProfileProvider>
    </AuthProvider>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <ThemeProvider>
        <AppContent />
      </ThemeProvider>
    </SafeAreaProvider>
  );
}
