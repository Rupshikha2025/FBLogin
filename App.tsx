import React, {useEffect, useState} from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createStackNavigator} from '@react-navigation/stack';
import auth from '@react-native-firebase/auth';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import LoginScreen from './src/screens/LoginScreen';
import HomeScreen from './src/screens/HomeScreen';

const Stack = createStackNavigator();

export default function App() {
  const [user, setUser] = useState<any>(null);
  const [timeoutId, setTimeoutId] = useState<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const subscriber = auth().onAuthStateChanged(setUser);
    return subscriber;
  }, []);

  useEffect(() => {
    if (user) {
      resetTimer();
      // Use React Native event listeners instead of document events
      const reset = () => resetTimer();
      const subscription = [
        // Add listeners for touch and keyboard events
        // You can use the BackHandler or AppState for more advanced cases
      ];
      // No-op: React Native does not have document events
      return () => {
        // Clean up listeners if you add any
      };
    }
  }, [user]);

  function resetTimer() {
    if (timeoutId) clearTimeout(timeoutId as NodeJS.Timeout);
    setTimeoutId(setTimeout(() => {
      auth().signOut();
    }, 5 * 60 * 1000)); // 5 min inactivity
  }

  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <Stack.Navigator>
          {!user ? (
            <Stack.Screen name="Login" component={LoginScreen} />
          ) : (
            <Stack.Screen name="Home" component={HomeScreen} />
          )}
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
