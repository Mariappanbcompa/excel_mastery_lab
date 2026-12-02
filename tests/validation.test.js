import test from 'node:test';
import assert from 'node:assert/strict';
import {
  validateRegistrationForm,
  computeCourseExpiryDate,
  isCourseAccessValid,
  DEFAULT_COURSE_DURATION_DAYS
} from '../src/utils/validation.js';

test('validateRegistrationForm rejects missing mandatory fields in password mode', () => {
  const errors = validateRegistrationForm({ accountType: 'Student' }, 'password');
  assert.ok(errors.fullName);
  assert.ok(errors.dateOfBirth);
  assert.ok(errors.mobileNumber);
  assert.ok(errors.email);
  assert.ok(errors.username);
  assert.ok(errors.password);
  assert.ok(errors.confirmPassword);
});

test('validateRegistrationForm accepts valid adult student in password mode', () => {
  const errors = validateRegistrationForm(
    {
      fullName: 'Mariappan B',
      dateOfBirth: '1995-05-15',
      mobileNumber: '+91 9876543210',
      email: 'mariappan@example.com',
      username: 'mariappan_01',
      password: 'Password@123',
      confirmPassword: 'Password@123',
      accountType: 'Student'
    },
    'password'
  );
  assert.deepEqual(errors, {});
});

test('validateRegistrationForm does not require password in Google mode', () => {
  const errors = validateRegistrationForm(
    {
      fullName: 'Google User',
      dateOfBirth: '1998-02-10',
      mobileNumber: '9876543210',
      email: 'user@gmail.com',
      accountType: 'Student'
    },
    'google'
  );
  assert.deepEqual(errors, {});
});

test('validateRegistrationForm requires child details and parental consent for Parent account', () => {
  const errorsWithoutConsent = validateRegistrationForm(
    {
      fullName: 'Parent Name',
      dateOfBirth: '1982-04-10',
      mobileNumber: '9876543210',
      email: 'parent@gmail.com',
      accountType: 'Parent',
      childName: 'Child Name',
      childDateOfBirth: '2014-08-20',
      parentalConsent: false
    },
    'google'
  );
  assert.ok(errorsWithoutConsent.parentalConsent);

  const errorsWithConsent = validateRegistrationForm(
    {
      fullName: 'Parent Name',
      dateOfBirth: '1982-04-10',
      mobileNumber: '9876543210',
      email: 'parent@gmail.com',
      accountType: 'Parent',
      childName: 'Child Name',
      childDateOfBirth: '2014-08-20',
      parentalConsent: true
    },
    'google'
  );
  assert.deepEqual(errorsWithConsent, {});
});

test('computeCourseExpiryDate defaults to 90 days after start date', () => {
  assert.equal(DEFAULT_COURSE_DURATION_DAYS, 90);
  const start = new Date('2026-01-01T00:00:00Z');
  const expiry = computeCourseExpiryDate(start);
  const diffDays = Math.round((expiry - start) / (1000 * 60 * 60 * 24));
  assert.equal(diffDays, 90);
});

test('isCourseAccessValid enforces Active user, Active profile, Active course, and valid date window', () => {
  const now = new Date('2026-06-15T12:00:00Z');
  const activeUser = { accountStatus: 'Active' };
  const activeProfile = {
    accessStatus: 'Active',
    courseId: 'excel-90',
    startDate: new Date('2026-05-01T00:00:00Z'),
    expiryDate: new Date('2026-07-30T00:00:00Z')
  };
  const activeCourse = { courseId: 'excel-90', isActive: true };

  assert.equal(isCourseAccessValid(activeUser, activeProfile, activeCourse, now).allowed, true);
  assert.equal(isCourseAccessValid({ accountStatus: 'Pending' }, activeProfile, activeCourse, now).allowed, false);
  assert.equal(isCourseAccessValid({ accountStatus: 'Suspended' }, activeProfile, activeCourse, now).allowed, false);
  assert.equal(
    isCourseAccessValid(activeUser, { ...activeProfile, accessStatus: 'Suspended' }, activeCourse, now).allowed,
    false
  );
  assert.equal(
    isCourseAccessValid(
      activeUser,
      { ...activeProfile, expiryDate: new Date('2026-06-01T00:00:00Z') },
      activeCourse,
      now
    ).reason,
    'expired'
  );
  assert.equal(
    isCourseAccessValid(activeUser, activeProfile, { ...activeCourse, isActive: false }, now).allowed,
    false
  );
});
