export const LOGIN_TEXT = {
  title: "Login",
  emailLabel: "Email",
  passwordLabel: "Password",
  submitButton: "Sign in",
  submitting: "Signing in...",
  errors: {
    required: "Please enter your email and password.",
    invalidEmail: "Please enter a valid email address.",
    invalidCredentials: "Incorrect email or password.",
    serverError: "Something went wrong. Please try again.",
    emailRequired: "Please enter your email.",
    passwordRequired: "Please enter your password.",
  },
} as const;

export const DEMO_USER = {
  email: "admin@medinote.com",
  password: "Admin@123",
};
