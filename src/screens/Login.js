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
import PaperInput from '../component/PaperInput';

const Login = () => {
  const [mobileNumber, setMobileNumber] = useState('');
  const [isChecked, setIsChecked] = useState(false);

  const handleConfirm = async () => {
    try {
      const response = await auth(mobileNumber);

      // set temp token
      console.log(response.data?.authToken);
      if (response?.success) {
        navigationRef.navigate('OTP', {
          token: response.data?.authToken,
        });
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
            source={require('../assets/ezgif-6-cf2949bc67.gif')}
            style={styles.logo}
            resizeMethod="resize"
            resizeMode="cover"
          />
        </View>

        <View
          style={{
            justifyContent: 'flex-end',
          }}>
          <View style={styles.inputContainer}>
            <Text style={styles.label}>Enter mobile number</Text>
            <PaperInput
              placeholder="Mobile Number"
              style={{height: 60}}
              maxLength={10}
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
            label="Confirm"
            textColor={colors.commonColor.secondaryBackground}
          />
        </View>
      </View>
    </MainLayout>
  );
};

export default Login;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    // justifyContent: 'space-around',
    // alignItems: 'center',
    padding: 20,
  },
  logoContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    // flex: 0.4,
    // width: '100%',
    // marginTop: 40,
    flex: 1,
  },
  logo: {
    // height: '80%',
    // height: 400,
    // width: 200,
    paddingLeft: 20,
  },
  logoText: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  inputContainer: {
    width: '100%',
    // flex: 0.6,
    marginBottom: 10,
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
