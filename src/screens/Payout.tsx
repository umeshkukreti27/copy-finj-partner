import { StyleSheet, Text, View, ScrollView, Alert } from 'react-native';
import React from 'react';
import MainLayout from '../component/MainLayout';
import colors from '../component/colors';
import { useFormik } from 'formik';
import PaperInput from '../component/PaperInput';
import { Picker } from '@react-native-picker/picker';
import Spacer from '../component/Spacer';
import PaperButton from '../component/PaperButton';
import axios from 'axios';
import instance from '../interceptor/interceptor';
import { useNavigation } from '@react-navigation/native';

const Payout = () => {
  const initialValues = {
    loanAmount: '',
    productType: '',
    noOfFiles: '',
  };

  const navigation = useNavigation();

  // API call handler
  const fetchPayout = async (values) => {
    try {
      const response = await instance.get(
        `/get-payout?vehicleType=${values.productType}&noOfFiles=${values.noOfFiles}`
      );
  
      console.log('API Response:', response?.data?.data);
      const payoutData = response?.data?.data;
  
      // Navigate to the BankCard screen and pass the payout data and loanAmount
      if (payoutData && payoutData.length > 0) {
        navigation.navigate('BankCard', { payoutData, loanAmount: values.loanAmount }); // Pass loanAmount here
      } else {
        Alert.alert('No Data', 'No payout data found for the selected criteria.');
      }
    } catch (error) {
      console.error('API Error:', error);
      Alert.alert('Error', 'Something went wrong. Please try again.');
    }
  };
  
  const formik = useFormik({
    initialValues,
    onSubmit(values) {
      console.log('Form Values:', values);
      // Call the API with the form values
      fetchPayout(values);
    },
    validate: values => {
      const errors = {};
      if (!values.loanAmount) {
        errors.loanAmount = 'Loan Amount is required';
      } else if (isNaN(values.loanAmount)) {
        errors.loanAmount = 'Loan Amount must be a number';
      }
      if (!values.productType) {
        errors.productType = 'Product Type is required';
      }
      if (!values.noOfFiles) {
        errors.noOfFiles = 'No of Files is required';
      }
      return errors;
    },
  });

  return (
    <MainLayout>
      <View style={styles.headerContainer}>
        <Text style={styles.mainTitle}>Easily Calculate</Text>
        <Text style={styles.subTitle}>Your Payout Amount</Text>
      </View>

      <ScrollView style={styles.formContainer} contentContainerStyle={{ paddingBottom: 100 }}>
        {/* Info Cards */}
        <View style={styles.infoContainer}>
          <View style={styles.infoCard}>
            <Text style={styles.infoText}>Estimate your Payout in one simple step</Text>
          </View>
          <View style={[styles.infoCard, { backgroundColor: '#ebfaeb' }]}>
            <Text style={styles.infoText}>Analyse the bank which helps you earn the most</Text>
          </View>
          <View style={[styles.infoCard, { backgroundColor: '#f7eceb' }]}>
            <Text style={styles.infoText}>Know your exact payout percentage & scheme for each bank</Text>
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
          errMessage={formik.touched.loanAmount && formik.errors.loanAmount?.toString()}
        />

        {/* Dropdown for Product Type */}
        <View style={styles.pickerContainer}>
          <Text style={styles.pickerLabel}>Product Type*</Text>
          <Picker
            selectedValue={formik.values.productType}
            onValueChange={(itemValue) => formik.setFieldValue('productType', itemValue)}
          >
            <Picker.Item label="Select Product Type" value="" />
            <Picker.Item label="Truck" value="Truck" />
            <Picker.Item label="Car" value="Car" />
            <Picker.Item label="Tractor" value="Tractor" />
          </Picker>
          {formik.touched.productType && formik.errors.productType ? (
            <Text style={styles.errorText}>{formik.errors.productType}</Text>
          ) : null}
        </View>

        {/* Dropdown for No of Files */}
        <View style={styles.pickerContainer}>
          <Text style={styles.pickerLabel}>No of Files*</Text>
          <Picker
            selectedValue={formik.values.noOfFiles}
            onValueChange={(itemValue) => formik.setFieldValue('noOfFiles', itemValue)}
          >
            <Picker.Item label="Select No of Files" value="" />
            <Picker.Item label="1 to 2" value="1 to 2" />
            <Picker.Item label="2 to 4" value="2 to 4" />
            <Picker.Item label="4+" value="4+" />
          </Picker>
          {formik.touched.noOfFiles && formik.errors.noOfFiles ? (
            <Text style={styles.errorText}>{formik.errors.noOfFiles}</Text>
          ) : null}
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
