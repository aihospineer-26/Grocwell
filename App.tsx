import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { DarkTheme, DefaultTheme, NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';
import { Text } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { SidePanel } from './src/components/SidePanel';
import { navigationRef } from './src/navigation/navigationRef';
import { MainTabParamList, RootStackParamList } from './src/navigation/types';
import { AccountScreen } from './src/screens/AccountScreen';
import { AddressesScreen } from './src/screens/AddressesScreen';
import { CartScreen } from './src/screens/CartScreen';
import { CategoryScreen } from './src/screens/CategoryScreen';
import { CustomerSupportScreen } from './src/screens/CustomerSupportScreen';
import { FaqScreen } from './src/screens/FaqScreen';
import { HomeScreen } from './src/screens/HomeScreen';
import { OrderConfirmationScreen } from './src/screens/OrderConfirmationScreen';
import { OrdersScreen } from './src/screens/OrdersScreen';
import { PaymentsScreen } from './src/screens/PaymentsScreen';
import { ProductDetailScreen } from './src/screens/ProductDetailScreen';
import { ProfileScreen } from './src/screens/ProfileScreen';
import { SettingsScreen } from './src/screens/SettingsScreen';
import { CartProvider, useCart } from './src/state/CartContext';
import { LocationProvider } from './src/state/LocationContext';
import { SidePanelProvider } from './src/state/SidePanelContext';
import { ThemeProvider, useTheme } from './src/state/ThemeContext';

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<MainTabParamList>();

const TAB_ICONS: Record<keyof MainTabParamList, string> = {
  Home: '🏠',
  Cart: '🛒',
  Account: '👤',
};

function CartTabIcon({ focused }: { focused: boolean }) {
  const { totalItems } = useCart();
  return (
    <Text style={{ fontSize: 20, opacity: focused ? 1 : 0.6 }}>
      {TAB_ICONS.Cart}
      {totalItems > 0 ? ` ${totalItems}` : ''}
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
        tabBarStyle: { backgroundColor: colors.surface, borderTopColor: colors.border },
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <Text style={{ fontSize: 20, opacity: focused ? 1 : 0.6 }}>{TAB_ICONS.Home}</Text>
          ),
        }}
      />
      <Tab.Screen
        name="Cart"
        component={CartScreen}
        options={{
          tabBarIcon: ({ focused }) => <CartTabIcon focused={focused} />,
        }}
      />
      <Tab.Screen
        name="Account"
        component={AccountScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <Text style={{ fontSize: 20, opacity: focused ? 1 : 0.6 }}>{TAB_ICONS.Account}</Text>
          ),
        }}
      />
    </Tab.Navigator>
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
    <CartProvider>
      <LocationProvider>
        <SidePanelProvider>
          <NavigationContainer ref={navigationRef} theme={navigationTheme}>
            <Stack.Navigator screenOptions={{ headerShown: false }}>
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
            </Stack.Navigator>
          </NavigationContainer>
          <SidePanel />
        </SidePanelProvider>
      </LocationProvider>
      <StatusBar style={isDark ? 'light' : 'dark'} />
    </CartProvider>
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
