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
  company: Yup.object()
    .shape({
      type: Yup.string().required('Company type is required'),
      spocDetails: Yup.object().shape({
        mobile: Yup.string()
          .required('SPOC Mobile is required')
          .matches(/^\d{10}$/, 'Mobile number must be 10 digits'),
        email: Yup.string()
          .email('Invalid email format')
          .required('SPOC Email is required'),
        designation: Yup.string().required('Designation is required'),
      }),
    })
    .required()
    .when('type', {
      is: 'Company',
      otherwise: schema => schema.notRequired(),
    }),
});

export const OnboardingSchema = Yup.object().shape({
  panNumber: Yup.string()
    .matches(panRegex, 'Invalid PAN Number')
    .required('PAN number is required'),
  panCardImage: Yup.string().required('PAN card image is required'),
});
