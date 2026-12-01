"use client";

import { Controller, useFormContext } from "react-hook-form";
import type { TextFieldProps } from "@mui/material/TextField";
import AppTextField from "./AppTextField";

type FormTextFieldProps = Omit<TextFieldProps, "name" | "error"> & {
  name: string;
};

export default function FormTextField({
  name,
  helperText,
  ...props
}: FormTextFieldProps) {
  const { control } = useFormContext();

  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState }) => (
        <AppTextField
          {...props}
          {...field}
          value={field.value ?? ""}
          error={!!fieldState.error}
          helperText={fieldState.error?.message ?? helperText}
        />
      )}
    />
  );
}
