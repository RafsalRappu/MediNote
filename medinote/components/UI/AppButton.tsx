"use client";

import Button, { ButtonProps } from "@mui/material/Button";
import CircularProgress from "@mui/material/CircularProgress";

interface AppButtonProps extends ButtonProps {
  loading?: boolean;
  loadingText?: string;
}

export default function AppButton({
  loading = false,
  loadingText,
  children,
  disabled,
  startIcon,
  variant = "contained",
  ...props
}: AppButtonProps) {
  return (
    <Button
      variant={variant}
      disabled={disabled || loading}
      startIcon={
        loading ? <CircularProgress size={18} color="inherit" /> : startIcon
      }
      {...props}
    >
      {loading && loadingText ? loadingText : children}
    </Button>
  );
}
