import {View, Text} from 'react-native';
import React, {useContext} from 'react';
import MainLayout from '../component/MainLayout';
import AsyncStorage from '@react-native-async-storage/async-storage';
import PaperButton from '../component/PaperButton';
import {AuthContext} from '../store/auth';


import PaperButton from '../component/PaperButton';
import colors from '../component/colors';
import {useNavigation} from '@react-navigation/native';

const Dashboard = () => {
    const {isLoggedIn, loading, logout} = useContext(AuthContext);

  const navigation = useNavigation();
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
      <View style={{padding: 8}}>
        <PaperButton
          onPress={() => {
            navigation.navigate('UserProfile');
          }}
          variant="primary"
          mode="contained"
          label="complete your profile"
          color={colors.commonColor.primaryBackground}
        />
      </View>
    </MainLayout>
  );
};

export default Dashboard;
