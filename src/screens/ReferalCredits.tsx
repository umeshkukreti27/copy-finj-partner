import {View, Text} from 'react-native';
import React from 'react';
import MainLayout from '../component/MainLayout';

const ReferalCredits = () => {
  return (
    <MainLayout>
      <View
        style={{
          backgroundColor: '#fff',
          borderRadius: 8,
          padding: 8,
          flexDirection: 'row',
        }}>
        <Text>₹ 20000</Text>
      </View>
    </MainLayout>
  );
};

export default ReferalCredits;
