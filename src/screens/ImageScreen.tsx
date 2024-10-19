// screens/ImageScreen.tsx
import React from 'react';
import {View, Image, StyleSheet} from 'react-native';
import {RouteProp, useRoute} from '@react-navigation/native';
import {StackNavigationProp} from '@react-navigation/stack';

const ImageScreen: React.FC = () => {
  const param = useRoute();
  // console.log('params', param);
  return (
    <View style={styles.container}>
      <Image
        source={{uri: param?.params?.imageUri}}
        style={styles.fullImage}
        resizeMode="contain"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  fullImage: {
    width: '100%',
    height: '100%',
  },
});

export default ImageScreen;
