"use client";

import { useState } from "react";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Alert from "@mui/material/Alert";
import { LOGIN_TEXT, DEMO_USER } from "./constants";
import AppTextField from "@/components/UI/AppTextField";
import { useRouter } from "next/navigation";
import styles from "./page.module.css";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError(LOGIN_TEXT.errors.required);
      return;
    }
    if (!/\S+@\S+\.\S+/.test(email)) {
      setError(LOGIN_TEXT.errors.invalidEmail);
      return;
    }
    if (email === DEMO_USER.email && password === DEMO_USER.password) {
      router.push("/dashboard");
    } else {
      setError(LOGIN_TEXT.errors.invalidCredentials);
    }
  };

  return (
    <div className={styles.loginRoot}>
      <Paper
        component="form"
        onSubmit={handleSubmit}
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
        <Typography variant="h5" sx={{ fontWeight: 600, textAlign: "center" }}>
          {LOGIN_TEXT.title}
        </Typography>

        {error && <Alert severity="error">{error}</Alert>}

        <AppTextField
          label={LOGIN_TEXT.emailLabel}
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          fullWidth
        />

        <AppTextField
          label={LOGIN_TEXT.passwordLabel}
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          fullWidth
        />

        <Button type="submit" variant="contained" size="large" fullWidth>
          {LOGIN_TEXT.submitButton}
        </Button>
      </Paper>
    </div>
  );
}
