import {Image, ScrollView, StyleSheet, Text, View} from 'react-native';
import React, {useContext, useEffect, useState} from 'react';
import MainLayout from '../../component/MainLayout';
import PickerSelect from '../../component/PickerSelect';
import PaperInput from '../../component/PaperInput';
import {useFormik} from 'formik';
import PaperButton from '../../component/PaperButton';
import colors from '../../component/colors';
import Spacer from '../../component/Spacer';
import Layout from '../../component/Layout';
import instance from '../../interceptor/interceptor';
import { AuthContext } from '../../store/auth';

const CompanyDetail = () => {
  const [phoneNumber, setPhoneNumber] = useState('');
  const {userData} = useContext(AuthContext);
  const initialValues = {
    spoc: '',
    company: {
      type: '',
      spocDetails: {
        mobile: '',
        email: '',
        designation: '',
      },
    },
  };
  const formik = useFormik({
    initialValues,
    onSubmit(values, formikHelpers) {
      console.log('values', values);
    },
  });

  async function getUserData() {
    const data = await instance.get('/user-data');
    console.log(data?.data?.data, '------------', 'gete data from hererer');
    setPhoneNumber(userData?.mobile);
    // setName(data?.data?.data?.name);
    // formik?.setFieldValue('email', data?.data?.data?.email);
    // formik?.setFieldValue('profession', data?.data?.data?.profession);
    // formik?.setFieldValue('pincode', data?.data?.data?.pincode);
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
          <Spacer />
          <Text style={{color: colors.commonColor.commonBlack}}>
            {phoneNumber ?? '-'}
          </Text>
        </View>
        <PickerSelect
          items={[]}
          placeholder="Company Type*"
          value={formik.values.company.type}
          onValueChange={formik.handleChange('company.type')}
          onBlur={() => formik.handleBlur('company.type')}
          error={formik.touched.company?.type && !!formik.errors.company?.type}
          errMessage={(
            formik.touched.company?.type && formik.errors.company?.type
          )?.toString()}
        />
        <PaperInput
          label="Comapny SPOC*"
          value={formik.values.spoc}
          onChangeText={formik.handleChange('spoc')}
          onBlur={formik.handleBlur('spoc')}
          error={formik.touched.spoc && !!formik.errors.spoc}
          errMessage={(formik.touched.spoc && formik.errors.spoc)?.toString()}
        />
        <PaperInput
          label="SPOC Mobile Number*"
          value={formik.values.company.spocDetails.mobile}
          onChangeText={formik.handleChange('company.spocDetails.mobile')}
          onBlur={formik.handleBlur('company.spocDetails.mobile')}
          error={
            formik.touched.company?.spocDetails?.mobile &&
            !!formik.errors.company?.spocDetails?.mobile
          }
          errMessage={(
            formik.touched.company?.spocDetails?.mobile &&
            formik.errors.company?.spocDetails?.mobile
          )?.toString()}
        />

        <PaperInput
          label="SPOC Email Id*"
          value={formik.values.company.spocDetails.email}
          onChangeText={formik.handleChange('company.spocDetails.email')}
          onBlur={formik.handleBlur('company.spocDetails.email')}
          error={
            formik.touched.company?.spocDetails?.email &&
            !!formik.errors.company?.spocDetails?.email
          }
          errMessage={(
            formik.touched.company?.spocDetails?.email &&
            formik.errors.company?.spocDetails?.email
          )?.toString()}
        />

        <PaperInput
          label="SPOC Designation*"
          value={formik.values.company.spocDetails.designation}
          onChangeText={formik.handleChange('company.spocDetails.designation')}
          onBlur={formik.handleBlur('company.spocDetails.designation')}
          error={
            formik.touched.company?.spocDetails?.designation &&
            !!formik.errors.company?.spocDetails?.designation
          }
          errMessage={(
            formik.touched.company?.spocDetails?.designation &&
            formik.errors.company?.spocDetails?.designation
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

export default CompanyDetail;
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
