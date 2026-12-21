import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Grid, TextField, Button } from "@mui/material";
import PageLoader from "../components/PageLoader";
import "../Assets/Css/auth.css";

const EMAIL_PATTERN = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [status, setStatus] = useState({ type: "", message: "" });

  const validateEmail = (value) => {
    const trimmed = value.trim();
    if (!trimmed) return "Please enter your email address.";
    if (!EMAIL_PATTERN.test(trimmed))
      return "Please enter a valid email address.";
    return "";
  };

  const handleChange = (event) => {
    const nextEmail = event.target.value;
    setEmail(nextEmail);
    setStatus({ type: "", message: "" });
    setError(validateEmail(nextEmail));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const errorMsg = validateEmail(email);
    setError(errorMsg);

    if (errorMsg) {
      setStatus({
        type: "error",
        message: "Please enter a valid email address to continue.",
      });
      return;
    }

    const submittedEmail = email.trim();
    setStatus({
      type: "success",
      message: `If an account exists for ${submittedEmail}, a password reset link has been sent to your inbox.`,
    });
    setEmail("");
  };

  return (
    <PageLoader title="Tandora | Forgot Password">
      <section className="section auth-section">
        <div className="tandora-container">
          <Grid container justifyContent="center">
            <Grid size={{ xs: 12, sm: 10, md: 8, lg: 5 }}>
              <div className="form-card auth-card">
                <div className="auth-header">
                  <span className="eyebrow">Account Recovery</span>
                  <h1>Forgot Password</h1>
                  <p>
                    Enter your registered email address and we will send you a
                    link to reset your password.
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
                    <label className="field-label" htmlFor="forgot-email">
                      Email Address
                    </label>
                    <TextField
                      fullWidth
                      id="forgot-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      value={email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      required
                      error={Boolean(error)}
                      helperText={error || " "}
                    />
                  </div>

                  <Button
                    type="submit"
                    variant="contained"
                    color="primary"
                    fullWidth
                    className="btn-shimmer"
                  >
                    Send Reset Link
                  </Button>
                </form>

                <p className="auth-footer-note">
                  Remembered your password?{" "}
                  <Link className="auth-link" to="/login">
                    Back to Login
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

export default ForgotPassword;
