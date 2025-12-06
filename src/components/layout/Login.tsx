import React, { useState } from "react";
import {
  Box,
  Container,
  Paper,
  Typography,
  TextField,
  Button,
  Link,
  Alert,
  CircularProgress,
} from "@mui/material";
import { Link as RouterLink, useNavigate } from "react-router-dom";
import { observer } from "mobx-react-lite";
import { useStore } from "../../hooks/useStore";
import "./Login.scss";

const Login: React.FC = observer(() => {
  const { authStore } = useStore();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleChange =
    (field: string) => (event: React.ChangeEvent<HTMLInputElement>) => {
      setFormData((prev) => ({
        ...prev,
        [field]: event.target.value,
      }));

      // Clear error when user starts typing
      if (errors[field]) {
        setErrors((prev) => ({
          ...prev,
          [field]: "",
        }));
      }
    };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.email) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Please enter a valid email";
    }

    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // const handleSubmit = async (event: React.FormEvent) => {
  //   event.preventDefault();

  //   if (!validateForm()) return;

  //   try {
  //     await authStore.login(formData.email, formData.password);
  //     navigate("/dashboard");
  //   } catch (error) {
  //     // Error is handled by the store
  //   }
  // };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    if (!validateForm()) return;

    try {
      // ✅ Pass as object with navigate function
      await authStore.login(
        {
          email: formData.email,
          password: formData.password,
        },
        navigate
      );
    } catch (error) {
      // Error is handled by the store
    }
  };

  return (
    <Box className="login-container">
      <Container maxWidth="sm">
        <Paper className="login-paper" elevation={3}>
          <Box className="login-header">
            <Typography variant="h4" className="login-title">
              Welcome Back
            </Typography>
            <Typography variant="body1" className="login-subtitle">
              Sign in to your LinkShare account
            </Typography>
          </Box>

          {authStore.error && (
            <Alert severity="error" className="error-alert">
              {authStore.error}
            </Alert>
          )}

          <Box component="form" onSubmit={handleSubmit} className="login-form">
            <TextField
              fullWidth
              label="Email"
              type="email"
              value={formData.email}
              onChange={handleChange("email")}
              error={!!errors.email}
              helperText={errors.email}
              margin="normal"
              disabled={authStore.isLoading}
              autoComplete="email"
              autoFocus
            />

            <TextField
              fullWidth
              label="Password"
              type="password"
              value={formData.password}
              onChange={handleChange("password")}
              error={!!errors.password}
              helperText={errors.password}
              margin="normal"
              disabled={authStore.isLoading}
              autoComplete="current-password"
            />

            <Button
              type="submit"
              fullWidth
              variant="contained"
              size="large"
              disabled={authStore.isLoading}
              className="login-button"
              startIcon={
                authStore.isLoading ? <CircularProgress size={20} /> : null
              }
            >
              {authStore.isLoading ? "Signing In..." : "Sign In"}
            </Button>
          </Box>

          <Box className="login-footer">
            <Typography variant="body2">
              Don't have an account?{" "}
              <Link
                component={RouterLink}
                to="/register"
                className="register-link"
              >
                Sign up here
              </Link>
            </Typography>
          </Box>
        </Paper>
      </Container>
    </Box>
  );
});

export default Login;
