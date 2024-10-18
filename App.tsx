import React from 'react';
import {SafeAreaView, StatusBar, StyleSheet} from 'react-native';
import {PaperProvider} from 'react-native-paper';
import RootNavigator from './src/navigation/navigation';
import {NavigationContainer} from '@react-navigation/native';
import {navigationRef} from './src/navigation/navigationRef';
import {AuthProvider} from './src/store/auth';

function App(): React.JSX.Element {
  return (
    <AuthProvider>
      <NavigationContainer ref={navigationRef}>
        <PaperProvider>
          <SafeAreaView style={styles.mainContainer}>
            <StatusBar
              translucent
              barStyle={'light-content'}
              backgroundColor={'#fff'}
            />
            <RootNavigator />
          </SafeAreaView>
        </PaperProvider>
      </NavigationContainer>
    </AuthProvider>
  );
}

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
  },
});

export default App;
