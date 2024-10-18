import * as Yup from 'yup';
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
  lender: Yup.string()
    .required('Lender is required')
    .when('leadType', {
      is: "I'll do it by myself",
      otherwise: schema => schema.notRequired(),
    }),
});
