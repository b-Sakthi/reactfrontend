import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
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

const EMAIL_PATTERN = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
const PASSWORD_PATTERN = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;

function Login() {
  const navigate = useNavigate();
  const [values, setValues] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [status, setStatus] = useState({ type: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateField = (name, value) => {
    if (name === "email") {
      const trimmed = value.trim();
      if (!trimmed) return "Please enter your email address.";
      if (!EMAIL_PATTERN.test(trimmed))
        return "Please enter a valid email address.";
      return "";
    }

    if (name === "password") {
      if (!value) return "Please enter your password.";
      if (!PASSWORD_PATTERN.test(value)) {
        return "Password must be at least 8 characters and include uppercase, lowercase, and a number.";
      }
      return "";
    }

    return "";
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    setStatus({ type: "", message: "" });
    setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const emailErr = validateField("email", values.email);
    const passwordErr = validateField("password", values.password);
    setErrors({ email: emailErr, password: passwordErr });

    if (emailErr || passwordErr) {
      setStatus({
        type: "error",
        message: "Please check your email and password and try again.",
      });
      return;
    }

    setStatus({
      type: "success",
      message:
        "Signed in successfully! Welcome back to Tandora Dance Studio. Redirecting to Home...",
    });
    setIsSubmitting(true);
    setValues({ email: "", password: "" });

    window.setTimeout(() => {
      navigate("/home");
    }, 1200);
  };

  return (
    <PageLoader title="Tandora | Login">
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
                  <span className="eyebrow">Member Access</span>
                  <h1>Welcome Back</h1>
                  <p>
                    Sign in to your Tandora account to view schedules and
                    appointments.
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
                    <label className="field-label" htmlFor="login-email">
                      Email Address
                    </label>
                    <TextField
                      fullWidth
                      id="login-email"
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
                    <label className="field-label" htmlFor="login-password">
                      Password
                    </label>
                    <TextField
                      fullWidth
                      id="login-password"
                      name="password"
                      type={showPassword ? "text" : "password"}
                      autoComplete="current-password"
                      value={values.password}
                      onChange={handleChange}
                      placeholder="Enter your password"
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

                  <div className="auth-row">
                    <Link className="auth-link" to="/forgot-password">
                      Forgot Password?
                    </Link>
                  </div>

                  <Button
                    type="submit"
                    variant="contained"
                    color="primary"
                    fullWidth
                    disabled={isSubmitting}
                    className="btn-shimmer"
                  >
                    Log In
                  </Button>
                </form>

                <p className="auth-footer-note">
                  Don't have an account?{" "}
                  <Link className="auth-link" to="/signup">
                    Sign up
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

export default Login;
