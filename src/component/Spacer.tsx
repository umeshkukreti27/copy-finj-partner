import React from 'react';
import {View, StyleSheet} from 'react-native';
import Layout from './Layout';

type SpacerProps = {
  size?: number;
};

const Spacer: React.FC<SpacerProps> = ({size = Layout.baseSize / 4}) => {
  return <View style={{marginTop: size}} />;
};

export default Spacer;
