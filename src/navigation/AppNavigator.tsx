import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { useAuth } from '../context/AuthContext';

// Import screens
import LoginScreen from '../screens/auth/LoginScreen';
import ForgotPasswordScreen from '../screens/auth/ForgotPasswordScreen';
import BottomTabNavigator from './BottomTabNavigator';
import InnovationListScreen from '../screens/innovation/InnovationListScreen';
import InnovationScreen from '../screens/innovation/InnovationScreen';
import CreateInnovationSpaceScreen from '../screens/innovation/CreateInnovationSpaceScreen';
import SelectRoleScreen from '../screens/innovation/SelectRoleScreen';
import ContractAcceptanceScreen from '../screens/innovation/ContractAcceptanceScreen';

const Stack = createStackNavigator();

const AppNavigator: React.FC = () => {
  const { user, loading } = useAuth();

  if (loading) {
    // TODO: Add loading screen component
    return null;
  }

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {user ? (
          // Authenticated screens
          <>
            <Stack.Screen name="MainApp" component={BottomTabNavigator} />
            <Stack.Screen name="InnovationList" component={InnovationListScreen} />
            <Stack.Screen name="InnovationProject" component={InnovationScreen} />
            <Stack.Screen name="CreateInnovationSpace" component={CreateInnovationSpaceScreen} />
            <Stack.Screen name="SelectRole" component={SelectRoleScreen} />
            <Stack.Screen name="ContractAcceptance" component={ContractAcceptanceScreen} />
          </>
        ) : (
          // Auth screens
          <>
            <Stack.Screen name="Login" component={LoginScreen} />
            <Stack.Screen name="ForgotPassword" component={ForgotPasswordScreen} />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;

