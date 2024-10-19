import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  ToastAndroid,
  View,
} from 'react-native';
import React, {useContext, useEffect} from 'react';
import MainLayout from '../../component/MainLayout';
import PaperInput from '../../component/PaperInput';
import {useFormik} from 'formik';
import DocUploader from '../../component/DocUploader';
import colors from '../../component/colors';
import PaperButton from '../../component/PaperButton';
import Spacer from '../../component/Spacer';
import instance from '../../interceptor/interceptor';
import {KYCSchema} from '../../component/schema';
import {AuthContext} from '../../store/auth';

const KYC = () => {
  // Initial form values
  const {userData} = useContext(AuthContext);
  console.log('userData', userData);

  const initialValues = {
    panNumber: '',
    panCardImage: '',
    aadharNumber: '', // added Aadhaar number
    aadharFrontImage: '',
    aadharBackImage: '',
  };

  // Formik form submission handler
  const formik = useFormik({
    initialValues,
    enableReinitialize: true,
    validationSchema: KYCSchema,
    onSubmit: async values => {
      try {
        const formData = {
          pan: {
            number: values.panNumber,
            image: values.panCardImage,
            verified: false, // Set to `false` or `true` based on your logic
          },
          aadhaar: {
            number: values.aadharNumber,
            front: values.aadharFrontImage,
            back: values.aadharBackImage,
          },
        };
        console.log('formData', formData);

        // Send the data to the API using axios instance
        const response = await instance.put('/update-user', formData);

        // Handle the response as needed
        console.log('API Response:', response);
        ToastAndroid.show(
          'Bank details updated successfully',
          ToastAndroid.LONG,
        );
      } catch (error) {
        // Handle any API errors here
        console.error('Error submitting form:', error);
      }
    },
  });

  console.log('error', formik.errors);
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

          {/* PAN Number input */}
          <PaperInput
            label="PAN Number*"
            value={formik.values.panNumber}
            onChangeText={formik.handleChange('panNumber')}
            onBlur={formik.handleBlur('panNumber')}
            error={formik.touched.panNumber && !!formik.errors.panNumber}
            errMessage={(
              formik.touched.panNumber && formik.errors.panNumber
            )?.toString()}
            maxLength={10}
          />

          {/* PAN Card Image uploader */}
          <DocUploader
            label="PAN Card*"
            value={formik.values.panCardImage}
            onImageSelect={uri => formik.setFieldValue('panCardImage', uri)}
            onBlur={formik.handleBlur('panCardImage')}
            error={formik.touched.panCardImage && !!formik.errors.panCardImage}
            errMessage={(
              formik.touched.panCardImage && formik.errors.panCardImage
            )?.toString()}
          />
        </View>

        <Spacer size={16} />

        <View>
          <View
            style={{
              flexDirection: 'row',
              gap: 10,
              alignItems: 'center',
              paddingVertical: 10,
            }}>
            <Text style={{fontSize: 16, color: colors.commonColor.commonBlack}}>
              Aadhar Card*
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

          {/* Aadhar Number input */}
          <PaperInput
            label="Aadhar Number*"
            value={formik.values.aadharNumber}
            onChangeText={formik.handleChange('aadharNumber')}
            onBlur={formik.handleBlur('aadharNumber')}
            error={formik.touched.aadharNumber && !!formik.errors.aadharNumber}
            errMessage={(
              formik.touched.aadharNumber && formik.errors.aadharNumber
            )?.toString()}
            maxLength={12}
            keyboardType="number-pad"
          />

          {/* Aadhar front and back image uploader */}
          <DocUploader
            label="Upload Front Aadhar*"
            value={formik.values.aadharFrontImage}
            onImageSelect={uri => formik.setFieldValue('aadharFrontImage', uri)}
            onBlur={formik.handleBlur('aadharFrontImage')}
            error={
              formik.touched.aadharFrontImage &&
              !!formik.errors.aadharFrontImage
            }
            errMessage={(
              formik.touched.aadharFrontImage && formik.errors.aadharFrontImage
            )?.toString()}
          />
          <DocUploader
            label="Upload Back Aadhar*"
            value={formik.values.aadharBackImage}
            onImageSelect={uri => formik.setFieldValue('aadharBackImage', uri)}
            onBlur={formik.handleBlur('aadharBackImage')}
            error={
              formik.touched.aadharBackImage && !!formik.errors.aadharBackImage
            }
            errMessage={(
              formik.touched.aadharBackImage && formik.errors.aadharBackImage
            )?.toString()}
          />
        </View>
      </ScrollView>

      {/* Submit button */}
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

export default KYC;

const styles = StyleSheet.create({});
