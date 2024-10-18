import {View, Text, Image} from 'react-native';
import React, {useState} from 'react';
import MainLayout from '../component/MainLayout';
import OTPInput from '../component/OtpInput';
import PaperButton from '../component/PaperButton';
import colors from '../component/colors';

const OTP = () => {
  const [otp, setOtp] = useState('');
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
          onPress={() => {}}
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
