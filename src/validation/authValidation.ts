
export interface AuthFormData {
  email: string;
  password: string;
}

export interface AuthValidationErrors {
  email?: string;
  password?: string;
}

export const validateEmail = (email: string): string | undefined => {
  const trimmedEmail = email.trim();

  if (!trimmedEmail) {
    return 'validation.emailRequired';
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailRegex.test(trimmedEmail)) {
    return 'validation.emailInvalid';
  }

  return undefined;
};

export const validatePassword = (
  password: string,
): string | undefined => {
  if (!password) {
    return 'validation.passwordRequired';
  }

  if (password.length < 8 || password.length > 15) {
    return 'validation.passwordLength';
  }

  if (!/[A-Z]/.test(password)) {
    return 'validation.passwordUppercase';
  }

  if (!/[a-z]/.test(password)) {
    return 'validation.passwordLowercase';
  }

  if (!/[0-9]/.test(password)) {
    return 'validation.passwordNumber';
  }

  if (!/[^A-Za-z0-9]/.test(password)) {
    return 'validation.passwordSpecial';
  }

  return undefined;
};

export const isAuthFormValid = (
  data: AuthFormData,
): boolean => {
  return !validateEmail(data.email) && !validatePassword(data.password);
};
