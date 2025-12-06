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
import "./Register.scss";

const Register: React.FC = observer(() => {
  const { authStore } = useStore();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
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

    if (!formData.username) {
      newErrors.username = "Username is required";
    } else if (formData.username.length < 3) {
      newErrors.username = "Username must be at least 3 characters";
    }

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

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = "Please confirm your password";
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // const handleSubmit = async (event: React.FormEvent) => {
  //   event.preventDefault();

  //   if (!validateForm()) return;

  //   try {
  //     await authStore.register(
  //       formData.username,
  //       formData.email,
  //       formData.password
  //     );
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
      await authStore.register(
        {
          username: formData.username,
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
    <Box className="register-container">
      <Container maxWidth="sm">
        <Paper className="register-paper" elevation={3}>
          <Box className="register-header">
            <Typography variant="h4" className="register-title">
              Join LinkShare
            </Typography>
            <Typography variant="body1" className="register-subtitle">
              Create your account to start organizing links
            </Typography>
          </Box>

          {authStore.error && (
            <Alert severity="error" className="error-alert">
              {authStore.error}
            </Alert>
          )}

          <Box
            component="form"
            onSubmit={handleSubmit}
            className="register-form"
          >
            <TextField
              fullWidth
              label="Username"
              value={formData.username}
              onChange={handleChange("username")}
              error={!!errors.username}
              helperText={errors.username}
              margin="normal"
              disabled={authStore.isLoading}
              autoComplete="username"
              autoFocus
            />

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
              autoComplete="new-password"
            />

            <TextField
              fullWidth
              label="Confirm Password"
              type="password"
              value={formData.confirmPassword}
              onChange={handleChange("confirmPassword")}
              error={!!errors.confirmPassword}
              helperText={errors.confirmPassword}
              margin="normal"
              disabled={authStore.isLoading}
              autoComplete="new-password"
            />

            <Button
              type="submit"
              fullWidth
              variant="contained"
              size="large"
              disabled={authStore.isLoading}
              className="register-button"
              startIcon={
                authStore.isLoading ? <CircularProgress size={20} /> : null
              }
            >
              {authStore.isLoading ? "Creating Account..." : "Create Account"}
            </Button>
          </Box>

          <Box className="register-footer">
            <Typography variant="body2">
              Already have an account?{" "}
              <Link component={RouterLink} to="/login" className="login-link">
                Sign in here
              </Link>
            </Typography>
          </Box>
        </Paper>
      </Container>
    </Box>
  );
});

export default Register;
