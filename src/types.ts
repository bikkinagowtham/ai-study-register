export type PageRoute = '/' | '/register' | '/result' | '/about' | '/files';

export const DEPARTMENTS = [
  'Computer Science & Engineering (CSE)',
  'Information Technology (IT)',
  'Artificial Intelligence & Data Science (AI & DS)',
  'Electronics & Communication Engineering (ECE)',
  'Electrical & Electronics Engineering (EEE)',
  'Mechanical Engineering (MECH)',
  'Civil Engineering (CIVIL)',
] as const;

export const YEARS_OF_STUDY = [
  '1st Year',
  '2nd Year',
  '3rd Year',
  '4th Year',
] as const;

export const GENDERS = [
  'Male',
  'Female',
  'Other',
  'Prefer not to say',
] as const;

export interface RegistrationFormData {
  fullName: string;
  rollNumber: string;
  email: string;
  department: string;
  yearOfStudy: string;
  gender: string;
  phone: string;
}

export interface StudentRecord extends RegistrationFormData {
  registrationId: string;
  submittedAt: string;
}

export type ValidationErrors = Partial<Record<keyof RegistrationFormData, string>>;

export const EMPTY_FORM: RegistrationFormData = {
  fullName: '',
  rollNumber: '',
  email: '',
  department: '',
  yearOfStudy: '',
  gender: '',
  phone: '',
};

/**
 * Mirrors validate_registration() in student_registration_system/app.py
 */
export function validateRegistration(form: RegistrationFormData): {
  cleaned: RegistrationFormData;
  errors: ValidationErrors;
} {
  const fullName = form.fullName.trim();
  const rollNumber = form.rollNumber.trim().toUpperCase();
  const email = form.email.trim();
  const department = form.department.trim();
  const yearOfStudy = form.yearOfStudy.trim();
  const gender = form.gender.trim();
  const phone = form.phone.trim();

  const errors: ValidationErrors = {};

  if (!fullName) {
    errors.fullName = 'Please enter your full name.';
  } else if (fullName.length < 2) {
    errors.fullName = 'Full name must be at least 2 characters long.';
  }

  if (!rollNumber) {
    errors.rollNumber = 'Roll number is required.';
  } else if (rollNumber.length < 3) {
    errors.rollNumber = 'Please enter a valid roll number.';
  }

  const emailPattern = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
  if (!email) {
    errors.email = 'Please enter your email address.';
  } else if (!emailPattern.test(email)) {
    errors.email = 'Please enter a valid email address (example: student@college.edu).';
  }

  if (!department || !(DEPARTMENTS as readonly string[]).includes(department)) {
    errors.department = 'Please select your department from the list.';
  }

  if (!yearOfStudy || !(YEARS_OF_STUDY as readonly string[]).includes(yearOfStudy)) {
    errors.yearOfStudy = 'Please select your current year of study.';
  }

  if (!gender || !(GENDERS as readonly string[]).includes(gender)) {
    errors.gender = 'Please select your gender.';
  }

  const cleanedPhone = phone.replace(/[\s-]/g, '');
  if (!phone) {
    errors.phone = 'Please enter your phone number.';
  } else if (!/^\d+$/.test(cleanedPhone)) {
    errors.phone = 'Phone number must contain digits only.';
  } else if (cleanedPhone.length !== 10) {
    errors.phone = 'Phone number must be exactly 10 digits long.';
  }

  return {
    cleaned: {
      fullName,
      rollNumber,
      email,
      department,
      yearOfStudy,
      gender,
      phone: /^\d+$/.test(cleanedPhone) ? cleanedPhone : phone,
    },
    errors,
  };
}
