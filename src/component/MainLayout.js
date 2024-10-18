import {View, Text} from 'react-native';
import React from 'react';
import LinearGradient from 'react-native-linear-gradient';

const MainLayout = ({children}) => {
  return (
    <LinearGradient colors={['#F0F8FF', '#fff']} style={{flex: 1}}>
      {children}
    </LinearGradient>
  );
};

export default MainLayout;
