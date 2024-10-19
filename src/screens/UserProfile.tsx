import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  ToastAndroid,
  View,
} from 'react-native';
import React from 'react';
import {UserIcon} from '../component/icon';
import MainLayout from '../component/MainLayout';
import PaperRadioButtons from '../component/PaperRadioButtons';
import {useFormik} from 'formik';
import PaperInput from '../component/PaperInput';
import * as Yup from 'yup';
import PaperButton from '../component/PaperButton'; // Assuming you have a PaperButton for submission
import PickerSelect from '../component/PickerSelect';
import {UserProfileSchema} from '../component/schema';
import colors from '../component/colors';
import Spacer from '../component/Spacer';
import Layout from '../component/Layout';
import instance from '../interceptor/interceptor';

const UserProfile = () => {
  const initialValues = {
    name: '',
    type: 'Individual', // 'Individual' or 'Company'
    email: '',
    profession: '',
    spoc: '',
    pincode: '',

    referralCode: '',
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
    validationSchema: UserProfileSchema,
    enableReinitialize: true,
    onSubmit(values) {
      console.log('Submitted values', values);
      updatePartner();
      // Handle form submission (e.g., API call)
    },
  });

  async function updatePartner() {
    // formData.append('pan_image', data.bank_proof);
    const data = {...formik.values};

    try {
      const response = await instance.post('/update-user', data);
      if (response.status === 200) {
        ToastAndroid.show('Partner Onboard successfully', ToastAndroid.LONG);
      }
    } catch (error) {
      console.log('err inside updatePartner', error);
      ToastAndroid.show(
        'Failed to Onboard Partner. Try again after Sometime',
        ToastAndroid.LONG,
      );
      throw error;
    }
  }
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
        </View>

        <View
          style={{
            backgroundColor: 'white',
            borderBottomColor: colors.commonColor.grey,
            borderBottomWidth: 1,
            width: '50%',
            height: 48,
            justifyContent: 'center',
            alignItems: 'center',
            alignSelf: 'center',
          }}>
          <TextInput
            editable
            multiline
            numberOfLines={4}
            maxLength={40}
            onChangeText={text => formik.setFieldValue('name', text)}
            value={formik.values.name}
            style={{padding: 10}}
            placeholder="Name"
          />
        </View>
        <PaperRadioButtons
          firstValue="Individual"
          secondValue="Company"
          onPress={val => formik.setFieldValue('type', val)}
          checked={formik.values.type}
        />
        {formik.values.type === 'Individual' && (
          <View>
            <PaperInput
              label="Email Id*"
              value={formik.values.email}
              onChangeText={formik.handleChange('email')}
              onBlur={formik.handleBlur('email')}
              error={formik.touched.email && !!formik.errors.email}
              errMessage={(
                formik.touched.email && formik.errors.email
              )?.toString()}
            />
            <PickerSelect
              items={[]}
              placeholder="Profession"
              value={formik.values.profession}
              onValueChange={formik.handleChange('profession')}
              onBlur={() => formik.handleBlur('profession')}
              error={formik.touched.profession && !!formik.errors.profession}
              errMessage={(
                formik.touched.profession && formik.errors.profession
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
            <PaperInput
              label="Referral Code"
              value={formik.values.referralCode}
              onChangeText={formik.handleChange('referralCode')}
              onBlur={formik.handleBlur('referralCode')}
              error={
                formik.touched.referralCode && !!formik.errors.referralCode
              }
              errMessage={(
                formik.touched.referralCode && formik.errors.referralCode
              )?.toString()}
            />
          </View>
        )}

        {formik.values.type === 'Company' && (
          <View>
            <PaperInput
              label="Email Id*"
              value={formik.values.email}
              onChangeText={formik.handleChange('email')}
              onBlur={formik.handleBlur('email')}
              error={formik.touched.email && !!formik.errors.email}
              errMessage={(
                formik.touched.email && formik.errors.email
              )?.toString()}
            />
            <PickerSelect
              items={[]}
              placeholder="Profession"
              value={formik.values.profession}
              onValueChange={formik.handleChange('profession')}
              onBlur={() => formik.handleBlur('profession')}
              error={formik.touched.profession && !!formik.errors.profession}
              errMessage={(
                formik.touched.profession && formik.errors.profession
              )?.toString()}
            />
            <PickerSelect
              items={[]}
              placeholder="Company Type*"
              value={formik.values.company.type}
              onValueChange={formik.handleChange('company.type')}
              onBlur={() => formik.handleBlur('company.type')}
              error={
                formik.touched.company?.type && !!formik.errors.company?.type
              }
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
              errMessage={(
                formik.touched.spoc && formik.errors.spoc
              )?.toString()}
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
              onChangeText={formik.handleChange(
                'company.spocDetails.designation',
              )}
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
          </View>
        )}
        <Spacer size={16} />
      </ScrollView>
      <View style={{padding: 8}}>
        <View
          style={{
            justifyContent: 'center',
            alignItems: 'center',
            padding: 10,
            backgroundColor: '#eadda9',
            borderRadius: 10,
          }}>
          <Text style={{fontSize: 12, textAlign: 'center', color: 'black'}}>
            Don't worry , your data is safe with us. Ypu will not receive any
            spams.
          </Text>
        </View>
        <Spacer size={16} />
        <PaperButton
          onPress={formik.handleSubmit}
          variant="primary"
          color={colors.commonColor.primaryBackground}
          label="Save"
          textColor={colors.commonColor.secondaryBackground}
        />
      </View>
    </MainLayout>
  );
};

export default UserProfile;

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
