import {View, Text} from 'react-native';
import React, {useContext} from 'react';
import MainLayout from '../component/MainLayout';
import AsyncStorage from '@react-native-async-storage/async-storage';
import PaperButton from '../component/PaperButton';
import {AuthContext} from '../store/auth';

const Dashboard = () => {
  const {isLoggedIn, loading, logout} = useContext(AuthContext);

  return (
    <MainLayout>
      <PaperButton
        title="Logout"
        onPress={async () => {
          await AsyncStorage.clear();
          logout();
        }}
      />
      <Text>Dashboard</Text>
    </MainLayout>
  );
};

export default Dashboard;
