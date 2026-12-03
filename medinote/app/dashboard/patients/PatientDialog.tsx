"use client";

import { useEffect } from "react";
import { FormProvider, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import CircularProgress from "@mui/material/CircularProgress";
import MenuItem from "@mui/material/MenuItem";
import AddIcon from "@mui/icons-material/Add";
import AppDialog from "@/components/UI/AppDialog";
import AppButton from "@/components/UI/AppButton";
import DetailItem from "@/components/UI/DetailItem";
import SectionTitle from "@/components/UI/SectionTitle";
import FormTextField from "@/components/UI/FormTextField";
import { useCreatePatient, useUpdatePatient } from "@/lib/hooks/usePatients";
import { useVisits } from "@/lib/hooks/useVisits";
import type { Patient } from "@/lib/api/patients";
import {
  BLOOD_GROUPS,
  GENDERS,
  patientSchema,
  type PatientFormValues,
} from "@/lib/validation/patient";
import { PATIENTS_TEXT, VISIT_TEXT } from "./constants";
import VisitHistory from "./VisitHistory";

export type DialogMode = "add" | "edit" | "view";

interface PatientDialogProps {
  open: boolean;
  mode: DialogMode;
  patient: Patient | null;
  onClose: () => void;
  onSaved: (message: string, patient?: Patient) => void;
  onAddVisit: (patient: Patient) => void;
}

const EMPTY_VALUES = {
  name: "",
  age: undefined,
  gender: undefined,
  phone: "",
  email: "",
  bloodGroup: "",
  address: "",
  allergies: "",
  chronicConditions: "",
  currentMedications: "",
  pastSurgeries: "",
  familyHistory: "",
  emergencyContactName: "",
  emergencyContactPhone: "",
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
    allergies: patient.allergies,
    chronicConditions: patient.chronicConditions,
    currentMedications: patient.currentMedications,
    pastSurgeries: patient.pastSurgeries,
    familyHistory: patient.familyHistory,
    emergencyContactName: patient.emergencyContactName,
    emergencyContactPhone: patient.emergencyContactPhone,
    notes: patient.notes,
  };
}

const gridSx = {
  display: "grid",
  gap: 2,
  gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)" },
};

const fullWidthSx = { gridColumn: { sm: "1 / -1" } };

export default function PatientDialog({
  open,
  mode,
  patient,
  onClose,
  onSaved,
  onAddVisit,
}: PatientDialogProps) {
  const createMutation = useCreatePatient();
  const updateMutation = useUpdatePatient();
  const { data: visitData, isLoading: visitsLoading } = useVisits(
    open && mode === "view" && patient ? patient.id : null,
  );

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
          onSuccess: (saved) => {
            onClose();
            onSaved(PATIENTS_TEXT.toast.updated, saved);
          },
        },
      );
    } else {
      createMutation.mutate(values, {
        onSuccess: (saved) => {
          onClose();
          onSaved(PATIENTS_TEXT.toast.added, saved);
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
  const s = PATIENTS_TEXT.sections;

  if (mode === "view" && patient) {
    return (
      <AppDialog
        open={open}
        title={title}
        onClose={onClose}
        actions={
          <>
            <AppButton variant="outlined" onClick={onClose}>
              {PATIENTS_TEXT.buttons.close}
            </AppButton>
            <AppButton
              startIcon={<AddIcon />}
              onClick={() => onAddVisit(patient)}
            >
              {VISIT_TEXT.buttons.add}
            </AppButton>
          </>
        }
      >
        <Box sx={gridSx}>
          <SectionTitle first>{s.personal}</SectionTitle>
          <DetailItem label={f.name} value={patient.name} />
          <DetailItem label={f.age} value={patient.age} />
          <DetailItem label={f.gender} value={patient.gender} />
          <DetailItem label={f.phone} value={patient.phone} />
          <DetailItem label={f.email} value={patient.email} />
          <DetailItem label={f.bloodGroup} value={patient.bloodGroup} />
          <DetailItem label={f.address} value={patient.address} full />

          <SectionTitle>{s.history}</SectionTitle>
          <DetailItem label={f.allergies} value={patient.allergies} full />
          <DetailItem
            label={f.chronicConditions}
            value={patient.chronicConditions}
            full
          />
          <DetailItem
            label={f.currentMedications}
            value={patient.currentMedications}
            full
          />
          <DetailItem
            label={f.pastSurgeries}
            value={patient.pastSurgeries}
            full
          />
          <DetailItem
            label={f.familyHistory}
            value={patient.familyHistory}
            full
          />

          <SectionTitle>{s.emergency}</SectionTitle>
          <DetailItem
            label={f.emergencyContactName}
            value={patient.emergencyContactName}
          />
          <DetailItem
            label={f.emergencyContactPhone}
            value={patient.emergencyContactPhone}
          />

          <SectionTitle>{s.other}</SectionTitle>
          <DetailItem label={f.notes} value={patient.notes} full />

          <SectionTitle>{s.visits}</SectionTitle>
          <Box sx={fullWidthSx}>
            {visitsLoading ? (
              <CircularProgress size={24} />
            ) : (
              <VisitHistory visits={visitData?.visits ?? []} />
            )}
          </Box>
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
          <SectionTitle first>{s.personal}</SectionTitle>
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

          <SectionTitle>{s.history}</SectionTitle>
          <Box sx={fullWidthSx}>
            <FormTextField
              name="allergies"
              label={f.allergies}
              multiline
              minRows={2}
            />
          </Box>
          <Box sx={fullWidthSx}>
            <FormTextField
              name="chronicConditions"
              label={f.chronicConditions}
              multiline
              minRows={2}
            />
          </Box>
          <Box sx={fullWidthSx}>
            <FormTextField
              name="currentMedications"
              label={f.currentMedications}
              multiline
              minRows={2}
            />
          </Box>
          <Box sx={fullWidthSx}>
            <FormTextField
              name="pastSurgeries"
              label={f.pastSurgeries}
              multiline
              minRows={2}
            />
          </Box>
          <Box sx={fullWidthSx}>
            <FormTextField
              name="familyHistory"
              label={f.familyHistory}
              multiline
              minRows={2}
            />
          </Box>

          <SectionTitle>{s.emergency}</SectionTitle>
          <FormTextField
            name="emergencyContactName"
            label={f.emergencyContactName}
          />
          <FormTextField
            name="emergencyContactPhone"
            label={f.emergencyContactPhone}
            type="tel"
          />

          <SectionTitle>{s.other}</SectionTitle>
          <Box sx={fullWidthSx}>
            <FormTextField name="notes" label={f.notes} multiline minRows={3} />
          </Box>
        </Box>
      </FormProvider>
    </AppDialog>
  );
}
