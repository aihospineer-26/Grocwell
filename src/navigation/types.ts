import { NavigatorScreenParams } from '@react-navigation/native';

export type MainTabParamList = {
  Home: undefined;
  Search: undefined;
  Cart: undefined;
  Account: undefined;
};

export type RootStackParamList = {
  Login: undefined;
  SignUp: undefined;
  CheckEmail: { email: string };
  MainTabs: NavigatorScreenParams<MainTabParamList> | undefined;
  Category: { categoryId: string; categoryName: string };
  ProductDetail: { productId: string };
  OrderConfirmation: undefined;
  Profile: undefined;
  Settings: undefined;
  CustomerSupport: undefined;
  Faq: undefined;
  Orders: undefined;
  Addresses: undefined;
  Payments: undefined;
  SavingsReport: undefined;
  PrivacyPolicy: undefined;
};
