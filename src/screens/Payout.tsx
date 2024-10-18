import {StyleSheet, Text, View} from 'react-native';
import React, {useEffect, useRef} from 'react';
import MainLayout from '../component/MainLayout';
import colors from '../component/colors';
import ActionSheet, {ActionSheetRef} from 'react-native-actions-sheet';
import Layout from '../component/Layout';
import PaperInput from '../component/PaperInput';
import {useFormik} from 'formik';
import PickerSelect from '../component/PickerSelect';
import Spacer from '../component/Spacer';
import PaperButton from '../component/PaperButton';

const Payout = () => {
  const actionSheetRef = useRef<ActionSheetRef>(null);

  const onActionSheetHandler = () => {
    actionSheetRef?.current?.show();
  };
  useEffect(() => {
    onActionSheetHandler();
  }, []);
  const initialValues = {
    loanAmount: '',
    productType: '',
    noOfFiles: '',
  };
  const formik = useFormik({
    initialValues,
    onSubmit(values, formikHelpers) {
      console.log('values', values);
    },
  });

  return (
    <MainLayout>
      <View
        style={{justifyContent: 'center', alignSelf: 'center', marginTop: 10}}>
        <Text
          style={{
            textAlign: 'center',
            fontWeight: 'bold',
            fontSize: 18,
            color: colors.commonColor.commonBlack,
          }}>
          Easily Calculate
        </Text>
        <Text
          style={{
            textAlign: 'center',
            fontWeight: 'bold',
            fontSize: 18,
            color: colors.commonColor.blue,
          }}>
          Your Payout Amount
        </Text>
      </View>
      <View style={{padding: 16}}>
        <View
          style={{
            backgroundColor: '#F2F2F2',
            padding: 16,
            borderRadius: 20,
            marginBottom: 10,
          }}>
          <Text style={{fontSize: 12, textAlign: 'center'}}>
            Estimate your Payout in one simple step
          </Text>
        </View>
        <View
          style={{
            backgroundColor: '#ebfaeb',
            padding: 16,
            borderRadius: 20,
            marginBottom: 10,
          }}>
          <Text style={{fontSize: 12, textAlign: 'center'}}>
            Analyse the bank which helps you earn the most
          </Text>
        </View>
        <View
          style={{
            backgroundColor: '#f7eceb',
            padding: 16,
            borderRadius: 20,
            marginBottom: 10,
          }}>
          <Text style={{fontSize: 12, textAlign: 'center'}}>
            Know your exact payout percentage & scheme for each bank
          </Text>
        </View>
        <ActionSheet
          containerStyle={styles.actionsheetContainer}
          ref={actionSheetRef}>
          <View style={{padding: 16}}>
            <PaperInput
              label="Loan Amount*"
              value={formik.values.loanAmount}
              onChangeText={formik.handleChange('loanAmount')}
              onBlur={formik.handleBlur('loanAmount')}
              error={formik.touched.loanAmount && !!formik.errors.loanAmount}
              errMessage={(
                formik.touched.loanAmount && formik.errors.loanAmount
              )?.toString()}
            />
            <PickerSelect
              placeholder="Product Type*"
              value={formik.values.productType}
              onValueChange={formik.handleChange('productType')}
              onBlur={() => formik.handleBlur('productType')}
              error={formik.touched.productType && !!formik.errors.productType}
              errMessage={(
                formik.touched.productType && formik.errors.productType
              )?.toString()}
              items={[]}
            />
            <PickerSelect
              placeholder="No of Files*"
              value={formik.values.noOfFiles}
              onValueChange={formik.handleChange('noOfFiles')}
              onBlur={() => formik.handleBlur('noOfFiles')}
              error={formik.touched.noOfFiles && !!formik.errors.noOfFiles}
              errMessage={(
                formik.touched.noOfFiles && formik.errors.noOfFiles
              )?.toString()}
              items={[]}
            />
            <Spacer size={30} />
            <PaperButton
              onPress={formik.handleSubmit}
              variant="primary"
              color={colors.commonColor.primaryBackground}
              label="Submit"
              textColor={colors.commonColor.secondaryBackground}
            />
          </View>
        </ActionSheet>
      </View>
    </MainLayout>
  );
};

export default Payout;

const styles = StyleSheet.create({
  actionsheetContainer: {
    borderTopLeftRadius: Layout.baseSize * 2,
    borderTopRightRadius: Layout.baseSize * 2,
    // paddingBottom: Layout.baseSize * 2,
  },

  barIcon: {
    marginTop: Layout.baseSize / 2,
    alignItems: 'center',
  },
});
