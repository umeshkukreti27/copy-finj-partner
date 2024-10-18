import {View, Text} from 'react-native';
import React from 'react';
import LinearGradient from 'react-native-linear-gradient';

const MainLayout = ({children}) => {
  return (
    <LinearGradient
      //   colors={['#FF9C6A', '#FFFFFF', '#2E9B5E']} // Gradient colors
      colors={['#A8E0B1', '#B2F2BB', '#D1F9C5']}
      style={{flex: 1}}>
      {children}
    </LinearGradient>
  );
};

export default MainLayout;
