export const LOGIN_TEXT = {
  title: 'Login',
  emailLabel: 'Email',
  passwordLabel: 'Password',
  submitButton: 'Sign in',
  errors: {
    required: 'Please enter your email and password.',
    invalidEmail: 'Please enter a valid email address.',
    invalidCredentials: 'Incorrect email or password.',
  },
} as const;

export const DEMO_USER = {
  email: 'admin@medinote.com',
  password: 'Admin@123',
};