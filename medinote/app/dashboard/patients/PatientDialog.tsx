"use client";

import { useEffect } from "react";
import { FormProvider, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import MenuItem from "@mui/material/MenuItem";
import Typography from "@mui/material/Typography";
import AppDialog from "@/components/UI/AppDialog";
import AppButton from "@/components/UI/AppButton";
import FormTextField from "@/components/UI/FormTextField";
import { useCreatePatient, useUpdatePatient } from "@/lib/hooks/usePatients";
import type { Patient } from "@/lib/api/patients";
import {
  BLOOD_GROUPS,
  GENDERS,
  patientSchema,
  type PatientFormValues,
} from "@/lib/validation/patient";
import { PATIENTS_TEXT } from "./constants";

export type DialogMode = "add" | "edit" | "view";

interface PatientDialogProps {
  open: boolean;
  mode: DialogMode;
  patient: Patient | null;
  onClose: () => void;
  onSaved: (message: string) => void;
}

const EMPTY_VALUES = {
  name: "",
  age: undefined,
  gender: undefined,
  phone: "",
  email: "",
  bloodGroup: "",
  address: "",
  notes: "",
};

function toFormValues(patient: Patient): PatientFormValues {
  return {
    name: patient.name,
    age: patient.age,
    gender: patient.gender as PatientFormValues["gender"],
    phone: patient.phone,
    email: patient.email,
    bloodGroup: patient.bloodGroup as PatientFormValues["bloodGroup"],
    address: patient.address,
    notes: patient.notes,
  };
}

const gridSx = {
  display: "grid",
  gap: 2,
  gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)" },
};

const fullWidthSx = { gridColumn: { sm: "1 / -1" } };

function Detail({
  label,
  value,
  full,
}: {
  label: string;
  value: string;
  full?: boolean;
}) {
  return (
    <Box sx={full ? fullWidthSx : undefined}>
      <Typography variant="caption" color="text.secondary">
        {label}
      </Typography>
      <Typography sx={{ whiteSpace: "pre-wrap" }}>
        {value || PATIENTS_TEXT.none}
      </Typography>
    </Box>
  );
}

export default function PatientDialog({
  open,
  mode,
  patient,
  onClose,
  onSaved,
}: PatientDialogProps) {
  const createMutation = useCreatePatient();
  const updateMutation = useUpdatePatient();

  const methods = useForm<PatientFormValues>({
    resolver: yupResolver(patientSchema),
    defaultValues: EMPTY_VALUES,
  });

  useEffect(() => {
    if (!open) return;
    createMutation.reset();
    updateMutation.reset();
    methods.reset(
      mode === "edit" && patient ? toFormValues(patient) : EMPTY_VALUES,
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, mode, patient]);

  const saving = createMutation.isPending || updateMutation.isPending;
  const serverError =
    createMutation.error?.message ?? updateMutation.error?.message;

  const onSubmit = (values: PatientFormValues) => {
    if (mode === "edit" && patient) {
      updateMutation.mutate(
        { id: patient.id, data: values },
        {
          onSuccess: () => {
            onClose();
            onSaved(PATIENTS_TEXT.toast.updated);
          },
        },
      );
    } else {
      createMutation.mutate(values, {
        onSuccess: () => {
          onClose();
          onSaved(PATIENTS_TEXT.toast.added);
        },
      });
    }
  };

  const title =
    mode === "add"
      ? PATIENTS_TEXT.dialog.addTitle
      : mode === "edit"
        ? PATIENTS_TEXT.dialog.editTitle
        : PATIENTS_TEXT.dialog.viewTitle;

  const f = PATIENTS_TEXT.fields;

  if (mode === "view" && patient) {
    return (
      <AppDialog
        open={open}
        title={title}
        onClose={onClose}
        actions={
          <AppButton variant="outlined" onClick={onClose}>
            {PATIENTS_TEXT.buttons.close}
          </AppButton>
        }
      >
        <Box sx={gridSx}>
          <Detail label={f.name} value={patient.name} />
          <Detail label={f.age} value={String(patient.age)} />
          <Detail label={f.gender} value={patient.gender} />
          <Detail label={f.phone} value={patient.phone} />
          <Detail label={f.email} value={patient.email} />
          <Detail label={f.bloodGroup} value={patient.bloodGroup} />
          <Detail label={f.address} value={patient.address} full />
          <Detail label={f.notes} value={patient.notes} full />
        </Box>
      </AppDialog>
    );
  }

  return (
    <AppDialog
      open={open}
      title={title}
      onClose={saving ? () => undefined : onClose}
      actions={
        <>
          <AppButton variant="outlined" onClick={onClose} disabled={saving}>
            {PATIENTS_TEXT.buttons.cancel}
          </AppButton>
          <AppButton
            type="submit"
            form="patient-form"
            loading={saving}
            loadingText={PATIENTS_TEXT.buttons.saving}
          >
            {PATIENTS_TEXT.buttons.save}
          </AppButton>
        </>
      }
    >
      {serverError && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {serverError}
        </Alert>
      )}

      <FormProvider {...methods}>
        <Box
          component="form"
          id="patient-form"
          noValidate
          onSubmit={methods.handleSubmit(onSubmit)}
          sx={gridSx}
        >
          <FormTextField name="name" label={f.name} />
          <FormTextField name="age" label={f.age} type="number" />

          <FormTextField name="gender" label={f.gender} select>
            {GENDERS.map((g) => (
              <MenuItem key={g} value={g}>
                {g}
              </MenuItem>
            ))}
          </FormTextField>

          <FormTextField name="phone" label={f.phone} type="tel" />
          <FormTextField name="email" label={f.email} type="email" />

          <FormTextField name="bloodGroup" label={f.bloodGroup} select>
            <MenuItem value="">{PATIENTS_TEXT.none}</MenuItem>
            {BLOOD_GROUPS.map((b) => (
              <MenuItem key={b} value={b}>
                {b}
              </MenuItem>
            ))}
          </FormTextField>

          <Box sx={fullWidthSx}>
            <FormTextField
              name="address"
              label={f.address}
              multiline
              minRows={2}
            />
          </Box>
          <Box sx={fullWidthSx}>
            <FormTextField name="notes" label={f.notes} multiline minRows={3} />
          </Box>
        </Box>
      </FormProvider>
    </AppDialog>
  );
}
