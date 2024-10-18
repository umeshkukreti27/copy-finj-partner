import {View, Text} from 'react-native';
import React from 'react';
import MainLayout from '../component/MainLayout';
import PaperButton from '../component/PaperButton';
import colors from '../component/colors';
import {useNavigation} from '@react-navigation/native';

const Dashboard = () => {
  const navigation = useNavigation();
  return (
    <MainLayout>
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
      <View style={{padding: 8}}>
        <PaperButton
          onPress={() => {
            navigation.navigate('Payout');
          }}
          variant="primary"
          mode="contained"
          label="Calculate your Payout"
          color={colors.commonColor.primaryBackground}
        />
      </View>
    </MainLayout>
  );
};

export default Dashboard;
