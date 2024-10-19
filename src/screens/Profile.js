import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import Tractor from './tabs/tractor';
import Car from './tabs/car';
import Truck from './tabs/truck';

const Tab = createMaterialTopTabNavigator();

function Tabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        lazy: true, // Load screens lazily. Only load when they are first accessed.
        unmountOnBlur: true, // Unmount the component when not focused, ensuring it re-renders when you return.
        tabBarIndicatorStyle: {
          backgroundColor: '#ffc3a0',
          height: 50,
          borderRadius: 10,
        },
        tabBarStyle: { borderRadius: 10 },
        tabBarIndicatorContainerStyle: {
          borderRadius: 10,
        },
      }}
    >
      <Tab.Screen name="Tractor" component={Tractor} />
      <Tab.Screen name="Truck" component={Truck} />
      <Tab.Screen name="Car" component={Car} />
    </Tab.Navigator>
  );
}

export default Tabs;
