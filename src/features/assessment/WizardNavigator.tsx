// src/features/assessment/WizardNavigator.tsx
import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// --- wizard screens (all live in ./screens) ---
import GeneralInfo from './screens/GeneralInfo';
import IncidentType from './screens/IncidentType';
import HighwayStatus from './screens/HighwayStatus';

import PavementGroundStatus from './screens/PavementGroundStatus';
import Material from './screens/Material';
import VegetationWaterContent from './screens/VegetationWaterContent';
import WaterDrainage from './screens/WaterDrainage';
import Measurements from './screens/Measurements';

import ImmediateActionsP1 from './screens/ImmediateActionsP1';
import ImmediateActionsP2 from './screens/ImmediateActionsP2';
import FollowUpActionsP1 from './screens/FollowUpActionsP1';
import FollowUpActionsP2 from './screens/FollowUpActionsP2';

import Photos from './screens/Photos';
import NotesSubmit from './screens/NotesSubmit'; // final notes + submit (or route to ReviewSubmit if you prefer)

// (optional) if you still use a separate review screen later:
// import ReviewSubmit from './screens/ReviewSubmit';

const Stack = createNativeStackNavigator();

export default function WizardNavigator() {
  return (
    <Stack.Navigator
      initialRouteName="GeneralInfo"
      screenOptions={{ headerTitle: 'New Assessment' }}
    >
      <Stack.Screen name="GeneralInfo" component={GeneralInfo} />
      <Stack.Screen name="IncidentType" component={IncidentType} />
      <Stack.Screen name="HighwayStatus" component={HighwayStatus} />

      <Stack.Screen name="PavementGroundStatus" component={PavementGroundStatus} />
      <Stack.Screen name="Material" component={Material} />
      <Stack.Screen name="VegetationWaterContent" component={VegetationWaterContent} />
      <Stack.Screen name="WaterDrainage" component={WaterDrainage} />
      <Stack.Screen name="Measurements" component={Measurements} />

      <Stack.Screen name="ImmediateActionsP1" component={ImmediateActionsP1} />
      <Stack.Screen name="ImmediateActionsP2" component={ImmediateActionsP2} />
      <Stack.Screen name="FollowUpActionsP1" component={FollowUpActionsP1} />
      <Stack.Screen name="FollowUpActionsP2" component={FollowUpActionsP2} />

      <Stack.Screen name="Photos" component={Photos} />
      <Stack.Screen name="NotesSubmit" component={NotesSubmit} />
      {/* <Stack.Screen name="ReviewSubmit" component={ReviewSubmit} /> */}
    </Stack.Navigator>
  );
}
