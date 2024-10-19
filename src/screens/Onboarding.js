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
import BenefitsCard from '../component/BenefitsCard';
import {OnboardingSchema} from '../component/schema';
import {navigationRef} from '../navigation/navigationRef';

const Onboarding = () => {
  const initialValues = {
    panNumber: '',
    panCardImage: '',
  };

  const formik = useFormik({
    initialValues,
    validationSchema: OnboardingSchema,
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
        // getUserDetails();
        navigationRef.navigate('UserProfile');
        ToastAndroid.show('Pane verified successfully!!!', ToastAndroid.LONG);
      }
    } catch (error) {
      console.log('error', error);
      ToastAndroid.show('Something went wrong!!!', ToastAndroid.LONG);
    }
  }

  return (
    <MainLayout>
      <ScrollView style={{padding: 8}}>
        <View style={{paddingVertical: 10}}>
          <Text style={{fontSize: 16, color: colors.commonColor.commonBlack}}>
            Welcome to Partner Finj App!
          </Text>
          <Spacer size={10} />
          <Text
            style={{
              fontSize: 12,
              color: colors.commonColor.commonBlack,
              maxWidth: 300,
            }}>
            Share your PAN details to unlock the Saathi Account and get started
          </Text>
        </View>

        <Spacer size={10} />

        <View>
          <PaperInput
            label="PAN Number*"
            value={formik.values.panNumber}
            onChangeText={formik.handleChange('panNumber')}
            onBlur={formik.handleBlur('panNumber')}
            error={formik.touched.panNumber && !!formik.errors.panNumber}
            errMessage={formik.touched.panNumber && formik.errors.panNumber}
            maxLength={10} // Set to 10 as per PAN card length
          />

          <DocUploader
            label="PAN Card*"
            value={formik.values.panCardImage}
            onImageSelect={uri => formik.setFieldValue('panCardImage', uri)}
            onBlur={() => formik.setFieldTouched('panCardImage')}
            error={formik.touched.panCardImage && !!formik.errors.panCardImage}
            errMessage={
              formik.touched.panCardImage && formik.errors.panCardImage
            }
          />
        </View>

        <Spacer size={16} />

        <BenefitsCard />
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
