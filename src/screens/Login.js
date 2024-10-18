import {View, Text, StyleSheet} from 'react-native';
import React from 'react';
import MainLayout from '../component/MainLayout';

const Login = () => {
  console.log('login called');
  return (
    <MainLayout>
      <View style={styles.container}></View>
      <Text>Login</Text>
    </MainLayout>
  );
};

export default Login;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
