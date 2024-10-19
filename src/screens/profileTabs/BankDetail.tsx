import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import MainLayout from '../../component/MainLayout';
import { ScrollView } from 'react-native-gesture-handler';
import colors from '../../component/colors';
import { useFormik } from 'formik';
import PaperInput from '../../component/PaperInput';
import PickerSelect from '../../component/PickerSelect';
import DocUploader from '../../component/DocUploader';
import PaperButton from '../../component/PaperButton';
import instance from '../../interceptor/interceptor';
import {bankList} from "../../constant/url"

const BankDetail = () => {
  const initialValues = {
    accountDetails: {
      beneName: '',
      accNumber: '',
      ifscCode: '',
      type: '',
      cancelledCheque: '',
      accVerified: false,
      bankName: '',
    },
  };

  const formik = useFormik({
    initialValues,
    onSubmit: async (values, formikHelpers) => {
      try {
        const payload = {
          accountDetails:{
            beneName: values.accountDetails.beneName,
            accNumber: values.accountDetails.accNumber,
            ifscCode: values.accountDetails.ifscCode,
            type: values.accountDetails.type,
            cancelledCheque: values.accountDetails.cancelledCheque, // The image in Base64 format
            accVerified: values.accountDetails.accVerified || false,
            bankName: values.accountDetails.bankName,
          }
        
        };
        console.log("payload:>>>",payload)
        const response = await instance.put('/update-user', payload); // Replace with the correct endpoint
        console.log('API response:', response.data);

        if (response.status === 200) {
          alert('Bank details updated successfully');
        }
      } catch (error) {
        console.error('Error updating bank details:', error);
        alert('Failed to update bank details. Please try again.');
      }
    },
  });

  return (
    <MainLayout>
      <ScrollView style={{ padding: 8 }}>
        <View style={{ flexDirection: 'row', gap: 10, alignItems: 'center', paddingVertical: 10 }}>
          <Text style={{ fontSize: 16, color: colors.commonColor.commonBlack }}>
            Aadhar Card*
          </Text>
          <Text style={{ backgroundColor: '#faedf0', paddingHorizontal: 10, fontSize: 10, textAlign: 'center', borderRadius: 20, color: colors.commonColor.commonBlack }}>
            Doc Pending
          </Text>
        </View>

        <PaperInput
          label="Beneficiary Name*"
          value={formik.values.accountDetails.beneName}
          onChangeText={formik.handleChange('accountDetails.beneName')}
          onBlur={formik.handleBlur('accountDetails.beneName')}
          error={formik.touched.accountDetails?.beneName && !!formik.errors.accountDetails?.beneName}
          errMessage={formik.touched.accountDetails?.beneName && formik.errors.accountDetails?.beneName}
        />

        <PaperInput
          label="A/C No.*"
          value={formik.values.accountDetails.accNumber}
          onChangeText={formik.handleChange('accountDetails.accNumber')}
          onBlur={formik.handleBlur('accountDetails.accNumber')}
          error={formik.touched.accountDetails?.accNumber && !!formik.errors.accountDetails?.accNumber}
          errMessage={formik.touched.accountDetails?.accNumber && formik.errors.accountDetails?.accNumber}
        />

        <PickerSelect
          items={bankList}
          onValueChange={value => {
            formik.setFieldValue('accountDetails.bankName', value.value);
          }}
          onBlur={() => {
            formik.setFieldTouched('accountDetails.bankName');
          }}
          placeholder="Select Bank"
          value={formik.values.accountDetails.bankName}
          isSearchable={true}
          error={formik.touched.accountDetails?.bankName && !!formik.errors.accountDetails?.bankName}
          errMessage={formik.touched.accountDetails?.bankName && formik.errors.accountDetails?.bankName}
        />

        <PaperInput
          label="IFSC Code*"
          value={formik.values.accountDetails.ifscCode}
          onChangeText={formik.handleChange('accountDetails.ifscCode')}
          onBlur={formik.handleBlur('accountDetails.ifscCode')}
          error={formik.touched.accountDetails?.ifscCode && !!formik.errors.accountDetails?.ifscCode}
          errMessage={formik.touched.accountDetails?.ifscCode && formik.errors.accountDetails?.ifscCode}
        />

        <PickerSelect
          items={[
            { label: 'Savings Account', value: 'Savings Account' },
            { label: 'Current Account', value: 'current Account' },
            { label: 'Business Account', value: 'Business Account' },
            { label: 'Joint Account', value: 'Joint Account' },
          ]}
          onValueChange={value => {
            formik.setFieldValue('accountDetails.type', value.value);
          }}
          onBlur={() => {
            formik.setFieldTouched('accountDetails.type');
          }}
          placeholder="A/C type (optional)"
          value={formik.values.accountDetails.type}
          isSearchable={true}
          error={formik.touched.accountDetails?.type && !!formik.errors.accountDetails?.type}
          errMessage={formik.touched.accountDetails?.type && formik.errors.accountDetails?.type}
        />

        <DocUploader
          label="Cancelled Cheque*"
          value={formik.values.accountDetails.cancelledCheque}
          onImageSelect={uri =>
            formik.setFieldValue('accountDetails.cancelledCheque', uri)
          }
          onBlur={formik.handleBlur('accountDetails.cancelledCheque')}
        />
      </ScrollView>

      <View style={{ padding: 8 }}>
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

export default BankDetail;

const styles = StyleSheet.create({});
