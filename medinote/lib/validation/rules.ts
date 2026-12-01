import * as yup from "yup";

export const emailRule = (requiredMessage: string, invalidMessage: string) =>
  yup.string().trim().required(requiredMessage).email(invalidMessage);
