import * as Yup from 'yup';

const panRegex = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/; // Regular expression for Indian PAN card format

export const CreateLeadSchema = Yup.object().shape({
  fname: Yup.string().required('First Name is required'),
  lname: Yup.string().required('Last Name is required'),
  mobile: Yup.string()
    .matches(/^\d{10}$/, 'Mobile number must be 10 digits')
    .required('Mobile is required'),
  pan: Yup.object().shape({
    number: Yup.string().required('PAN number is required'),
    image: Yup.string().required('PAN image is required'),
  }),
  aadhaar: Yup.object().shape({
    number: Yup.string().required('Aadhaar number is required'),
    front: Yup.string().required('Front Aadhaar image is required'),
    back: Yup.string().required('Back Aadhaar image is required'),
  }),
  loanAmount: Yup.number()
    .required('Loan Amount is required')
    .typeError('Loan Amount must be a number'),
  regNo: Yup.string().required('Registration Number is required'),
  leadType: Yup.string(),
  vehicleType: Yup.object().shape({
    label: Yup.string().required('Vehicle type label is required'),
    value: Yup.string().required('Vehicle type value is required'),
  }),
  lender: Yup.object()
    .shape({
      label: Yup.string(),
      value: Yup.string(),
    })
    .when('leadType', {
      is: "I'll do it by myself",
      then: schema => schema.required('Lender is required'),
      otherwise: schema => schema.notRequired(),
    }),
});

export const UserProfileSchema = Yup.object({
  type: Yup.string().required('Type is required'),
  spoc: Yup?.string()
    .required('Company SPOC is Required')
    .required()
    .when('type', {
      is: 'Company',
      otherwise: schema => schema.notRequired(),
    }),
  email: Yup.string()
    .email('Invalid email format')
    .required('Email is required'),
  profession: Yup.string().required('Profession is Required'),
  pincode: Yup.string()
    .required('Pincode is required')
    .matches(/^\d{6}$/, 'Pincode must be 6 digits'),
  // company: Yup.object()
  //   .shape({
  //     type: Yup.string().required('Company type is required'),
  //     spocDetails: Yup.object().shape({
  //       mobile: Yup.string()
  //         .required('SPOC Mobile is required')
  //         .matches(/^\d{10}$/, 'Mobile number must be 10 digits'),
  //       email: Yup.string()
  //         .email('Invalid email format')
  //         .required('SPOC Email is required'),
  //       designation: Yup.string().required('Designation is required'),
  //     }),
  //   })
  //   .required()
  //   .when('type', {
  //     is: 'ompany',
  //     otherwise: schema => schema.notRequired(),
  //   }),
});

export const OnboardingSchema = Yup.object().shape({
  panNumber: Yup.string()
    .matches(panRegex, 'Invalid PAN Number')
    .required('PAN number is required'),
  panCardImage: Yup.string().required('PAN card image is required'),
});

export const BankDetailSchema = Yup.object().shape({
  accountDetails: Yup.object().shape({
    beneName: Yup.string()
      .required('Beneficiary name is required')
      .min(2, 'Beneficiary name must be at least 2 characters')
      .max(50, 'Beneficiary name cannot be longer than 50 characters'),
    accNumber: Yup.string()
      .required('Account number is required')
      .matches(/^\d+$/, 'Account number must be numeric')
      .min(9, 'Account number must be at least 9 digits')
      .max(18, 'Account number cannot be longer than 18 digits'),
    ifscCode: Yup.string()
      .required('IFSC code is required')
      .matches(/^[A-Z]{4}0[A-Z0-9]{6}$/, 'Enter a valid IFSC code'),

    cancelledCheque: Yup.string().required(
      'Cancelled cheque image is required',
    ),
    bankName: Yup.string()
      .required('Bank name is required')
      .min(2, 'Bank name must be at least 2 characters')
      .max(50, 'Bank name cannot be longer than 50 characters'),
  }),
});

export const KYCSchema = Yup.object().shape({
  panNumber: Yup.string().required('PAN Number is required'),
  panCardImage: Yup.mixed().required('PAN Card Image is required'),

  aadharNumber: Yup.string().required('Aadhaar Number is required'),

  aadharFrontImage: Yup.mixed().required('Aadhaar Front Image is required'),

  aadharBackImage: Yup.mixed().required('Aadhaar Back Image is required'),
});
export const CompanySchema = Yup.object().shape({
  company: Yup.object().shape({
    type: Yup.string().required('Company Type is required'),

    spocDetails: Yup.object().shape({
      spoc: Yup.string().required('SPOC Name is required'),

      mobile: Yup.string()
        .required('SPOC Mobile is required')
        .matches(/^[0-9]{10}$/, 'SPOC Mobile must be 10 digits'), // Example: validates a 10-digit mobile number

      email: Yup.string()
        .required('SPOC Email is required')
        .email('Invalid email format'), // Validates that the email is in the correct format

      designation: Yup.string().required('SPOC Designation is required'),
    }),
  }),
});

export const BasicDetailSchema = Yup.object().shape({
  email: Yup.string()
    .required('Email is required')
    .email('Invalid email format'),

  profession: Yup.object().shape({
    label: Yup.string().required('Profession label is required'),
    value: Yup.string().required('Profession value is required'),
  }),

  pincode: Yup.string()
    .required('Pincode is required')
    .matches(/^[0-9]{6}$/, 'Pincode must be 6 digits'), // Example: validates a 6-digit pincode

  referralCode: Yup.string().optional(), // Optional, can be included or left empty
});
