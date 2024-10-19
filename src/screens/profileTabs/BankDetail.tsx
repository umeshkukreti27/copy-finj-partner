import {
  StyleSheet,
  Text,
  ToastAndroid,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useContext, useState} from 'react';
import MainLayout from '../../component/MainLayout';
import {ScrollView} from 'react-native-gesture-handler';
import colors from '../../component/colors';
import {useFormik} from 'formik';
import PaperInput from '../../component/PaperInput';
import PickerSelect from '../../component/PickerSelect';
import DocUploader from '../../component/DocUploader';
import PaperButton from '../../component/PaperButton';
import instance from '../../interceptor/interceptor';
import {bankList, END_POINTS, matchNames} from '../../constant/url';
import {RejectIcon, VerfiedIcon} from '../../component/icon';
import axios from 'axios';
import {BankDetailSchema} from '../../component/schema';
import {AuthContext} from '../../store/auth';

const BankDetail = () => {
  const {userData} = useContext(AuthContext);
  console.log('userData', userData);
  const initialValues = {
    accountDetails: {
      beneName: userData?.accountDetails?.beneName ?? '',
      accNumber: userData?.accountDetails?.accNumber ?? '',
      ifscCode: userData?.accountDetails?.ifscCode ?? '',
      type: userData?.accountDetails?.type ?? '',
      cancelledCheque: userData?.accountDetails?.cancelledCheque ?? '',
      accVerified: userData?.accountDetails?.accVerified ?? false,
      bankName: userData?.accountDetails?.bankName ?? '',
    },
  };

  const formik = useFormik({
    initialValues,
    validationSchema: BankDetailSchema,
    enableReinitialize: true,
    onSubmit: async (values, formikHelpers) => {
      try {
        const payload = {
          accountDetails: {
            beneName: values.accountDetails.beneName,
            accNumber: values.accountDetails.accNumber,
            ifscCode: values.accountDetails.ifscCode,
            type: values.accountDetails.type,
            cancelledCheque: values.accountDetails.cancelledCheque, // The image in Base64 format
            accVerified: true,
            bankName: values.accountDetails.bankName,
          },
        };
        console.log('payload:>>>', payload);
        const response = await instance.put('/update-user', payload); // Replace with the correct endpoint
        console.log('API response:', response.data);

        if (response.status === 200) {
          ToastAndroid.show(
            'Bank details updated successfully',
            ToastAndroid.LONG,
          );
        }
      } catch (error) {
        console.error('Error updating bank details:', error);
        ToastAndroid.show(
          'Failed to update bank details. Please try again.',
          ToastAndroid.LONG,
        );
      }
    },
  });

  const [verified, setVerified] = useState<boolean>(
    formik.values.accountDetails.accVerified,
  );

  async function verifyAccount() {
    const hostUrl = 'https://a1finj.tractorfirst.com/api';
    const endPoint = END_POINTS.VERIFY_ACCOUNT;
    const url = hostUrl + endPoint;

    // Check if required fields are present
    const {accNumber, ifscCode, beneName, bankName} =
      formik.values.accountDetails;
    if (!accNumber || !ifscCode || !beneName) {
      ToastAndroid.show(
        'Please provide Name, Account number, and IFSC code.',
        ToastAndroid.LONG,
      );
      return; // Exit if validation fails
    }

    try {
      const response = await axios.post(
        url,
        JSON.stringify({
          account_number: accNumber,
          ifsc_code: ifscCode,
        }),
        {
          headers: {
            'Content-Type': 'application/json',
            'x-api-key':
              '6arXZMrHEWGWslD1R8z5VsghgvPakv998qgTsbtCS5Jupi950bFhcMf8qU1w011kKU0zRgCBOUwZ8DZYSIEZAQTNrGHWWwPRm6oK5o6Q3oDPOxuyzPku1bJQsmaJjY9h',
          },
        },
      );

      const data = response?.data;
      // console.log('data', JSON.stringify(response, null, 2));

      if (data) {
        if (data?.active === 'yes' && matchNames(data?.beneName, beneName)) {
          ToastAndroid.show(
            'Account verified successfully!',
            ToastAndroid.LONG,
          );
          setVerified(true);
          formik.setFieldValue('acc_verified', 'true');
        } else if (data?.active === 'no') {
          ToastAndroid.show(
            `Verification failed: ${data?.result?.reason}`,
            ToastAndroid.LONG,
          );
        } else {
          ToastAndroid.show(
            `Name does not match! ${data?.beneName}`,
            ToastAndroid.LONG,
          );
        }
      } else if (data?.error) {
        ToastAndroid.show(`Error: ${data?.error?.message}`, ToastAndroid.LONG);
      } else if (data?.message) {
        ToastAndroid.show(`Error: ${data?.message}`, ToastAndroid.LONG);
      } else {
        ToastAndroid.show(
          'An unexpected error occurred during account verification.',
          ToastAndroid.LONG,
        );
      }
    } catch (error) {
      console.error('Error during verification', error);
      const message = 'Something went wrong!!!';
      ToastAndroid.show(message, ToastAndroid.LONG);
    }
  }

  return (
    <MainLayout>
      <ScrollView style={{padding: 8}}>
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

        <PaperInput
          label="Beneficiary Name*"
          value={formik.values.accountDetails.beneName}
          onChangeText={formik.handleChange('accountDetails.beneName')}
          onBlur={formik.handleBlur('accountDetails.beneName')}
          error={
            formik.touched.accountDetails?.beneName &&
            !!formik.errors.accountDetails?.beneName
          }
          errMessage={(
            formik.touched.accountDetails?.beneName &&
            formik.errors.accountDetails?.beneName
          )?.toString()}
          disabled={verified}
        />

        <PaperInput
          label="A/C No.*"
          value={formik.values.accountDetails.accNumber}
          onChangeText={formik.handleChange('accountDetails.accNumber')}
          onBlur={formik.handleBlur('accountDetails.accNumber')}
          error={
            formik.touched.accountDetails?.accNumber &&
            !!formik.errors.accountDetails?.accNumber
          }
          errMessage={(
            formik.touched.accountDetails?.accNumber &&
            formik.errors.accountDetails?.accNumber
          )?.toString()}
          keyboardType="phone-pad"
          disabled={verified}
        />

        <PaperInput
          label="IFSC Code*"
          value={formik.values.accountDetails.ifscCode}
          onChangeText={formik.handleChange('accountDetails.ifscCode')}
          onBlur={formik.handleBlur('accountDetails.ifscCode')}
          error={
            formik.touched.accountDetails?.ifscCode &&
            !!formik.errors.accountDetails?.ifscCode
          }
          errMessage={(
            formik.touched.accountDetails?.ifscCode &&
            formik.errors.accountDetails?.ifscCode
          )?.toString()}
          disabled={verified}
        />

        <TouchableOpacity
          disabled={verified}
          onPress={() => verifyAccount()}
          style={{
            justifyContent: 'flex-end',
            flexDirection: 'row',
            alignItems: 'center',
            opacity: verified ? 0.5 : 1,
          }}>
          {verified ? <VerfiedIcon /> : <RejectIcon />}
          <Text style={{color: colors.commonColor.blue}} disabled={verified}>
            Verify Account
          </Text>
        </TouchableOpacity>

        <PickerSelect
          items={bankList}
          onValueChange={value => {
            formik.setFieldValue('accountDetails.bankName', value.value);
          }}
          onBlur={() => {
            formik.setFieldTouched('accountDetails.bankName', false);
          }}
          placeholder="Select Bank"
          value={formik.values.accountDetails.bankName}
          isSearchable={true}
          error={
            formik.touched.accountDetails?.bankName &&
            !!formik.errors.accountDetails?.bankName
          }
          errMessage={(
            formik.touched.accountDetails?.bankName &&
            formik.errors.accountDetails?.bankName
          )?.toString()}
          disable={!!userData?.accountDetails?.bankName}
        />

        <PickerSelect
          items={[
            {label: 'Savings Account', value: 'Savings Account'},
            {label: 'Current Account', value: 'current Account'},
            {label: 'Business Account', value: 'Business Account'},
            {label: 'Joint Account', value: 'Joint Account'},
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
          error={
            formik.touched.accountDetails?.type &&
            !!formik.errors.accountDetails?.type
          }
          errMessage={(
            formik.touched.accountDetails?.type &&
            formik.errors.accountDetails?.type
          )?.toString()}
          disable={!!userData?.accountDetails?.type}
        />

        <DocUploader
          label="Cancelled Cheque*"
          value={formik.values.accountDetails.cancelledCheque}
          onImageSelect={uri =>
            formik.setFieldValue('accountDetails.cancelledCheque', uri)
          }
          onBlur={formik.handleBlur('accountDetails.cancelledCheque')}
          error={
            formik.touched.accountDetails?.cancelledCheque &&
            !!formik.errors.accountDetails?.cancelledCheque
          }
          errMessage={(
            formik.touched.accountDetails?.cancelledCheque &&
            formik.errors.accountDetails?.cancelledCheque
          )?.toString()}
          disable={!!userData?.accountDetails?.cancelledCheque}
        />
      </ScrollView>

      <View style={{padding: 8}}>
        <PaperButton
          onPress={
            verified
              ? formik.handleSubmit
              : () =>
                  ToastAndroid.show(
                    'Please Verify Account Number',
                    ToastAndroid.LONG,
                  )
          }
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
