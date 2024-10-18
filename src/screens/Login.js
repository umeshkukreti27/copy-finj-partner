import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ToastAndroid,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import MainLayout from '../component/MainLayout';
import {Checkbox, TextInput} from 'react-native-paper';
import PaperButton from '../component/PaperButton';
import colors from '../component/colors';
import {auth} from '../api/api';
import {navigationRef} from '../navigation/navigationRef';
import AsyncStorage from '@react-native-async-storage/async-storage';

const Login = () => {
  const [mobileNumber, setMobileNumber] = useState('');
  const [isChecked, setIsChecked] = useState(false);

  useEffect(() => {
    const clearStorage = async () => {
      await AsyncStorage.clear();
    };

    clearStorage();
  }, []);

  const handleConfirm = async () => {
    try {
      const response = await auth(mobileNumber);

      // set temp token
      console.log(response.data?.authToken);
      if (response?.success) {
        AsyncStorage.setItem(
          'temp-token',
          JSON.stringify(response.data?.authToken),
        );
        navigationRef.navigate('OTP');
      } else {
        ToastAndroid.show('invalid mobile number', ToastAndroid.LONG);
      }
    } catch (error) {
      console.log(error);
      ToastAndroid.show('Something went wrong!!!', ToastAndroid.LONG);
    }
  };
  return (
    <MainLayout>
      <View style={styles.container}>
        <View style={styles.logoContainer}>
          <Image
            source={{
              uri: 'https://assets.tractorjunction.com/finj/frontend/brandlogos/finj-logo.svg',
            }}
            style={styles.logo}
          />
        </View>

        <View
          style={{
            flex: 0.4,
            width: '100%',
            justifyContent: 'flex-end',
          }}>
          <View style={styles.inputContainer}>
            <Text style={styles.label}>Enter mobile number</Text>
            <TextInput
              placeholder="Mobile Number"
              style={{
                backgroundColor: 'white',
                borderColor: 'black',
                height: 45,
                marginBottom: 10,
              }}
              keyboardType="phone-pad"
              value={mobileNumber}
              onChangeText={setMobileNumber}
              underlineColor="transparent"
              mode="outlined"
              outlineColor="black"
              activeOutlineColor="black"
            />
          </View>

          <PaperButton
            onPress={() => {
              handleConfirm();
            }}
            variant="primary"
            color={colors.commonColor.blue}
            label="Search"
            textColor={colors.commonColor.secondaryBackground}
          />

          <View style={styles.checkboxContainer}>
            <Checkbox
              status={isChecked ? 'checked' : 'unchecked'}
              onPress={() => {
                setIsChecked(!isChecked);
              }}
              color="blue"
            />
            <Text style={styles.termsText}>
              By continuing, I agree to App's{' '}
              <Text
                style={styles.link}
                onPress={() =>
                  Linking.openURL('------------------url here--------------')
                }>
                Terms & Conditions
              </Text>
              ,{' '}
              <Text
                style={styles.link}
                onPress={() =>
                  Linking.openURL('------------------url here--------------')
                }>
                Terms of Use
              </Text>{' '}
              and{' '}
              <Text
                style={styles.link}
                onPress={() =>
                  Linking.openURL('------------------url here--------------')
                }>
                Privacy Policy
              </Text>
              .
            </Text>
          </View>
        </View>
      </View>
    </MainLayout>
  );
};

export default Login;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'space-around',
    alignItems: 'center',
    padding: 20,
  },
  logoContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 0.4,
    width: '100%',
    marginTop: 40,
  },
  logo: {
    width: 150,
    height: 75,
  },
  logoText: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  inputContainer: {
    width: '100%',
    flex: 0.6,
    justifyContent: 'flex-end',
  },
  label: {
    fontSize: 16,
    fontWeight: '600', // Semi-bold
    color: 'black',
    marginBottom: 8,
  },

  button: {
    backgroundColor: '#1855b8',
    width: '100%',
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 12,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
  },
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  termsText: {
    marginLeft: 10,
    fontSize: 14,
    flexWrap: 'wrap',
  },
  link: {
    color: '#6A5ACD',
    textDecorationLine: 'underline',
  },
});
