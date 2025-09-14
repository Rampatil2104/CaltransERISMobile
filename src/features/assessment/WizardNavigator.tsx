import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import GeneralInfo from './screens/GeneralInfo';
import IncidentType from './screens/IncidentType';
import HighwayStatus from './screens/HighwayStatus';
import ReviewSubmit from './screens/ReviewSubmit';

const Stack = createNativeStackNavigator();

export default function WizardNavigator() {
  return (
    <Stack.Navigator initialRouteName="GeneralInfo">
      <Stack.Screen name="GeneralInfo" component={GeneralInfo} options={{ title: 'New Assessment' }} />
      <Stack.Screen name="IncidentType" component={IncidentType} options={{ title: 'New Assessment' }} />
      <Stack.Screen name="HighwayStatus" component={HighwayStatus} options={{ title: 'New Assessment' }} />
      <Stack.Screen name="ReviewSubmit" component={ReviewSubmit} options={{ title: 'New Assessment' }} />
    </Stack.Navigator>
  );
}
