import {ScrollView, StyleSheet, Text, ToastAndroid, View} from 'react-native';
import React, {useContext} from 'react';
import MainLayout from '../component/MainLayout';
import PaperInput from '../component/PaperInput';
import {useFormik} from 'formik';
import DocUploader from '../component/DocUploader';
import colors from '../component/colors';
import PaperButton from '../component/PaperButton';
import Spacer from '../component/Spacer';
import {END_POINTS} from '../constant/url';
import instance from '../interceptor/interceptor';
import {AuthContext} from '../store/auth';

const Onboarding = () => {
  const {getUserDetails} = useContext(AuthContext);
  const initialValues = {
    panNumber: '',
    panCardImage: '',
    aadharFrontImage: '',
    aadharBackImage: '',
    aadharNumber: '',
  };
  const formik = useFormik({
    initialValues,
    onSubmit(values, formikHelpers) {
      console.log('values', values);
      handleSubmit();
    },
  });

  async function handleSubmit() {
    const url = END_POINTS.UPDATE_USER;
    try {
      const response = await instance.put(url, {
        panNo: formik.values?.panNumber,
        panImage: formik?.values?.panCardImage,
      });

      if (response?.data.success) {
        getUserDetails();
        ToastAndroid.show('Pane verified successfully!!!', ToastAndroid.LONG);
      }
    } catch (error) {
      ToastAndroid.show('Something went wrong!!!');
    }
  }
  return (
    <MainLayout>
      <ScrollView style={{padding: 8}}>
        <View>
          <View
            style={{
              flexDirection: 'row',
              gap: 10,
              alignItems: 'center',
              paddingVertical: 10,
            }}>
            <Text style={{fontSize: 16, color: colors.commonColor.commonBlack}}>
              Upload PAN Card*
            </Text>
            <Text
              style={{
                backgroundColor: '#faedf0',
                paddingHorizontal: 10,
                fontSize: 10,
                textAlign: 'center',
                borderRadius: 20,
                color: colors.commonColor.commonBlack,
              }}>
              Doc Pending
            </Text>
          </View>
          <PaperInput
            label="PAN Number*"
            value={formik.values.panNumber}
            onChangeText={formik.handleChange('panNumber')}
            onBlur={formik.handleBlur('panNumber')}
            error={formik.touched.panNumber && !!formik.errors.panNumber}
            errMessage={(
              formik.touched.panNumber && formik.errors.panNumber
            )?.toString()}
          />
          <DocUploader
            label="PAN Card*"
            value={formik.values.panCardImage}
            onImageSelect={uri => formik.setFieldValue('panCardImage', uri)}
            onBlur={formik.handleBlur('panCardImage')}
          />
        </View>
        <Spacer size={16} />

        {/* <View>
          <PaperInput
            label="Aadhar Number*"
            value={formik.values.aadharNumber}
            onChangeText={formik.handleChange('aadharNumber')}
            onBlur={formik.handleBlur('aadharNumber')}
            error={formik.touched.aadharNumber && !!formik.errors.aadharNumber}
            errMessage={(
              formik.touched.aadharNumber && formik.errors.aadharNumber
            )?.toString()}
          />
          <DocUploader
            label="Upload Front Aadhar*"
            value={formik.values.aadharFrontImage}
            onImageSelect={uri => formik.setFieldValue('aadharFrontImage', uri)}
            onBlur={formik.handleBlur('aadharFrontImage')}
          />
          <DocUploader
            label="Upload Back Aadhar*"
            value={formik.values.aadharBackImage}
            onImageSelect={uri => formik.setFieldValue('aadharBackImage', uri)}
            onBlur={formik.handleBlur('aadharBackImage')}
          />
        </View> */}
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

export default Onboarding;

const styles = StyleSheet.create({});
