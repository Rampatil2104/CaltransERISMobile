// App.tsx
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

import HomeScreen from './src/features/assessment/screens/HomeScreen';
import DetailsScreen from './src/features/assessment/screens/DetailsScreen';
import WizardNavigator from './src/features/assessment/WizardNavigator';

// ⬇️ default export from the context file
import { AssessmentFormProvider } from './src/features/assessment/state/AssessmentFormContext';

const Stack = createNativeStackNavigator();
const queryClient = new QueryClient();

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AssessmentFormProvider>
        <NavigationContainer>
          <Stack.Navigator initialRouteName="Home">
            <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'Assessments' }} />
            <Stack.Screen name="Details" component={DetailsScreen} options={{ title: 'Details' }} />
            {/* This MUST be named 'create' because HomeScreen navigates to it */}
            <Stack.Screen
              name="create"
              component={WizardNavigator}
              options={{ headerShown: false }} 
              
            />
          </Stack.Navigator>
        </NavigationContainer>
      </AssessmentFormProvider>
    </QueryClientProvider>
  );
}
