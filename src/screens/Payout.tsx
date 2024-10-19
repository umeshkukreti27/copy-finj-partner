import {StyleSheet, Text, View, ScrollView, Alert} from 'react-native';
import React from 'react';
import MainLayout from '../component/MainLayout';
import colors from '../component/colors';
import {useFormik} from 'formik';
import PaperInput from '../component/PaperInput';
import {Picker} from '@react-native-picker/picker';
import Spacer from '../component/Spacer';
import PaperButton from '../component/PaperButton';
import axios from 'axios';
import instance from '../interceptor/interceptor';
import {useNavigation} from '@react-navigation/native';
import PickerSelect from '../component/PickerSelect';

const Payout = () => {
  const initialValues = {
    loanAmount: '',
    productType: '',
    noOfFiles: '',
  };

  const navigation = useNavigation();
  const formik = useFormik({
    initialValues,
    onSubmit(values) {
      console.log('Form Values:', values);
      // Call the API with the form values
      fetchPayout();
    },
  });
  // API call handler
  const fetchPayout = async () => {
    console.log(formik.values);
    try {
      console.log(
        `/get-payout?vehicleType=${formik?.values?.productType}&noOfFiles=${formik?.values.noOfFiles}`,
      );
      const response = await instance.get(
        `/get-payout?vehicleType=${formik?.values?.productType}&noOfFiles=${formik?.values.noOfFiles}`,
      );

      console.log('API Response:', response?.data?.data);
      const payoutData = response?.data?.data;

      // Navigate to the BankCard screen and pass the payout data and loanAmount
      if (payoutData && payoutData.length > 0) {
        navigation.navigate('BankCard', {
          payoutData,
          loanAmount: formik?.values?.loanAmount,
        }); // Pass loanAmount here
      } else {
        Alert.alert(
          'No Data',
          'No payout data found for the selected criteria.',
        );
      }
    } catch (error) {
      console.error('API Error:', error);
      Alert.alert('Error', 'Something went wrong. Please try again.');
    }
  };

  return (
    <MainLayout>
      <View style={styles.headerContainer}>
        <Text style={styles.mainTitle}>Easily Calculate</Text>
        <Text style={styles.subTitle}>Your Payout Amount</Text>
      </View>

      <ScrollView
        style={styles.formContainer}
        contentContainerStyle={{paddingBottom: 100}}>
        {/* Info Cards */}
        <View style={styles.infoContainer}>
          <View style={styles.infoCard}>
            <Text style={styles.infoText}>
              Estimate your Payout in one simple step
            </Text>
          </View>
          <View style={[styles.infoCard, {backgroundColor: '#ebfaeb'}]}>
            <Text style={styles.infoText}>
              Analyse the bank which helps you earn the most
            </Text>
          </View>
          <View style={[styles.infoCard, {backgroundColor: '#f7eceb'}]}>
            <Text style={styles.infoText}>
              Know your exact payout percentage & scheme for each bank
            </Text>
          </View>
        </View>

        {/* Form Inputs */}
        <PaperInput
          label="Loan Amount*"
          value={formik.values.loanAmount}
          onChangeText={formik.handleChange('loanAmount')}
          onBlur={formik.handleBlur('loanAmount')}
          keyboardType="numeric" // Ensure keyboard is numeric
          error={formik.touched.loanAmount && !!formik.errors.loanAmount}
          errMessage={
            formik.touched.loanAmount && formik.errors.loanAmount?.toString()
          }
        />

        {/* Dropdown for Product Type */}
        <View style={styles.pickerContainer}>
          <Text style={styles.pickerLabel}>Product Type*</Text>
          <PickerSelect
            items={[
              {label: 'Select Product Type', value: ''},
              {label: 'Truck', value: 'Truck'},
              {label: 'Car', value: 'Car'},
              {label: 'Tractor', value: 'Tractor'},
            ]}
            onValueChange={value => {
              formik.setFieldValue('productType', value.value);
            }}
            onBlur={() => {
              formik.setFieldTouched('productType');
            }}
            placeholder="Select Product Type*"
            value={formik.values.productType}
            isSearchable={true}
            error={formik.touched.productType && !!formik.errors.productType}
            errMessage={(
              formik.touched.productType && formik.errors.productType
            )?.toString()}
          />
        </View>

        {/* Dropdown for No of Files */}
        <View style={styles.pickerContainer}>
          <Text style={styles.pickerLabel}>No of Files*</Text>
          <PickerSelect
            items={[
              {label: '1 to 2', value: '1 to 2'},
              {label: '2 to 4', value: '2 to 4'},
              {label: '4+', value: '4 and more'},
            ]}
            onValueChange={value => {
              formik.setFieldValue('noOfFiles', value.value);
            }}
            onBlur={() => {
              formik.setFieldTouched('noOfFiles');
            }}
            placeholder="Select Files"
            value={formik.values.noOfFiles}
            isSearchable={true}
            error={formik.touched.noOfFiles && !!formik.errors.noOfFiles}
            errMessage={(
              formik.touched.noOfFiles && formik.errors.noOfFiles
            )?.toString()}
          />
        </View>

        {/* Spacer for Layout */}
        <Spacer size={30} />
      </ScrollView>

      {/* Submit Button */}
      <View style={styles.submitButtonContainer}>
        <PaperButton
          onPress={formik.handleSubmit}
          variant="primary"
          color={colors.commonColor.primaryBackground}
          label="Submit"
          textColor={colors.commonColor.secondaryBackground}
        />
      </View>
    </MainLayout>
  );
};

export default Payout;

const styles = StyleSheet.create({
  headerContainer: {
    justifyContent: 'center',
    alignSelf: 'center',
    marginTop: 10,
  },
  mainTitle: {
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 18,
    color: colors.commonColor.commonBlack,
  },
  subTitle: {
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 18,
    color: colors.commonColor.blue,
  },
  infoContainer: {
    padding: 16,
  },
  infoCard: {
    backgroundColor: '#F2F2F2',
    padding: 16,
    borderRadius: 20,
    marginBottom: 10,
  },
  infoText: {
    fontSize: 12,
    textAlign: 'center',
  },
  formContainer: {
    flex: 1,
    padding: 16,
  },
  pickerContainer: {
    marginVertical: 10,
  },
  pickerLabel: {
    fontSize: 16,
    marginBottom: 5,
    color: colors.commonColor.commonBlack,
  },
  errorText: {
    color: 'red',
    fontSize: 12,
  },
  submitButtonContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 16,
    backgroundColor: 'white',
  },
});
