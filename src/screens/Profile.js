import {createMaterialTopTabNavigator} from '@react-navigation/material-top-tabs';
import Tractor from './tabs/tractor';
import Truck from './tabs/truck';
import {View} from 'react-native';
import MainLayout from '../component/MainLayout';
import Car from './tabs/car';

const Tab = createMaterialTopTabNavigator();

function Tabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarIndicatorStyle: {
          backgroundColor: '#ffc3a0',
          height: 50,
          borderRadius: 10,
        },
        tabBarStyle: {borderRadius: 10},
        tabBarIndicatorContainerStyle: {
          borderRadius: 10,
        },
      }}>
      <Tab.Screen name="Tractor" component={Tractor} />
      <Tab.Screen name="Truck" component={Truck} />
      <Tab.Screen name="Car" component={Car} />
    </Tab.Navigator>
  );
}

export default function Profile() {
  return (
    <MainLayout>
      <View style={{padding: 16, flex: 1}}>
        <Tabs />
      </View>
    </MainLayout>
  );
}
