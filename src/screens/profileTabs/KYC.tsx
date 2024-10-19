import {ScrollView, StyleSheet, Text, View} from 'react-native';
import React, {useEffect} from 'react';
import MainLayout from '../../component/MainLayout';
import PaperInput from '../../component/PaperInput';
import {useFormik} from 'formik';
import DocUploader from '../../component/DocUploader';
import colors from '../../component/colors';
import PaperButton from '../../component/PaperButton';
import Spacer from '../../component/Spacer';
import instance from '../../interceptor/interceptor';

const KYC = () => {
  const initialValues = {
    panNumber: '',
    panCardImage: '',
    aadharFrontImage: '',
    aadharBackImage: '',
  };
  const formik = useFormik({
    initialValues,
    onSubmit(values, formikHelpers) {
      console.log('values', values);
    },
  });

  useEffect(() => {
    async function getUserData() {
      const data = await instance.get('/user-data');
      console.log(data?.data?.data, '------------', 'gete data from hererer');
      // setPhoneNumber(data?.data?.data?.mobile);
      // setName(data?.data?.data?.name);
      // formik?.setFieldValue('email', data?.data?.data?.email);
      // formik?.setFieldValue('profession', data?.data?.data?.profession);
      // formik?.setFieldValue('pincode', data?.data?.data?.pincode);
    }
    getUserData();
  }, []);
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
          <View
            style={{backgroundColor: '#faedf0', padding: 20, borderRadius: 20}}>
            <Text style={{color: colors.commonColor.commonBlack, fontSize: 10}}>
              PAN and Aadhar not linked.Link for timely payouts.
            </Text>
          </View>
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
        </View>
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

export default KYC;

const styles = StyleSheet.create({});
