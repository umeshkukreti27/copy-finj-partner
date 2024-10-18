/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import React from 'react';
import type {PropsWithChildren} from 'react';
import {
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  useColorScheme,
  View,
} from 'react-native';
import {PaperProvider} from 'react-native-paper';
import LinearGradient from 'react-native-linear-gradient';

import RootNavigator from './src/navigation/navigation';
import {NavigationContainer} from '@react-navigation/native';

type SectionProps = PropsWithChildren<{
  title: string;
}>;

function App(): React.JSX.Element {
  const isDarkMode = useColorScheme() === 'dark';

  console.log('App called');

  return (
    <NavigationContainer>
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
  );
}

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
  },
});

export default App;
