import {View, Text, ScrollView} from 'react-native';
import React from 'react';
import {useFormik} from 'formik';
import MainLayout from '../component/MainLayout';
import PaperInput from '../component/PaperInput';
import PaperButton from '../component/PaperButton';
import colors from '../component/colors';
import DocUploader from '../component/DocUploader';

const CreateLead = () => {
  const initialValues = {
    fname: '',
    lname: '',
    mobile: '',
    source: '',
    partner: '',
    lender: '',
    pan: {
      number: '',
      image: '',
    },
    aadhaar: {
      number: '',
      front: '',
      back: '',
    },
    cibil: '',
    loanAmount: '',
    status: '',
    regNo: '',
    paymentStatus: '',
    disbursedDate: '',
    rc: {
      number: '',
      image: '',
    },
  };

  const formik = useFormik({
    initialValues,
    onSubmit(values, formikHelpers) {
      console.log('Form Submitted', values);
    },
  });

  return (
    <MainLayout>
      {/* First Name */}
      <ScrollView style={{padding: 8}}>
        <PaperInput
          label="First Name"
          value={formik.values.fname}
          onChangeText={formik.handleChange('fname')}
        />

        {/* Last Name */}
        <PaperInput
          label="Last Name"
          value={formik.values.lname}
          onChangeText={formik.handleChange('lname')}
        />

        {/* Mobile */}
        <PaperInput
          label="Mobile"
          value={formik.values.mobile}
          onChangeText={formik.handleChange('mobile')}
          keyboardType="phone-pad"
        />

        {/* Source */}
        <PaperInput
          label="Source"
          value={formik.values.source}
          onChangeText={formik.handleChange('source')}
        />

        {/* Partner */}
        <PaperInput
          label="Partner"
          value={formik.values.partner}
          onChangeText={formik.handleChange('partner')}
        />

        {/* Lender */}
        <PaperInput
          label="Lender"
          value={formik.values.lender}
          onChangeText={formik.handleChange('lender')}
        />

        {/* PAN Number */}
        <PaperInput
          label="PAN Number"
          value={formik.values.pan.number}
          onChangeText={formik.handleChange('pan.number')}
        />
        <DocUploader
          label="Photo Upload"
          value={formik.values.pan.image}
          onImageSelect={uri => {}}
          onBlur={() => {}}
        />

        {/* Aadhaar Number */}
        <PaperInput
          label="Aadhaar Number"
          value={formik.values.aadhaar.number}
          onChangeText={formik.handleChange('aadhaar.number')}
        />

        {/* CIBIL Score */}
        <PaperInput
          label="CIBIL Score"
          value={formik.values.cibil}
          onChangeText={formik.handleChange('cibil')}
          keyboardType="numeric"
        />

        {/* Loan Amount */}
        <PaperInput
          label="Loan Amount"
          value={formik.values.loanAmount}
          onChangeText={formik.handleChange('loanAmount')}
          keyboardType="numeric"
        />

        {/* Status */}
        <PaperInput
          label="Status"
          value={formik.values.status}
          onChangeText={formik.handleChange('status')}
        />

        {/* Registration Number */}
        <PaperInput
          label="Registration Number"
          value={formik.values.regNo}
          onChangeText={formik.handleChange('regNo')}
        />

        {/* Payment Status */}
        <PaperInput
          label="Payment Status"
          value={formik.values.paymentStatus}
          onChangeText={formik.handleChange('paymentStatus')}
        />

        {/* Disbursed Date */}
        <PaperInput
          label="Disbursed Date"
          value={formik.values.disbursedDate}
          onChangeText={formik.handleChange('disbursedDate')}
        />
      </ScrollView>
      <View style={{padding: 8}}>
        <PaperButton
          onPress={formik.handleSubmit}
          variant="primary"
          color={colors.commonColor.primaryBackground}
          label="Search"
          textColor={colors.commonColor.secondaryBackground}
        />
      </View>
    </MainLayout>
  );
};

export default CreateLead;
