import {View, Text, Image} from 'react-native';
import React, {useContext, useState} from 'react';
import MainLayout from '../component/MainLayout';
import OTPInput from '../component/OtpInput';
import PaperButton from '../component/PaperButton';
import colors from '../component/colors';
import {verifyOTP} from '../api/api';
import {navigationRef} from '../navigation/navigationRef';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {AuthContext} from '../store/auth';

const OTP = props => {
  console.log(props);
  const {navigation, route} = props;
  const {params} = navigation;
  const [otp, setOtp] = useState('');
  const {isLoggedIn, loading, login} = useContext(AuthContext);
  console.log(navigation);
  async function handleConfirm() {
    try {
      const response = await verifyOTP(otp, route?.params?.token);
      console.log('verify otp success', response);
      if (response?.success) {
        console.log(response.data);
        login(route.params.token);
        // navigationRef.navigate('Onboarding');
      }
    } catch (error) {
      console.log(error);
    }
  }
  return (
    <MainLayout>
      <View
        style={{
          width: '100%',
          justifyContent: 'space-around',
          alignItems: 'center',
          flex: 1,
        }}>
        <View>
          <View
            style={{
              width: 300,
              justifyContent: 'center',
              alignItems: 'center',
            }}>
            <Image
              source={require('../assets/otp.jpg')}
              style={{
                width: 150,
                height: 150,
                marginVertical: 80,
              }}
            />

            <OTPInput
              onChangeText={value => {
                console.log('value', value);
                setOtp(value);
              }}
              numberOfDigits={6}
            />
          </View>
        </View>
      </View>
      <View style={{backgroundColor: 'white', padding: 10}}>
        <PaperButton
          onPress={() => {
            handleConfirm();
          }}
          variant="primary"
          color={colors.commonColor.primaryBackground}
          label="Verify"
          textColor={colors.commonColor.secondaryBackground}
        />
      </View>
    </MainLayout>
  );
};

export default OTP;
