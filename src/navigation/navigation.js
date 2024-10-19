import React, {useContext} from 'react';
import {
  Animated,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
} from 'react-native';
import {CurvedBottomBar} from 'react-native-curved-bottom-bar';
import Dashboard from '../screens/Dashboard';
import Profile from '../screens/Profile';
import {createStackNavigator} from '@react-navigation/stack';
import Login from '../screens/Login';
import OTP from '../screens/OTP';
import CreateLead from '../screens/CreateLead';
import {navigationRef} from './navigationRef';
import UserProfile from '../screens/UserProfile';
import Onboarding from '../screens/Onboarding';
import {AuthContext} from '../store/auth';
import DetailScreen from '../screens/tabs/DetailScreen';
import UserDetail from '../screens/UserDetail';
import Details from '../screens/tabs/Details';
import Payout from '../screens/Payout';
import BankCard from '../component/PayoutCard';
import ImageScreen from '../screens/ImageScreen';
import ReferalCredits from '../screens/ReferalCredits';
const Stack = createStackNavigator();

function BottomTab() {
  const _renderIcon = (routeName, selectedTab) => {
    let icon = '';

    switch (routeName) {
      case 'Dashboard':
        icon = require('../assets/home.png');
        break;
      case 'Profile':
        icon = require('../assets/user.png');
        break;
    }

    return <Image source={icon} style={{height: 24, width: 24}} />;
  };
  const renderTabBar = ({routeName, selectedTab, navigate}) => {
    return (
      <TouchableOpacity
        onPress={() => navigate(routeName)}
        style={styles.tabbarItem}>
        {_renderIcon(routeName, selectedTab)}
      </TouchableOpacity>
    );
  };

  return (
    <CurvedBottomBar.Navigator
      type="UP"
      style={styles.bottomBar}
      shadowStyle={styles.shawdow}
      height={55}
      circleWidth={50}
      bgColor="white"
      initialRouteName="Dashboard"
      borderTopLeftRight
      renderCircle={({selectedTab, navigate}) => (
        <Animated.View style={styles.btnCircleUp}>
          <TouchableOpacity
            style={styles.button}
            onPress={() => navigationRef.navigate('CreateLead')}>
            <Image
              source={require('../assets/plus.png')}
              style={{height: 24, width: 24}}
            />
          </TouchableOpacity>
        </Animated.View>
      )}
      tabBar={renderTabBar}>
      <CurvedBottomBar.Screen
        name="Dashboard"
        position="LEFT"
        options={{
          headerRight: () => (
            <TouchableOpacity
              onPressIn={() => {
                navigationRef.navigate('UserDetail', {
                  from: 'icon',
                });
              }}>
              <Image
                source={{
                  uri: 'https://uat3finj.tractorfirst.com/assets/images/people.jpg',
                }}
                style={{height: 40, width: 40, marginRight: 10}}
                // onPress={() => navigationRef.navigate('UserDetail')} // Example: Opening a drawer
              />
            </TouchableOpacity>
          ),
        }}
        component={() => <Dashboard />}
      />

      <CurvedBottomBar.Screen
        name="Profile"
        component={Profile}
        position="RIGHT"
        headerShown={false}
      />
    </CurvedBottomBar.Navigator>
  );
}

const RootNavigator = () => {
  const {isLoggedIn, loading, userData, logout} = useContext(AuthContext);
  console.log(isLoggedIn, loading);
  if (loading) {
    return null; // or a loading spinner
  }
  return (
    <Stack.Navigator
      initialRouteName={
        !isLoggedIn
          ? 'login'
          : userData?.pan?.verified
          ? 'BottomTabs'
          : 'Onboarding'
      }>
      {!isLoggedIn ? (
        <>
          <Stack.Screen
            options={{headerShown: false}}
            name="login"
            component={Login}
          />
          <Stack.Screen
            options={{headerShown: false}}
            name="OTP"
            component={OTP}
          />
        </>
      ) : (
        <>
          <Stack.Screen name="Onboarding" component={Onboarding} />
          <Stack.Screen
            options={{headerShown: false}}
            name="BottomTabs"
            component={BottomTab}
          />
          <Stack.Screen
            options={{title: 'Leads'}}
            name="DetailScreen"
            component={DetailScreen}
          />
          <Stack.Screen
            name="ImageScreen"
            component={ImageScreen}
            options={{
              title: 'View Image',
              headerTitleStyle: {
                fontSize: 16,
              },
            }}
          />
          <Stack.Screen
            name="UserDetail"
            component={UserDetail}
            options={{
              title: 'KYC',
              headerRight: () => {
                return (
                  <TouchableOpacity
                    style={{marginRight: 16}}
                    onPressIn={() => {
                      logout();
                    }}>
                    <Text>Logout</Text>
                  </TouchableOpacity>
                );
              },
              headerTitleStyle: {
                fontSize: 16,
              },
            }}
          />
          <Stack.Screen
            name="UserProfile"
            component={UserProfile}
            options={{
              title: 'Basic Detail',
              headerRight: () => {
                return (
                  <TouchableOpacity
                    onPressIn={() => navigationRef.navigate('BottomTabs')}
                    style={{marginRight: 16}}>
                    <Text>Skip</Text>
                  </TouchableOpacity>
                );
              },
              headerTitleStyle: {
                fontSize: 16,
              },
            }}
          />
          <Stack.Screen
            name="Payout"
            component={Payout}
            options={{
              title: 'Payout',
              headerTitleStyle: {
                fontSize: 16,
              },
            }}
          />

          <Stack.Screen
            name="ReferalCredits"
            component={ReferalCredits}
            options={{
              title: 'Referal & Credits',
              headerTitleStyle: {
                fontSize: 16,
              },
            }}
          />

          <Stack.Screen
            name="CreateLead"
            screenOptions={{presentation: 'modal'}}
            component={CreateLead}
            options={{
              title: 'Create Lead',
              headerTitleStyle: {
                fontSize: 16,
              },
            }}
          />
          <Stack.Screen
            name="BankCard"
            screenOptions={{presentation: 'modal'}}
            component={BankCard}
            options={{
              title: 'Payout Details',
              headerTitleStyle: {
                fontSize: 16,
              },
            }}
          />

          <Stack.Screen
            name="Details"
            component={Details}
            options={{
              title: 'Details',
              headerTitleStyle: {
                fontSize: 16,
              },
            }}
          />
        </>
      )}
    </Stack.Navigator>
  );
};

export default RootNavigator;

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  shawdow: {
    shadowColor: '#DDDDDD',
    shadowOffset: {
      width: 0,
      height: 0,
    },
    shadowOpacity: 1,
    shadowRadius: 5,
  },
  button: {
    flex: 1,
    justifyContent: 'center',
  },
  bottomBar: {},
  btnCircleUp: {
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#E8E8E8',
    bottom: 18,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.2,
    shadowRadius: 1.41,
    elevation: 1,
  },
  imgCircle: {
    width: 30,
    height: 30,
    tintColor: 'gray',
  },
  tabbarItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  img: {
    width: 30,
    height: 30,
  },
  screen1: {
    flex: 1,
    backgroundColor: '#BFEFFF',
  },
  screen2: {
    flex: 1,
    backgroundColor: '#FFEBCD',
  },
});
