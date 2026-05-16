import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
// import HomeScreen from '../screens/HomeScreen';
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
  ConfirmAbsence: { type: string, photoPath: string };
  SuccessAbsence: { type: string, data: any };
  AddTask: { data: any };
  AbsenceHistory: undefined;
};

const Stack = createNativeStackNavigator<AppStackParams>();

export default function AppStack() {
  return (
    <Stack.Navigator>
      {/* <Stack.Screen name="Home" component={HomeScreen} /> */}
      <Stack.Screen name="Absence" component={AbsenceScreen} />
      <Stack.Screen name="Checkin" component={CheckInScreen} />
      <Stack.Screen name="ConfirmAbsence" component={ConfrimAbsenceScreen} options={{ headerShown: false }} />
      <Stack.Screen name="SuccessAbsence" component={SuccessAbsenceScreen} options={{ headerShown: false }} />
      <Stack.Screen name="AddTask" component={AddTaskScreen} />
      <Stack.Screen name="AbsenceHistory" component={AbsenceHistoryScreen} />
    </Stack.Navigator>
  );
}