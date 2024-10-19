import {
  Clipboard,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import React from 'react';
import PaperInput from '../../component/PaperInput';
import PickerSelect from '../../component/PickerSelect';
import {useFormik} from 'formik';
import MainLayout from '../../component/MainLayout';
import Layout from '../../component/Layout';
import Spacer from '../../component/Spacer';
import colors from '../../component/colors';
import PaperButton from '../../component/PaperButton';

const BasicDetail = () => {
  const initialValues = {
    email: '',
    profession: '',
    pincode: '',
    referralCode: '',
  };
  const formik = useFormik({
    initialValues,
    enableReinitialize: true,
    onSubmit(values, formikHelpers) {
      console.log('values', values);
    },
  });
  function onClickRefferalCode() {
    formik.handleChange('referralCode');
    copyToClipboard();
  }
  const copyToClipboard = () => {
    Clipboard.setString(formik.values.referralCode);
    // Alert.alert('Copied to Clipboard', 'Text has been copied to clipboard!');
  };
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
            Anjali Yadav
          </Text>
          <Text style={{color: colors.commonColor.commonBlack}}>
            6392361257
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
          onChangeText={onClickRefferalCode}
          onBlur={formik.handleBlur('referralCode')}
          error={formik.touched.referralCode && !!formik.errors.referralCode}
          errMessage={(
            formik.touched.referralCode && formik.errors.referralCode
          )?.toString()}
          disabled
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
