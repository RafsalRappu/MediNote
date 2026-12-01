import * as yup from "yup";
import { ValidationError } from "yup";

export const GENDERS = ["Male", "Female", "Other"] as const;
export const BLOOD_GROUPS = [
  "A+",
  "A-",
  "B+",
  "B-",
  "AB+",
  "AB-",
  "O+",
  "O-",
] as const;

export const patientSchema = yup.object({
  name: yup
    .string()
    .trim()
    .required("Name is required")
    .max(100, "Name is too long"),
  age: yup
    .number()
    .transform((value, original) =>
      original === "" || original == null ? undefined : value,
    )
    .typeError("Age must be a number")
    .required("Age is required")
    .integer("Age must be a whole number")
    .min(0, "Age cannot be negative")
    .max(130, "Enter a valid age"),
  gender: yup
    .string()
    .oneOf([...GENDERS], "Select a gender")
    .required("Gender is required"),
  phone: yup
    .string()
    .trim()
    .required("Phone is required")
    .matches(/^[0-9+\-\s()]{7,20}$/, "Enter a valid phone number"),
  email: yup.string().trim().email("Enter a valid email"),
  bloodGroup: yup
    .string()
    .oneOf(["", ...BLOOD_GROUPS], "Select a valid blood group"),
  address: yup.string().trim().max(300, "Address is too long"),
  notes: yup.string().trim().max(2000, "Notes are too long"),
});

export type PatientFormValues = yup.InferType<typeof patientSchema>;

// Used by the API routes
export async function parsePatient(body: unknown) {
  try {
    const data = await patientSchema.validate(body, {
      abortEarly: false,
      stripUnknown: true,
    });
    return { data, error: null };
  } catch (err) {
    if (err instanceof ValidationError)
      return { data: null, error: err.errors[0] };
    throw err;
  }
}
