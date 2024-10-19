import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  ToastAndroid,
  View,
} from 'react-native';
import React, {useContext, useEffect, useState} from 'react';
import MainLayout from '../../component/MainLayout';
import PickerSelect from '../../component/PickerSelect';
import PaperInput from '../../component/PaperInput';
import {useFormik} from 'formik';
import PaperButton from '../../component/PaperButton';
import colors from '../../component/colors';
import Spacer from '../../component/Spacer';
import Layout from '../../component/Layout';
import instance from '../../interceptor/interceptor'; // Axios instance
import {AuthContext} from '../../store/auth';
import {proprietorship} from '../../constant/url';
import {CompanySchema} from '../../component/schema';
const CompanyDetail = () => {
  const [phoneNumber, setPhoneNumber] = useState('');
  const {userData} = useContext(AuthContext);
  console.log('userData', userData);

  // Initial form values
  const initialValues = {
    company: {
      type: '', // Company Type
      spocDetails: {
        spoc: '', // SPOC Name
        mobile: '', // SPOC Mobile
        email: '', // SPOC Email
        designation: '', // SPOC Designation
      },
    },
  };

  // Formik form handler
  const formik = useFormik({
    initialValues,
    enableReinitialize: true,
    validationSchema: CompanySchema,
    onSubmit: async values => {
      try {
        // Prepare data in the required structure for API
        const formData = {
          company: {
            type: values.company.type,
            spocDetails: {
              spoc: values.company.spocDetails.spoc,
              mobile: values.company.spocDetails.mobile,
              email: values.company.spocDetails.email,
              designation: values.company.spocDetails.designation,
            },
          },
        };
        console.log('formData:>>>>>>>', formData);
        // Send the data to the API
        const response = await instance.put('/update-user', formData);
        console.log('API Response:', response.data);
        if (response.status === 200) {
          ToastAndroid.show('Details updated successfully', ToastAndroid.LONG);
        } else {
          ToastAndroid.show('Error submitting form:', ToastAndroid.LONG);
        }
      } catch (error) {
        // Handle any API errors here
        console.error('Error submitting form:', error);
      }
    },
  });

  return (
    <MainLayout>
      <ScrollView style={{padding: 8}}>
        {/* Profile Section */}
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

        {/* Company Type Picker */}
        <PickerSelect
          items={proprietorship}
          placeholder="Company Type*"
          value={formik.values.company.type}
          onValueChange={value =>
            formik.setFieldValue('company.type', value.value)
          }
          onBlur={() => formik.handleBlur('company.type')}
          error={formik.touched.company?.type && !!formik.errors.company?.type}
          errMessage={(
            formik.touched.company?.type && formik.errors.company?.type
          )?.toString()}
        />

        {/* SPOC Name Input */}
        <PaperInput
          label="Comapny SPOC*"
          value={formik.values.company.spocDetails.spoc}
          onChangeText={formik.handleChange('company.spocDetails.spoc')}
          onBlur={formik.handleBlur('company.spocDetails.spoc')}
          error={
            formik.touched.company?.spocDetails?.spoc &&
            !!formik.errors.company?.spocDetails?.spoc
          }
          errMessage={(
            formik.touched.company?.spocDetails?.spoc &&
            formik.errors.company?.spocDetails?.spoc
          )?.toString()}
        />

        {/* SPOC Mobile Input */}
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
          keyboardType="number-pad"
        />

        {/* SPOC Email Input */}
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

        {/* SPOC Designation Input */}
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

      {/* Submit Button */}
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
