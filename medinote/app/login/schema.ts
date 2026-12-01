import * as yup from "yup";
import { emailRule } from "@/lib/validation/rules";
import { LOGIN_TEXT } from "./constants";

export const loginSchema = yup.object({
  email: emailRule(
    LOGIN_TEXT.errors.emailRequired,
    LOGIN_TEXT.errors.invalidEmail,
  ),
  password: yup.string().required(LOGIN_TEXT.errors.passwordRequired),
});

export type LoginFormValues = yup.InferType<typeof loginSchema>;
