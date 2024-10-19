import { View, Text, Image, StyleSheet, Animated, TouchableWithoutFeedback,ToastAndroid } from 'react-native';
import React, { useContext, useState, useRef, useEffect } from 'react';

import MainLayout from '../component/MainLayout';
import OTPInput from '../component/OtpInput';
import { verifyOTP } from '../api/api';
import { AuthContext } from '../store/auth';

const OTP = (props) => {
  const { navigation, route } = props;
  const [otp, setOtp] = useState('');
  const { login } = useContext(AuthContext);
  const [timer, setTimer] = useState(180); // 3 minutes in seconds
  const [isTimerActive, setIsTimerActive] = useState(true);
  const [isResendEnabled, setIsResendEnabled] = useState(false);

  // Animation for button
  const scaleAnim = useRef(new Animated.Value(1)).current;

  const handleButtonPressIn = () => {
    Animated.spring(scaleAnim, {
      toValue: 0.95, // Scale down to 95%
      useNativeDriver: true,
    }).start();
  };

  const handleButtonPressOut = () => {
    Animated.spring(scaleAnim, {
      toValue: 1, // Scale back to original size
      useNativeDriver: true,
    }).start();
  };

  async function handleConfirm() {
    try {
      const response = await verifyOTP(otp, route?.params?.token);
      if (response?.success) {
        login(route.params.token);
      }
    } catch (error) {
      ToastAndroid.show('Invalid OTP!!!', ToastAndroid.LONG);
      console.log(error);
    }
  }

  // Timer function
  useEffect(() => {
    let interval = null;

    if (isTimerActive && timer > 0) {
      interval = setInterval(() => {
        setTimer((prevTimer) => prevTimer - 1);
      }, 1000);
    } else if (timer === 0) {
      setIsTimerActive(false);
      setIsResendEnabled(true);
    }

    return () => clearInterval(interval); // Cleanup on component unmount
  }, [isTimerActive, timer]);

  const handleResend = () => {
    // Logic for resending the OTP
    console.log('Resend OTP');
    setTimer(180); // Reset timer to 3 minutes
    setIsTimerActive(true);
    setIsResendEnabled(false);
  };

  return (
    <MainLayout>
      <View style={styles.container}>
        <Image
          source={require('../assets/modalsessfulImage.png')}
          style={styles.image}
        />
        <Text style={styles.title}>Verify Your OTP</Text>
        <Text style={styles.subTitle}>Please enter the OTP sent to your phone.</Text>

        <OTPInput
          onChangeText={(value) => setOtp(value)}
          numberOfDigits={6}
          containerStyle={styles.otpInputContainer}
          style={styles.otpInput}
        />

        <TouchableWithoutFeedback onPressIn={handleButtonPressIn} onPressOut={handleButtonPressOut} onPress={handleConfirm}>
          <Animated.View style={[styles.button, { transform: [{ scale: scaleAnim }] }]}>
            <Text style={styles.buttonText}>Verify</Text>
          </Animated.View>
        </TouchableWithoutFeedback>

        <Text style={styles.timerText}>
          {isTimerActive ? `Resend OTP in ${Math.floor(timer / 60)}:${('0' + (timer % 60)).slice(-2)}` : 'OTP expired'}
        </Text>
        {isResendEnabled && (
          <TouchableWithoutFeedback onPress={handleResend}>
            <Text style={styles.resendText}>Resend OTP</Text>
          </TouchableWithoutFeedback>
        )}
      </View>
    </MainLayout>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
    backgroundColor: '#f5f5f5',
  },
  image: {
    width: 150,
    height: 150,
    marginBottom: 40,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 10,
  },
  subTitle: {
    fontSize: 16,
    color: '#7f8c8d',
    textAlign: 'center',
    marginBottom: 30,
  },
  otpInputContainer: {
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  otpInput: {
    borderColor: '#3498db',
    borderWidth: 1,
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 10,
    marginBottom: 20,
    width: '80%',
    backgroundColor: 'white',
  },
  button: {
    marginTop: 50,
    width: '96%',
    backgroundColor: '#6ade8d',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    shadowColor: '#2980b9',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 2,
  },
  buttonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  timerText: {
    marginTop: 20,
    fontSize: 16,
    color: '#7f8c8d',
  },
  resendText: {
    marginTop: 10,
    fontSize: 16,
    color: '#3498db', // Blue color for resend link
    textDecorationLine: 'underline',
  },
});

export default OTP;
