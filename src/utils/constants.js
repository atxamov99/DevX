export const USER_ROLES = {
  SUPER_ADMIN: 'super_admin',
  MODERATOR: 'moderator',
  VOLUNTEER: 'volunteer',
  USER: 'user',
};

export const PET_TYPES = {
  DOG: 'dog',
  CAT: 'cat',
  RABBIT: 'rabbit',
  BIRD: 'bird',
  OTHER: 'other',
};

export const PET_SIZES = {
  SMALL: 'small',
  MEDIUM: 'medium',
  LARGE: 'large',
  EXTRA_LARGE: 'extra_large',
};

export const REQUEST_STATUS = {
  PENDING: 'pending',
  APPROVED: 'approved',
  REJECTED: 'rejected',
};

export const PET_STATUS = {
  AVAILABLE: 'available',
  ADOPTED: 'adopted',
  PENDING: 'pending',
};

export const NOTIFICATION_TYPES = {
  SUCCESS: 'success',
  ERROR: 'error',
  WARNING: 'warning',
  INFO: 'info',
};

export const CITIES_UZ = [
  'Tashkent',
  'Samarkand',
  'Bukhara',
  'Andijan',
  'Namangan',
  'Fergana',
  'Kokand',
  'Margilan',
  'Nukus',
  'Urgench',
  'Karshi',
  'Termez',
  'Jizzakh',
  'Gulistan',
  'Navoiy',
];

export const AGE_RANGES = {
  YOUNG: 'young',
  ADULT: 'adult',
  SENIOR: 'senior',
};

export const GENDERS = {
  MALE: 'male',
  FEMALE: 'female',
};

export const LOGIN_ATTEMPT_LIMIT = 5;
export const LOGIN_LOCKOUT_TIME = 15 * 60 * 1000; // 15 minutes

export const SESSION_TIMEOUT = {
  ADMIN: 30 * 60 * 1000, // 30 minutes
  USER: 60 * 60 * 1000,  // 1 hour
};