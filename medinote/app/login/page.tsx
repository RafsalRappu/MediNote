"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { FormProvider, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Alert from "@mui/material/Alert";
import FormTextField from "@/components/UI/FormTextField";
import { useLogin } from "@/lib/hooks/useAuth";
import { LOGIN_TEXT } from "./constants";
import { loginSchema, LoginFormValues } from "./schema";
import styles from "./page.module.css";

export default function LoginPage() {
  const router = useRouter();
  const loginMutation = useLogin();
  const [serverError, setServerError] = useState("");

  const methods = useForm<LoginFormValues>({
    resolver: yupResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  const onSubmit = (values: LoginFormValues) => {
    setServerError("");
    loginMutation.mutate(values, {
      onSuccess: () => {
        router.push("/dashboard");
        router.refresh();
      },
      onError: (err) => setServerError(err.message),
    });
  };

  return (
    <div className={styles.root}>
      <FormProvider {...methods}>
        <Paper
          component="form"
          noValidate
          onSubmit={methods.handleSubmit(onSubmit)}
          elevation={3}
          sx={{
            position: "relative",
            zIndex: 1,
            p: 4,
            width: "100%",
            maxWidth: 400,
            display: "flex",
            flexDirection: "column",
            gap: 2,
          }}
        >
          <Typography
            variant="h5"
            sx={{ fontWeight: 600, textAlign: "center" }}
          >
            {LOGIN_TEXT.title}
          </Typography>

          {serverError && <Alert severity="error">{serverError}</Alert>}

          <FormTextField
            name="email"
            label={LOGIN_TEXT.emailLabel}
            type="email"
            autoComplete="email"
          />

          <FormTextField
            name="password"
            label={LOGIN_TEXT.passwordLabel}
            type="password"
            autoComplete="current-password"
          />

          <Button
            type="submit"
            variant="contained"
            size="large"
            fullWidth
            disabled={loginMutation.isPending}
          >
            {loginMutation.isPending
              ? LOGIN_TEXT.submitting
              : LOGIN_TEXT.submitButton}
          </Button>
        </Paper>
      </FormProvider>
    </div>
  );
}
