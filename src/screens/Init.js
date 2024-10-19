import {View, Text} from 'react-native';
import React from 'react';
import {ActivityIndicator} from 'react-native-paper';
import MainLayout from '../component/MainLayout';

const Init = () => {
  return (
    <MainLayout>
      <View style={{flex: 1, alignItems: 'center', justifyContent: 'center'}}>
        <ActivityIndicator />
      </View>
    </MainLayout>
  );
};

export default Init;
