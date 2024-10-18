import {View, Text} from 'react-native';
import React from 'react';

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
  return (
    <View>
      <Text>CreateLead</Text>
    </View>
  );
};

export default CreateLead;
