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

const phoneRegex = /^[0-9+\-\s()]{7,20}$/;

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
    .matches(phoneRegex, "Enter a valid phone number"),
  email: yup.string().trim().email("Enter a valid email"),
  bloodGroup: yup
    .string()
    .oneOf(["", ...BLOOD_GROUPS], "Select a valid blood group"),
  address: yup.string().trim().max(300, "Address is too long"),
  allergies: yup.string().trim().max(500, "Too long"),
  chronicConditions: yup.string().trim().max(500, "Too long"),
  currentMedications: yup.string().trim().max(1000, "Too long"),
  pastSurgeries: yup.string().trim().max(1000, "Too long"),
  familyHistory: yup.string().trim().max(1000, "Too long"),
  emergencyContactName: yup.string().trim().max(100, "Name is too long"),
  emergencyContactPhone: yup
    .string()
    .trim()
    .matches(phoneRegex, {
      message: "Enter a valid phone number",
      excludeEmptyString: true,
    }),
  notes: yup.string().trim().max(2000, "Notes are too long"),
});

export type PatientFormValues = yup.InferType<typeof patientSchema>;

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
