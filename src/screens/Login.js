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
import {useFormik} from 'formik';
import * as Yup from 'yup';

const Login = () => {
  const initialValues = {
    number: '',
  };

  const formik = useFormik({
    initialValues,
    validationSchema: Yup.object().shape({
      number: Yup.string()
        .matches(/^[6-9]\d{9}$/, 'Mobile number is not valid') // Ensures number starts with 6-9 and has 10 digits
        .required('Mobile number is required'),
    }),
    enableReinitialize: true,
    onSubmit(values) {
      console.log('Submitted values', values);
      handleConfirm();
    },
  });

  const handleConfirm = async () => {
    console.log('handle confirm called');
    try {
      const response = await auth(formik.values.number);

      // set temp token
      console.log(response);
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
              label="Mobile Number*"
              value={formik.values.number}
              onChangeText={formik.handleChange('number')}
              onBlur={formik.handleBlur('number')}
              error={formik.touched.number && !!formik.errors.number}
              errMessage={(
                formik.touched.number && formik.errors.number
              )?.toString()}
              maxLength={10}
              keyboardType="number-pad"
            />
          </View>

          <PaperButton
            onPress={() => {
              formik.handleSubmit();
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
