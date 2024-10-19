import {StyleSheet, Text, View} from 'react-native';
import React from 'react';
import {createMaterialTopTabNavigator} from '@react-navigation/material-top-tabs';
import BasicDetail from './profileTabs/BasicDetail';
import CompanyDetail from './profileTabs/CompanyDetail';
import KYC from './profileTabs/KYC';
import BankDetail from './profileTabs/BankDetail';
import MainLayout from '../component/MainLayout';
import colors from '../component/colors';
import {useRoute} from '@react-navigation/native';

const Tab = createMaterialTopTabNavigator();

function Tabs(props: any) {
  console.log(props);
  const route = useRoute();
  console.log(route);
  return (
    <Tab.Navigator
      initialRouteName={route?.params?.from ? 'Basic Detail' : 'KYC Document'}
      screenOptions={{
        tabBarLabelStyle: {fontSize: 10},
        tabBarScrollEnabled: true, // Enable horizontal scrolling
        tabBarItemStyle: {width: 120}, // Adjust the width of each tab to fit content
        tabBarIndicatorStyle: {
          backgroundColor: colors.commonColor.commonBlack,
        },
      }}>
      <Tab.Screen name="Basic Detail" component={BasicDetail} />
      <Tab.Screen name="Company Details" component={CompanyDetail} />
      <Tab.Screen name="KYC Document" component={KYC} />
      <Tab.Screen name="Bank Detail" component={BankDetail} />
    </Tab.Navigator>
  );
}

const UserDetail = () => {
  return (
    <MainLayout>
      <View style={{flex: 1, margin: 20, backgroundColor: '#fff'}}>
        <Tabs />
      </View>
    </MainLayout>
  );
};

export default UserDetail;

const styles = StyleSheet.create({});
