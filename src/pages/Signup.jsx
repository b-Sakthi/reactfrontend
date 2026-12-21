import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  Grid,
  TextField,
  Button,
  IconButton,
  InputAdornment,
} from "@mui/material";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import PageLoader from "../components/PageLoader";
import loginIllustration from "../Assets/Images/login-illustration.jpg";
import "../Assets/Css/auth.css";

const NAME_PATTERN = /^[A-Za-z\s]+$/;
const EMAIL_PATTERN = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
const PASSWORD_PATTERN = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;

const INITIAL_VALUES = {
  full_name: "",
  email: "",
  password: "",
  confirm_password: "",
};

function Signup() {
  const [values, setValues] = useState(INITIAL_VALUES);
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [status, setStatus] = useState({ type: "", message: "" });

  const validateField = (name, value, currentValues) => {
    if (name === "full_name") {
      const trimmed = value.trim();
      if (!trimmed) return "Please enter your full name.";
      if (!NAME_PATTERN.test(trimmed))
        return "Name must contain letters and spaces only.";
      if (trimmed.length < 2)
        return "Full name must be at least 2 characters.";
      return "";
    }

    if (name === "email") {
      const trimmed = value.trim();
      if (!trimmed) return "Please enter your email address.";
      if (!EMAIL_PATTERN.test(trimmed))
        return "Please enter a valid email address.";
      return "";
    }

    if (name === "password") {
      if (!value) return "Please enter a password.";
      if (!PASSWORD_PATTERN.test(value)) {
        return "Password must be at least 8 characters and include uppercase, lowercase, and a number.";
      }
      return "";
    }

    if (name === "confirm_password") {
      if (!value) return "Please confirm your password.";
      if (value !== currentValues.password) return "Passwords do not match.";
      return "";
    }

    return "";
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    const nextValues = { ...values, [name]: value };
    setValues(nextValues);
    setStatus({ type: "", message: "" });

    setErrors((prev) => {
      const next = {
        ...prev,
        [name]: validateField(name, value, nextValues),
      };
      if (name === "password" && nextValues.confirm_password) {
        next.confirm_password = validateField(
          "confirm_password",
          nextValues.confirm_password,
          nextValues
        );
      }
      return next;
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const fields = ["full_name", "email", "password", "confirm_password"];
    const nextErrors = {};
    let hasError = false;

    fields.forEach((field) => {
      const msg = validateField(field, values[field], values);
      nextErrors[field] = msg;
      if (msg) hasError = true;
    });

    setErrors(nextErrors);

    if (hasError) {
      setStatus({
        type: "error",
        message: "Please correct the highlighted fields and try again.",
      });
      return;
    }

    setStatus({
      type: "success",
      message:
        "Account created successfully! Welcome to Tandora. You can now log in with your credentials.",
    });
    setValues(INITIAL_VALUES);
  };

  return (
    <PageLoader title="Tandora | Sign Up">
      <section className="section auth-section">
        <div className="tandora-container">
          <Grid container spacing={{ xs: 4, lg: 5 }} alignItems="center">
            <Grid size={{ xs: 12, lg: 6 }} order={{ xs: 2, lg: 1 }}>
              <div className="auth-media">
                <img
                  src={loginIllustration}
                  alt="Editorial champagne-gold and espresso illustration of a dancer encircled by flowing ribbon arcs"
                />
              </div>
            </Grid>

            <Grid size={{ xs: 12, lg: 6 }} order={{ xs: 1, lg: 2 }}>
              <div className="form-card auth-card">
                <div className="auth-header">
                  <span className="eyebrow">Join Tandora</span>
                  <h1>Create Your Account</h1>
                  <p>
                    Sign up to manage your class bookings, studio updates, and
                    dance journey.
                  </p>
                </div>

                {status.message && (
                  <div
                    className={`form-status form-status--${status.type}`}
                    role="status"
                    aria-live="polite"
                  >
                    {status.message}
                  </div>
                )}

                <form onSubmit={handleSubmit} noValidate>
                  <div style={{ marginBottom: "0.75rem" }}>
                    <label className="field-label" htmlFor="signup-name">
                      Full Name
                    </label>
                    <TextField
                      fullWidth
                      id="signup-name"
                      name="full_name"
                      autoComplete="name"
                      value={values.full_name}
                      onChange={handleChange}
                      placeholder="Enter your full name"
                      required
                      error={Boolean(errors.full_name)}
                      helperText={errors.full_name || " "}
                    />
                  </div>

                  <div style={{ marginBottom: "0.75rem" }}>
                    <label className="field-label" htmlFor="signup-email">
                      Email Address
                    </label>
                    <TextField
                      fullWidth
                      id="signup-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      value={values.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      required
                      error={Boolean(errors.email)}
                      helperText={errors.email || " "}
                    />
                  </div>

                  <div style={{ marginBottom: "0.75rem" }}>
                    <label className="field-label" htmlFor="signup-password">
                      Password
                    </label>
                    <TextField
                      fullWidth
                      id="signup-password"
                      name="password"
                      type={showPassword ? "text" : "password"}
                      autoComplete="new-password"
                      value={values.password}
                      onChange={handleChange}
                      placeholder="Min 8 chars, upper, lower & number"
                      required
                      error={Boolean(errors.password)}
                      helperText={errors.password || " "}
                      InputProps={{
                        endAdornment: (
                          <InputAdornment position="end">
                            <IconButton
                              aria-label={
                                showPassword ? "Hide password" : "Show password"
                              }
                              aria-pressed={showPassword}
                              onClick={() => setShowPassword((prev) => !prev)}
                              edge="end"
                            >
                              {showPassword ? (
                                <VisibilityOff />
                              ) : (
                                <Visibility />
                              )}
                            </IconButton>
                          </InputAdornment>
                        ),
                      }}
                    />
                  </div>

                  <div style={{ marginBottom: "0.75rem" }}>
                    <label
                      className="field-label"
                      htmlFor="signup-confirm-password"
                    >
                      Confirm Password
                    </label>
                    <TextField
                      fullWidth
                      id="signup-confirm-password"
                      name="confirm_password"
                      type={showConfirm ? "text" : "password"}
                      autoComplete="new-password"
                      value={values.confirm_password}
                      onChange={handleChange}
                      placeholder="Re-enter your password"
                      required
                      error={Boolean(errors.confirm_password)}
                      helperText={errors.confirm_password || " "}
                      InputProps={{
                        endAdornment: (
                          <InputAdornment position="end">
                            <IconButton
                              aria-label={
                                showConfirm ? "Hide password" : "Show password"
                              }
                              aria-pressed={showConfirm}
                              onClick={() => setShowConfirm((prev) => !prev)}
                              edge="end"
                            >
                              {showConfirm ? <VisibilityOff /> : <Visibility />}
                            </IconButton>
                          </InputAdornment>
                        ),
                      }}
                    />
                  </div>

                  <Button
                    type="submit"
                    variant="contained"
                    color="primary"
                    fullWidth
                    className="btn-shimmer"
                  >
                    Create Account
                  </Button>
                </form>

                <p className="auth-footer-note">
                  Already have an account?{" "}
                  <Link className="auth-link" to="/login">
                    Log in
                  </Link>
                </p>
              </div>
            </Grid>
          </Grid>
        </div>
      </section>
    </PageLoader>
  );
}

export default Signup;
