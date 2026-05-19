import React from 'react';
import { View } from 'react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaView } from 'react-native-safe-area-context';

import HomeScreen from '../screens/HomeScreen';
import ProfileScreen from '../screens/Setting/ProfileScreen';
import SelfDataScreen from '../screens/Setting/SelfDataScreen';
import DocumentScreen from '../screens/Document/DocumentScreen';
import JobDataScreen from '../screens/Setting/JobDataScreen';
import PasswordScreen from '../screens/Setting/PasswordScreen';
import LocationScreen from '../screens/Setting/LocationScreen';
import LanguageScreen from '../screens/Setting/LanguageScreen';
import BiometricScreen from '../screens/Setting/BiometricScreen';
import HelpCenterScreen from '../screens/Setting/HelpCenterScreen';
import SignatureScreen from '../screens/Setting/SignatureScreen';
import AboutScreen from '../screens/Setting/AboutScreen';
import NotificationScreen from '../screens/Setting/NotifiticationScreen';
import CertificateScreen from '../screens/Certificate/CertificateScreen';
import BottomNav from '../components/BottomNav';
import AbsenceScreen from '../screens/Absence/AbsenceScreen';
import CheckInScreen from '../screens/Absence/ClockInScreen';
import ConfrimAbsenceScreen from '../screens/Absence/ConfrimAbsenceScreen';
import SuccessAbsenceScreen from '../screens/Absence/SuccessAbsenceScreen';
import AddTaskScreen from '../screens/Absence/AddTaskScreen';
import AbsenceHistoryScreen from '../screens/Absence/AbsenceHistoryScreen';

export type AppStackParams = {
  Home: undefined;
  Absence: undefined;
  Checkin: undefined;
  ConfirmAbsence: { type: string; photoPath: string };
  SuccessAbsence: { type: string; data: any };
  AddTask: { data: any };
  AbsenceHistory: undefined;
  Profile: undefined;
  SelfData: undefined;
  JobData: undefined;
  Password: undefined;
  Location: undefined;
  Notification: undefined;
  Language: undefined;
  Biometric: undefined;
  HelpCenter: undefined;
  About: undefined;
  Document: undefined;
  Signature: undefined;
  Certificate: undefined;
};

const Stack = createNativeStackNavigator<AppStackParams>();

export default function AppStack({
  currentRoute,
}: {
  currentRoute: string;
}) {

  const getActiveTab = () => {
    const attendanceRoutes = [
      'Absence',
      'Checkin',
      'ConfirmAbsence',
      'SuccessAbsence',
      'AddTask',
      'AbsenceHistory',
    ];

    if (currentRoute === 'Home') {
      return 'home';
    }

    if (attendanceRoutes.includes(currentRoute)) {
      return 'attendance';
    }

    if (currentRoute === 'Document') {
      return 'document';
    }

    if (currentRoute === 'Certificate') {
      return 'certificate';
    }

    return 'home';
  };

  const hiddenRoutes = [
    'Profile',
    'SelfData',
    'JobData',
    'Password',
    'Location',
    'Notification',
    'Language',
    'Biometric',
    'HelpCenter',
    'About',
    'ConfirmAbsence'
  ];

  const isBottomNavVisible =
    !hiddenRoutes.includes(currentRoute);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#F8F8F8' }}>
      <View style={{ flex: 1 }}>
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          <Stack.Screen name="Home" component={HomeScreen} />
          <Stack.Screen name="Profile" component={ProfileScreen} />
          <Stack.Screen name="SelfData" component={SelfDataScreen} />
          <Stack.Screen name="JobData" component={JobDataScreen} />
          <Stack.Screen name="Password" component={PasswordScreen} />
          <Stack.Screen name="Location" component={LocationScreen} />
          <Stack.Screen name="Absence" component={AbsenceScreen} />
          <Stack.Screen name="Notification" component={NotificationScreen} />
          <Stack.Screen name="Biometric" component={BiometricScreen} />
          <Stack.Screen name="HelpCenter" component={HelpCenterScreen} />
          <Stack.Screen name="Signature" component={SignatureScreen} />
          <Stack.Screen name="About" component={AboutScreen} />
          <Stack.Screen name="Language" component={LanguageScreen} />
          <Stack.Screen name="Document" component={DocumentScreen} />
          <Stack.Screen name="Certificate" component={CertificateScreen} />
          <Stack.Screen name="Checkin" component={CheckInScreen} />
          <Stack.Screen
            name="ConfirmAbsence"
            component={ConfrimAbsenceScreen}
          />
          <Stack.Screen
            name="SuccessAbsence"
            component={SuccessAbsenceScreen}
          />
          <Stack.Screen
            name="AddTask"
            component={AddTaskScreen}
          />
          <Stack.Screen
            name="AbsenceHistory"
            component={AbsenceHistoryScreen}
          />
        </Stack.Navigator>
      </View>

      {isBottomNavVisible && (
        <BottomNav activeTab={getActiveTab()} />
      )}
    </SafeAreaView>
  );
}