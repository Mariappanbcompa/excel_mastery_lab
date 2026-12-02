export const DEFAULT_COURSE_DURATION_DAYS = 90;

export function normalizeUsername(username = '') {
  return String(username).trim().toLowerCase();
}

export function validateEmail(email = '') {
  const trimmed = String(email).trim();
  if (!trimmed) return 'Email address is required.';
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!re.test(trimmed)) return 'Please enter a valid email address.';
  return null;
}

export function validateUsername(username = '') {
  const trimmed = String(username).trim();
  if (!trimmed) return 'Username is required.';
  if (trimmed.length < 3 || trimmed.length > 24) {
    return 'Username must be between 3 and 24 characters.';
  }
  if (!/^[a-zA-Z0-9._-]+$/.test(trimmed)) {
    return 'Username may only contain letters, numbers, dots, underscores, and hyphens.';
  }
  return null;
}

export function validateMobile(mobile = '') {
  const trimmed = String(mobile).trim();
  if (!trimmed) return 'Mobile number is required.';
  const digits = trimmed.replace(/[\s\-().+]/g, '');
  if (!/^\d{10,15}$/.test(digits)) {
    return 'Please enter a valid mobile number (10 to 15 digits, optional country code).';
  }
  return null;
}

export function calculateAge(dobString, referenceDate = new Date()) {
  if (!dobString) return null;
  const dob = new Date(`${dobString}T00:00:00`);
  if (Number.isNaN(dob.getTime())) return null;
  let age = referenceDate.getFullYear() - dob.getFullYear();
  const monthDiff = referenceDate.getMonth() - dob.getMonth();
  if (monthDiff < 0 || (monthDiff === 0 && referenceDate.getDate() < dob.getDate())) {
    age -= 1;
  }
  return age;
}

export function validateDateOfBirth(dobString = '', { minAge = 5, maxAge = 110, label = 'Date of birth' } = {}) {
  if (!dobString) return `${label} is required.`;
  const dob = new Date(`${dobString}T00:00:00`);
  if (Number.isNaN(dob.getTime())) return `Please enter a valid ${label.toLowerCase()}.`;
  const today = new Date();
  if (dob > today) return `${label} cannot be in the future.`;
  const age = calculateAge(dobString, today);
  if (age === null || age < minAge || age > maxAge) {
    return `${label} must correspond to an age between ${minAge} and ${maxAge} years.`;
  }
  return null;
}

export function validatePasswordStrength(password = '') {
  if (!password) return 'Password is required.';
  if (password.length < 8) return 'Password must be at least 8 characters long.';
  if (!/[A-Z]/.test(password)) return 'Password must include at least one uppercase letter.';
  if (!/[a-z]/.test(password)) return 'Password must include at least one lowercase letter.';
  if (!/\d/.test(password)) return 'Password must include at least one number.';
  if (!/[^A-Za-z0-9]/.test(password)) return 'Password must include at least one special character.';
  return null;
}

export function validateRegistrationForm(form, authMode = 'password') {
  const errors = {};

  if (!String(form.fullName || '').trim()) {
    errors.fullName = 'Full name is required.';
  } else if (String(form.fullName).trim().length < 2) {
    errors.fullName = 'Full name must be at least 2 characters.';
  }

  const dobErr = validateDateOfBirth(form.dateOfBirth, {
    minAge: form.accountType === 'Parent' ? 18 : 5,
    label: form.accountType === 'Parent' ? 'Parent/Guardian date of birth' : 'Date of birth'
  });
  if (dobErr) errors.dateOfBirth = dobErr;

  const mobileErr = validateMobile(form.mobileNumber);
  if (mobileErr) errors.mobileNumber = mobileErr;

  const emailErr = validateEmail(form.email);
  if (emailErr) errors.email = emailErr;

  if (!['Student', 'Parent'].includes(form.accountType)) {
    errors.accountType = 'Please select an account type (Student or Parent / Guardian).';
  }

  if (authMode === 'password') {
    const userErr = validateUsername(form.username);
    if (userErr) errors.username = userErr;

    const passErr = validatePasswordStrength(form.password);
    if (passErr) errors.password = passErr;

    if (!form.confirmPassword) {
      errors.confirmPassword = 'Please confirm your password.';
    } else if (form.password !== form.confirmPassword) {
      errors.confirmPassword = 'Passwords do not match.';
    }
  } else if (form.username && String(form.username).trim()) {
    const userErr = validateUsername(form.username);
    if (userErr) errors.username = userErr;
  }

  // Parent / Guardian registering a child
  if (form.accountType === 'Parent') {
    if (!String(form.childName || '').trim()) {
      errors.childName = "Child's full name is required.";
    }
    const childDobErr = validateDateOfBirth(form.childDateOfBirth, {
      minAge: 5,
      maxAge: 25,
      label: "Child's date of birth"
    });
    if (childDobErr) errors.childDateOfBirth = childDobErr;

    const childAge = calculateAge(form.childDateOfBirth);
    if (childAge !== null && childAge < 18 && !form.parentalConsent) {
      errors.parentalConsent =
        'Explicit parental/guardian consent is required to register an underage learner.';
    }
  } else if (form.accountType === 'Student') {
    const studentAge = calculateAge(form.dateOfBirth);
    if (studentAge !== null && studentAge < 18 && !form.parentalConsent) {
      errors.parentalConsent =
        'Learners under 18 require confirmed parental/guardian consent.';
    }
  }

  return errors;
}

export function computeCourseExpiryDate(startDate, days = DEFAULT_COURSE_DURATION_DAYS) {
  const start = startDate instanceof Date ? new Date(startDate) : new Date(startDate);
  const expiry = new Date(start);
  expiry.setDate(expiry.getDate() + days);
  return expiry;
}

export function toJsDate(value) {
  if (!value) return null;
  if (value instanceof Date) return value;
  if (typeof value.toDate === 'function') return value.toDate();
  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? null : parsed;
}

export function isCourseAccessValid(userDoc, studentProfile, courseDoc, now = new Date()) {
  if (!userDoc || userDoc.accountStatus !== 'Active') {
    return { allowed: false, reason: 'account_not_active' };
  }
  if (!studentProfile || studentProfile.accessStatus !== 'Active') {
    return { allowed: false, reason: 'profile_not_active' };
  }
  if (!studentProfile.courseId || !courseDoc || courseDoc.isActive !== true) {
    return { allowed: false, reason: 'no_active_course' };
  }
  const startDate = toJsDate(studentProfile.startDate);
  const expiryDate = toJsDate(studentProfile.expiryDate);
  if (!startDate || !expiryDate) {
    return { allowed: false, reason: 'missing_dates' };
  }
  if (now < startDate) {
    return { allowed: false, reason: 'not_started' };
  }
  if (now > expiryDate) {
    return { allowed: false, reason: 'expired' };
  }
  return { allowed: true, reason: 'active', expiryDate };
}
