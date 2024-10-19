import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  View,
  Clipboard,
  ToastAndroid,
} from 'react-native';
import React, {useContext, useEffect, useState} from 'react';

import PaperInput from '../../component/PaperInput';
import PickerSelect from '../../component/PickerSelect';
import {useFormik} from 'formik';
import MainLayout from '../../component/MainLayout';
import Layout from '../../component/Layout';
import Spacer from '../../component/Spacer';
import colors from '../../component/colors';
import PaperButton from '../../component/PaperButton';
import {AuthContext} from '../../store/auth';
import instance from '../../interceptor/interceptor';
import {professionOptions} from '../../constant/url';
import {BankDetailSchema} from '../../component/schema';

const BasicDetail = () => {
  const {userData} = useContext(AuthContext);
  const [name, setName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  console.log('userData', userData);
  const initialValues = {
    email: userData?.email ?? '',
    profession: {
      label: userData?.profession ?? '',
      value: userData?.profession ?? '',
    },
    pincode: userData?.pincode ?? '',
    referralCode: userData?.refCode ?? '',
  };

  const formik = useFormik({
    initialValues,
    enableReinitialize: true,
    onSubmit: async (values, formikHelpers) => {
      // Prepare the data for submission
      const payload = {
        email: values.email,
        profession: values.profession.label,
        pincode: values.pincode,
      };

      try {
        // Make the PUT request to update user data
        const response = await instance.put('/update-user', payload);
        console.log('API response', response.data);

        // Handle success response
        if (response.status === 200) {
          ToastAndroid.show('Details updated successfully', ToastAndroid.LONG);
        }
      } catch (error) {
        // Handle error response
        console.error('Error updating details', error);
        ToastAndroid.show(
          'Failed to update details. Please try again.',
          ToastAndroid.LONG,
        );
      }
    },
  });

  async function getUserData() {
    setPhoneNumber(userData?.mobile);
    setName(userData?.name);
  }

  useEffect(() => {
    getUserData();
  }, []);
  function onClickRefferalCode() {}

  return (
    <MainLayout>
      <ScrollView style={{padding: 8}}>
        <View style={styles.profileContainer}>
          <Image
            style={styles.profileImage}
            source={{
              uri: 'https://uat3finj.tractorfirst.com/assets/images/people.jpg',
            }}
          />
          <Spacer />
          <Text style={{color: colors.commonColor.commonBlack}}>
            {name ?? '-'}
          </Text>
          <Text style={{color: colors.commonColor.commonBlack}}>
            {phoneNumber ?? '-'}
          </Text>
        </View>
        <PaperInput
          label="Email Id*"
          value={formik.values.email}
          onChangeText={formik.handleChange('email')}
          onBlur={formik.handleBlur('email')}
          error={formik.touched.email && !!formik.errors.email}
          errMessage={(formik.touched.email && formik.errors.email)?.toString()}
          disabled={!!userData?.email}
        />
        <PickerSelect
          items={professionOptions}
          placeholder="Profession"
          value={formik.values.profession?.label}
          onValueChange={value => {
            formik.setFieldValue('profession', value);
          }}
          onBlur={() => formik.handleBlur('profession')}
          error={
            formik.touched.profession?.label &&
            !!formik.errors.profession?.label
          }
          errMessage={(
            formik.touched.profession?.label && formik.errors.profession?.label
          )?.toString()}
          disable={!!userData?.profession}
        />
        <PaperInput
          label="Pincode*"
          value={formik.values.pincode}
          onChangeText={formik.handleChange('pincode')}
          onBlur={formik.handleBlur('pincode')}
          error={formik.touched.pincode && !!formik.errors.pincode}
          errMessage={(
            formik.touched.pincode && formik.errors.pincode
          )?.toString()}
          maxLength={6}
          keyboardType="number-pad"
          disabled={!!userData?.pincode}
        />
        <PaperInput
          label="Referral Code"
          value={formik.values.referralCode}
          onChangeText={onClickRefferalCode}
          onBlur={formik.handleBlur('referralCode')}
          error={formik.touched.referralCode && !!formik.errors.referralCode}
          errMessage={(
            formik.touched.referralCode && formik.errors.referralCode
          )?.toString()}
          disabled={!!userData?.refCode}
        />
      </ScrollView>
      <View style={{padding: 8}}>
        <PaperButton
          onPress={formik.handleSubmit}
          variant="primary"
          color={colors.commonColor.primaryBackground}
          label="Update"
          textColor={colors.commonColor.secondaryBackground}
        />
      </View>
    </MainLayout>
  );
};

export default BasicDetail;

const styles = StyleSheet.create({
  profileContainer: {
    marginTop: Layout.baseSize * 0.8,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Layout.baseSize,
  },
  profileImage: {
    height: 60,
    width: 60,
    borderRadius: 70,
    borderWidth: 1,
    borderColor: '#F5f5f5',
  },
});
