import * as yup from "yup";
import { ValidationError } from "yup";
import { PAYMENT_MODES } from "@/lib/config/clinic";

const emptyToUndefined = (value: unknown, original: unknown) =>
  original === "" || original == null ? undefined : value;

const optionalNumber = (label: string, min: number, max: number) =>
  yup
    .number()
    .transform(emptyToUndefined)
    .typeError(`${label} must be a number`)
    .min(min, `${label} must be at least ${min}`)
    .max(max, `${label} must be at most ${max}`);

const requiredNumber = (label: string, min: number, max: number) =>
  optionalNumber(label, min, max).required(`${label} is required`);

export const visitSchema = yup.object({
  complaint: yup
    .string()
    .trim()
    .required("Reason for visit is required")
    .max(500, "Too long"),
  bpSystolic: requiredNumber("Systolic BP", 50, 260).integer(
    "Must be a whole number",
  ),
  bpDiastolic: requiredNumber("Diastolic BP", 30, 160)
    .integer("Must be a whole number")
    .test(
      "lower-than-systolic",
      "Must be lower than systolic",
      function (value) {
        const systolic = this.parent.bpSystolic;
        return !value || !systolic || value < systolic;
      },
    ),
  pulse: requiredNumber("Pulse", 20, 250).integer("Must be a whole number"),
  spo2: requiredNumber("SpO₂", 50, 100).integer("Must be a whole number"),
  temperature: optionalNumber("Temperature", 30, 45),
  respiratoryRate: optionalNumber("Respiratory rate", 5, 60).integer(
    "Must be a whole number",
  ),
  weight: optionalNumber("Weight", 0.5, 500),
  height: optionalNumber("Height", 20, 260),
  diagnosis: yup.string().trim().max(1000, "Too long"),
  prescription: yup.string().trim().max(2000, "Too long"),
  followUpDate: yup
    .string()
    .trim()
    .matches(/^(\d{4}-\d{2}-\d{2})?$/, "Enter a valid date"),
  paymentMode: yup
    .string()
    .oneOf([...PAYMENT_MODES], "Select a payment mode")
    .required("Select a payment mode"),
});

export type VisitFormValues = yup.InferType<typeof visitSchema>;

export async function parseVisit(body: unknown) {
  try {
    const data = await visitSchema.validate(body, {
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
