"use client";

import { useEffect } from "react";
import { FormProvider, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import MenuItem from "@mui/material/MenuItem";
import AppDialog from "@/components/UI/AppDialog";
import AppButton from "@/components/UI/AppButton";
import SectionTitle from "@/components/UI/SectionTitle";
import FormTextField from "@/components/UI/FormTextField";
import { CURRENCY_SYMBOL, PAYMENT_MODES } from "@/lib/config/clinic";
import { useCreateVisit, useVisits } from "@/lib/hooks/useVisits";
import type { Patient } from "@/lib/api/patients";
import { visitSchema, type VisitFormValues } from "@/lib/validation/visit";
import { VISIT_TEXT } from "./constants";

interface VisitDialogProps {
  open: boolean;
  patient: Patient | null;
  onClose: () => void;
  onSaved: (message: string) => void;
}

const EMPTY_VALUES = {
  complaint: "",
  bpSystolic: undefined,
  bpDiastolic: undefined,
  pulse: undefined,
  spo2: undefined,
  temperature: undefined,
  respiratoryRate: undefined,
  weight: undefined,
  height: undefined,
  diagnosis: "",
  prescription: "",
  followUpDate: "",
  paymentMode: PAYMENT_MODES[0],
};

const fullWidthSx = { gridColumn: { sm: "1 / -1" } };

const gridSx = {
  display: "grid",
  gap: 2,
  gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)" },
};

const vitalsSx = {
  display: "grid",
  gap: 2,
  gridColumn: { sm: "1 / -1" },
  gridTemplateColumns: {
    xs: "1fr",
    sm: "repeat(2, 1fr)",
    md: "repeat(3, 1fr)",
  },
};

export default function VisitDialog({
  open,
  patient,
  onClose,
  onSaved,
}: VisitDialogProps) {
  const createMutation = useCreateVisit();
  const {
    data,
    isLoading,
    error: loadError,
  } = useVisits(open && patient ? patient.id : null);

  const methods = useForm<VisitFormValues>({
    resolver: yupResolver(visitSchema),
    defaultValues: EMPTY_VALUES,
  });

  useEffect(() => {
    if (!open) return;
    createMutation.reset();
    methods.reset(EMPTY_VALUES);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, patient]);

  const fee = data?.fee;
  const isFirstVisit = data?.visits.length === 0;
  const saving = createMutation.isPending;
  const f = VISIT_TEXT.fields;
  const money = (amount: number) => `${CURRENCY_SYMBOL}${amount}`;

  const onSubmit = (values: VisitFormValues) => {
    if (!patient) return;
    createMutation.mutate(
      { patientId: patient.id, data: values },
      {
        onSuccess: () => {
          onClose();
          onSaved(VISIT_TEXT.toast.saved);
        },
      },
    );
  };

  let feeAlert: React.ReactNode = null;
  if (isLoading) {
    feeAlert = <Alert severity="info">{VISIT_TEXT.fee.loading}</Alert>;
  } else if (loadError) {
    feeAlert = <Alert severity="error">{loadError.message}</Alert>;
  } else if (fee) {
    if (fee.feeDue) {
      feeAlert = (
        <Alert severity="warning">
          {isFirstVisit
            ? VISIT_TEXT.fee.firstVisit(money(fee.amount))
            : VISIT_TEXT.fee.due(money(fee.amount))}
        </Alert>
      );
    } else if (fee.validUntil) {
      feeAlert = (
        <Alert severity="success">
          {VISIT_TEXT.fee.free(new Date(fee.validUntil).toLocaleDateString())}
        </Alert>
      );
    }
  }

  return (
    <AppDialog
      open={open}
      title={VISIT_TEXT.dialogTitle(patient?.name ?? "")}
      onClose={saving ? () => undefined : onClose}
      actions={
        <>
          <AppButton variant="outlined" onClick={onClose} disabled={saving}>
            {VISIT_TEXT.buttons.cancel}
          </AppButton>
          <AppButton
            type="submit"
            form="visit-form"
            disabled={!fee}
            loading={saving}
            loadingText={VISIT_TEXT.buttons.saving}
          >
            {VISIT_TEXT.buttons.save}
          </AppButton>
        </>
      }
    >
      {createMutation.error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {createMutation.error.message}
        </Alert>
      )}

      <FormProvider {...methods}>
        <Box
          component="form"
          id="visit-form"
          noValidate
          onSubmit={methods.handleSubmit(onSubmit)}
          sx={gridSx}
        >
          <SectionTitle first>{VISIT_TEXT.sections.reason}</SectionTitle>
          <Box sx={fullWidthSx}>
            <FormTextField
              name="complaint"
              label={f.complaint}
              multiline
              minRows={2}
            />
          </Box>

          <SectionTitle>{VISIT_TEXT.sections.vitals}</SectionTitle>
          <Box sx={vitalsSx}>
            <FormTextField
              name="bpSystolic"
              label={f.bpSystolic}
              type="number"
            />
            <FormTextField
              name="bpDiastolic"
              label={f.bpDiastolic}
              type="number"
            />
            <FormTextField name="pulse" label={f.pulse} type="number" />
            <FormTextField name="spo2" label={f.spo2} type="number" />
            <FormTextField
              name="temperature"
              label={f.temperature}
              type="number"
              slotProps={{ htmlInput: { step: 0.1 } }}
            />
            <FormTextField
              name="respiratoryRate"
              label={f.respiratoryRate}
              type="number"
            />
            <FormTextField
              name="weight"
              label={f.weight}
              type="number"
              slotProps={{ htmlInput: { step: 0.1 } }}
            />
            <FormTextField name="height" label={f.height} type="number" />
          </Box>

          <SectionTitle>{VISIT_TEXT.sections.clinical}</SectionTitle>
          <Box sx={fullWidthSx}>
            <FormTextField
              name="diagnosis"
              label={f.diagnosis}
              multiline
              minRows={2}
            />
          </Box>
          <Box sx={fullWidthSx}>
            <FormTextField
              name="prescription"
              label={f.prescription}
              multiline
              minRows={3}
            />
          </Box>
          <FormTextField
            name="followUpDate"
            label={f.followUpDate}
            type="date"
            slotProps={{ inputLabel: { shrink: true } }}
          />

          <SectionTitle>{VISIT_TEXT.sections.billing}</SectionTitle>
          <Box sx={fullWidthSx}>{feeAlert}</Box>

          {fee?.feeDue && (
            <FormTextField name="paymentMode" label={f.paymentMode} select>
              {PAYMENT_MODES.map((mode) => (
                <MenuItem key={mode} value={mode}>
                  {mode}
                </MenuItem>
              ))}
            </FormTextField>
          )}
        </Box>
      </FormProvider>
    </AppDialog>
  );
}
