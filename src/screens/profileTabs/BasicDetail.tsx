import {Image, ScrollView, StyleSheet, Text, View} from 'react-native';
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

const BasicDetail = () => {
  const {userData} = useContext(AuthContext);
  console.log(userData?._id, 'userDatauserData');
  const initialValues = {
    email: '',
    profession: {
      label: '',
      value: '',
    },
    pincode: '',
  };
  const [name, setName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const formik = useFormik({
    initialValues,
    onSubmit(values, formikHelpers) {
      console.log('values', {
        ...values,
        profession: formik?.values?.profession?.label,
      });
    },
  });

  async function getUserData() {
    const data = await instance.get('/user-data');
    setPhoneNumber(data?.data?.data?.mobile);
    setName(data?.data?.data?.name);
    formik?.setFieldValue('email', data?.data?.data?.email);
    formik?.setFieldValue('profession.label', data?.data?.data?.profession);
    formik?.setFieldValue('pincode', data?.data?.data?.pincode);
  }

  useEffect(() => {
    getUserData();
  }, []);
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
