// Import necessary libraries and components
import {View, Text, ScrollView, TouchableOpacity} from 'react-native';
import React, {useState} from 'react';
import {useFormik} from 'formik';
import MainLayout from '../component/MainLayout';
import PaperInput from '../component/PaperInput';
import PaperButton from '../component/PaperButton';
import colors from '../component/colors';
import DocUploader from '../component/DocUploader';
import PickerSelect from '../component/PickerSelect';
import Spacer from '../component/Spacer';
import {CreateLeadSchema} from '../component/schema';
import PaperRadioButtons from '../component/PaperRadioButtons';
import LendersTable from '../component/lendersTable';
import {createLead} from '../api/api';

const CreateLead = () => {
  // Define initial values for the form
  const initialValues = {
    fname: '',
    lname: '',
    mobile: '',
    cibil: '',
    pan: {
      number: '',
      image: '',
    },
    aadhaar: {
      number: '',
      front: '',
      back: '',
    },
    loanAmount: '',
    regNo: '',
    lender: '',
  };

  // Initialize Formik with initial values, validation schema, and onSubmit function
  const formik = useFormik({
    initialValues,
    validationSchema: CreateLeadSchema,
    enableReinitialize: true,
    onSubmit(values, formikHelpers) {
      createLead(values);
    },
  });

  const [isFirstSelected, setIsFirstSelected] = useState<boolean>(false);
  const [isSecSelected, setIsSecSelected] = useState<boolean>(false);

  return (
    <MainLayout>
      {/* Form Fields with validation */}
      <ScrollView style={{padding: 8}}>
        <View style={{flexDirection: 'row', gap: 6}}>
          <TouchableOpacity
            style={{
              backgroundColor: 'white',
              paddingVertical: 5,
              paddingHorizontal: 10,
              borderRadius: 20,
              borderColor: isFirstSelected
                ? colors.commonColor.blue
                : colors.commonColor.commonBlack,
              borderWidth: 1,
            }}
            onPress={() => {
              setIsFirstSelected(true);
              setIsSecSelected(false);
              formik.setFieldValue('leadType', "I'll do it by myself");
            }}>
            <Text
              style={{
                color: isFirstSelected
                  ? colors.commonColor.blue
                  : colors.commonColor.commonBlack,
              }}>
              I'll do it by myself
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={{
              backgroundColor: 'white',
              paddingVertical: 5,
              paddingHorizontal: 10,
              borderRadius: 20,
              borderColor: isSecSelected
                ? colors.commonColor.blue
                : colors.commonColor.commonBlack,
              borderWidth: 1,
            }}
            onPress={() => {
              setIsSecSelected(true);
              setIsFirstSelected(false);
              formik.setFieldValue('leadType', "  I'll assign it to finj");
            }}>
            <Text
              style={{
                color: isSecSelected
                  ? colors.commonColor.blue
                  : colors.commonColor.commonBlack,
              }}>
              I'll assign it to finj
            </Text>
          </TouchableOpacity>
        </View>
        <PaperInput
          label="First Name"
          value={formik.values.fname}
          onChangeText={formik.handleChange('fname')}
          onBlur={formik.handleBlur('fname')}
          error={formik.touched.fname && !!formik.errors.fname}
          errMessage={(formik.touched.fname && formik.errors.fname)?.toString()}
        />

        <PaperInput
          label="Last Name"
          value={formik.values.lname}
          onChangeText={formik.handleChange('lname')}
          onBlur={formik.handleBlur('lname')}
          error={formik.touched.lname && !!formik.errors.lname}
          errMessage={(formik.touched.lname && formik.errors.lname)?.toString()}
        />

        <PaperInput
          label="Mobile"
          value={formik.values.mobile}
          onChangeText={formik.handleChange('mobile')}
          onBlur={formik.handleBlur('mobile')}
          keyboardType="phone-pad"
          error={formik.touched.mobile && !!formik.errors.mobile}
          errMessage={(
            formik.touched.mobile && formik.errors.mobile
          )?.toString()}
        />

        {/* PAN Section */}
        <PaperInput
          label="PAN Number"
          value={formik.values.pan.number}
          onChangeText={formik.handleChange('pan.number')}
          onBlur={formik.handleBlur('pan.number')}
          error={formik.touched.pan?.number && !!formik.errors.pan?.number}
          errMessage={(
            formik.touched.pan?.number && formik.errors.pan?.number
          )?.toString()}
        />

        <DocUploader
          label="Upload Pan Image*"
          value={formik.values.pan.image}
          onImageSelect={uri => formik.setFieldValue('pan.image', uri)}
          onBlur={formik.handleBlur('pan.image')}
        />
        <PaperInput
          label="Cibil Number"
          value={formik.values.cibil}
          onChangeText={formik.handleChange('cibil')}
          onBlur={formik.handleBlur('cibil')}
          error={
            formik.touched.aadhaar?.number && !!formik.errors.aadhaar?.number
          }
          errMessage={(
            formik.touched.aadhaar?.number && formik.errors.aadhaar?.number
          )?.toString()}
        />

        {/* Aadhaar Section */}
        <PaperInput
          label="Aadhaar Number"
          value={formik.values.aadhaar.number}
          onChangeText={formik.handleChange('aadhaar.number')}
          onBlur={formik.handleBlur('aadhaar.number')}
          error={
            formik.touched.aadhaar?.number && !!formik.errors.aadhaar?.number
          }
          errMessage={(
            formik.touched.aadhaar?.number && formik.errors.aadhaar?.number
          )?.toString()}
        />

        <DocUploader
          label="Upload Front Aadhar*"
          value={formik.values.aadhaar.front}
          onImageSelect={uri => formik.setFieldValue('aadhaar.front', uri)}
          onBlur={formik.handleBlur('aadhaar.front')}
          error={
            formik.touched.aadhaar?.front && !!formik.errors.aadhaar?.front
          }
          errMessage={(
            formik.touched.aadhaar?.front && formik.errors.aadhaar?.front
          )?.toString()}
        />

        <DocUploader
          label="Upload Back Aadhar*"
          value={formik.values.aadhaar.back}
          onImageSelect={uri => formik.setFieldValue('aadhaar.back', uri)}
          onBlur={formik.handleBlur('aadhaar.back')}
          error={formik.touched.aadhaar?.back && !!formik.errors.aadhaar?.back}
          errMessage={(
            formik.touched.aadhaar?.back && formik.errors.aadhaar?.back
          )?.toString()}
        />

        <PaperInput
          label="Loan Amount"
          value={formik.values.loanAmount}
          onChangeText={formik.handleChange('loanAmount')}
          onBlur={formik.handleBlur('loanAmount')}
          keyboardType="numeric"
          error={formik.touched.loanAmount && !!formik.errors.loanAmount}
          errMessage={(
            formik.touched.loanAmount && formik.errors.loanAmount
          )?.toString()}
        />

        <PaperInput
          label="Registration Number"
          value={formik.values.regNo}
          onChangeText={formik.handleChange('regNo')}
          onBlur={formik.handleBlur('regNo')}
          error={formik.touched.regNo && !!formik.errors.regNo}
          errMessage={(formik.touched.regNo && formik.errors.regNo)?.toString()}
        />

        {isFirstSelected && (
          <View>
            <PickerSelect
              items={[]}
              onValueChange={value => {
                formik.setFieldValue('lender', value.value);
              }}
              onBlur={() => {
                formik.setFieldTouched('lender');
              }}
              placeholder="Select Lender"
              value={formik.values.lender}
              isSearchable={true}
              error={formik.touched.lender && !!formik.errors.lender}
              errMessage={(
                formik.touched.lender && formik.errors.lender
              )?.toString()}
            />
            {/* <LendersTable /> */}
          </View>
        )}

        <Spacer size={16} />
      </ScrollView>

      {/* Submit Button */}
      <View style={{padding: 8}}>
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

export default CreateLead;
