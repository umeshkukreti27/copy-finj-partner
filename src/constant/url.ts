export const END_POINTS = {
  LOGIN: '/login',
  OTP: '/otp-verification',
  CREATE_LEAD: '/create-lead',
  GET_PARTNER: '/get-lenders',
  UPDATE_USER: '/verify-pan',
  VERIFY_ACCOUNT: '/service/verify-account',
};

export const professionOptions = [
  {label: 'Software Engineer', value: 'software_engineer'},
  {label: 'Doctor', value: 'doctor'},
  {label: 'Teacher', value: 'teacher'},
  {label: 'Lawyer', value: 'lawyer'},
  {label: 'Businessman', value: 'businessman'},
  {label: 'Farmer', value: 'farmer'},
  {label: 'Driver', value: 'driver'},
];

export const bankList = [
  {label: 'Bank of America', value: 'bank_of_america'},
  {label: 'Chase Bank', value: 'chase_bank'},
  {label: 'Wells Fargo', value: 'wells_fargo'},
  {label: 'Citibank', value: 'citibank'},
];

export const proprietorship = [
  {label: 'proprietorship', value: 'proprietorship'},
];

export function normalizeName(name: string) {
  // Remove honorifics
  let normalized = name.toLowerCase();
  // Remove honorifics mrs (anywhere in the string)
  normalized = normalized.replace(/\b(mrs)\.?\s*/g, '');
  // Remove honorifics mr (anywhere in the string)
  normalized = normalized.replace(/\b(mr)\.?\s*/g, '');
  // Remove honorifics M/S (anywhere in the string)
  normalized = normalized.replace(/\b[mM][\/s]?s?\b/g, '');

  // Remove spaces
  normalized = normalized.replace(/\s+/g, '');

  return normalized;
}

export function matchNames(name1: string, name2: string) {
  // Normalize both names
  const normalized1 = normalizeName(name1);
  const normalized2 = normalizeName(name2);
  console.log('name', normalized1, normalized2);

  // Compare normalized names
  return normalized1 === normalized2;
}
