import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import Login from '../screens/Login';
import {NavigationContainer} from '@react-navigation/native';
import {createStackNavigator} from '@react-navigation/stack';
import Dashboard from '../screens/Dashboard';
import Profile from '../screens/Profile';
import OTP from '../screens/OTP';
import {StyleSheet, Text, TouchableOpacity} from 'react-native';

const Stack = createStackNavigator();
const BottomStack = createBottomTabNavigator();

const BottomTab = () => {
  return (
    <BottomStack.Navigator>
      {/* ===============mid============ */}
      <BottomStack.Screen name="Dashboard" component={Dashboard} />
      {/* ===============top============ */}
      <BottomStack.Screen
        name="Profile"
        component={Profile}
        options={{
          tabBarButton: props => (
            <TouchableOpacity
              style={{
                width: 60,
                height: 60,
                borderRadius: 30,
                backgroundColor: '#FF6A88',
                justifyContent: 'center',
                alignItems: 'center',
                position: 'absolute',
                top: -60,
                left: '50%',
                marginLeft: -30,
              }}>
              <Text
                style={{
                  fontSize: 60,
                  color: 'white',
                  fontWeight: '600',
                  position: 'relative',
                  top: -8,
                }}>
                +
              </Text>
            </TouchableOpacity>
          ),
        }}
      />

      <BottomStack.Screen name="OTP" component={Dashboard} />
    </BottomStack.Navigator>
  );
};

const RootNavigator = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen
        options={{headerShown: false}}
        name="BottomTabs"
        component={BottomTab}
      />
      <Stack.Screen
        options={{headerShown: false}}
        name="login"
        component={Login}
      />
      <Stack.Screen options={{headerShown: false}} name="OTP" component={OTP} />
    </Stack.Navigator>
  );
};

export default RootNavigator;

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sideButton: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  roundButton: {},
  buttonText: {},
  roundButtonText: {
    fontSize: 24,
    color: '#FFFFFF', // Text color for the round button
  },
});
