import React, { useState } from "react";
import { Grid, TextField, Button } from "@mui/material";
import PageLoader from "../components/PageLoader";
import personIcon from "../Assets/Images/f2c2ca827205881e.svg";
import emailIcon from "../Assets/Images/df8e9065a84168cb.svg";
import phoneIcon from "../Assets/Images/27626cfefeb7f8ba.svg";
import locationIcon from "../Assets/Images/108d5d8c4fe14114.svg";
import "../Assets/Css/contact.css";

const NAME_PATTERN = /^[A-Za-z\s]+$/;
const EMAIL_PATTERN = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
const PHONE_PATTERN = /^[6-9]\d{9}$/;

const INITIAL_VALUES = {
  name: "",
  email: "",
  phone: "",
  message: "",
};

function Contact() {
  const [values, setValues] = useState(INITIAL_VALUES);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: "", message: "" });

  const validateField = (name, value) => {
    const trimmed = String(value || "").trim();

    if (name === "name") {
      if (!trimmed) return "Please enter your full name.";
      if (!NAME_PATTERN.test(trimmed))
        return "Name must contain letters and spaces only.";
      if (trimmed.length < 2) return "Name must be at least 2 characters.";
      return "";
    }

    if (name === "email") {
      if (!trimmed) return "Please enter your email address.";
      if (!EMAIL_PATTERN.test(trimmed))
        return "Please enter a valid email address.";
      return "";
    }

    if (name === "phone") {
      if (!trimmed) return "";
      if (!PHONE_PATTERN.test(trimmed))
        return "Please enter a valid 10-digit Indian mobile number (starting with 6-9).";
      return "";
    }

    if (name === "message") {
      if (!trimmed) return "This field is required.";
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
    const fields = ["name", "email", "phone", "message"];
    const nextErrors = {};
    let hasError = false;

    fields.forEach((field) => {
      const msg = validateField(field, values[field]);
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
        "Thank you! Your details have been received. Our studio team will follow up shortly.",
    });
    setValues(INITIAL_VALUES);
  };

  return (
    <PageLoader title="Tandora | Contact Us - Studio Location & Inquiries">
      <section className="section">
        <div className="tandora-container">
          <Grid container spacing={4} alignItems="flex-start">
            <Grid
              size={{ xs: 12, lg: 5 }}
              component="section"
              aria-label="Contact Information"
            >
              <span className="eyebrow">Get In Touch</span>
              <h1>We'd Love to Hear From You.</h1>
              <p className="lead">
                Have a question about class levels, private coaching, or studio
                rentals? Send us a note and our team will be happy to guide you.
              </p>

              <div className="contact-info-list">
                <div className="contact-item">
                  <img
                    src={personIcon}
                    alt="Contact Person"
                    width="20"
                    height="20"
                  />
                  <div>
                    <small>Contact Person</small>
                    <strong>Anika Iyer</strong> &mdash; Studio Manager
                  </div>
                </div>

                <div className="contact-item">
                  <img
                    src={emailIcon}
                    alt="Email"
                    width="20"
                    height="20"
                  />
                  <div>
                    <small>Email</small>
                    <a href="mailto:anika.iyer@tandora.com">
                      <strong>anika.iyer@tandora.com</strong>
                    </a>
                  </div>
                </div>

                <div className="contact-item">
                  <img
                    src={phoneIcon}
                    alt="Phone"
                    width="20"
                    height="20"
                  />
                  <div>
                    <small>Phone</small>
                    <a href="tel:+919000012345">
                      <strong>+91 90000 12345</strong>
                    </a>
                  </div>
                </div>

                <div className="contact-item">
                  <img
                    src={locationIcon}
                    alt="Location"
                    width="20"
                    height="20"
                  />
                  <div>
                    <small>Location</small>
                    <strong>Bengaluru, Karnataka, India</strong>
                  </div>
                </div>
              </div>
            </Grid>

            <Grid
              size={{ xs: 12, lg: 7 }}
              component="section"
              aria-label="Send Us a Message"
            >
              <div className="form-card">
                <h2>Send Us a Message</h2>
                <form onSubmit={handleSubmit} noValidate>
                  {status.message && (
                    <div
                      className={`form-status form-status--${status.type}`}
                      role="status"
                      aria-live="polite"
                    >
                      {status.message}
                    </div>
                  )}

                  <div style={{ marginBottom: "0.75rem" }}>
                    <label className="field-label" htmlFor="contact-name">
                      Name
                    </label>
                    <TextField
                      fullWidth
                      id="contact-name"
                      name="name"
                      value={values.name}
                      onChange={handleChange}
                      placeholder="Your full name"
                      required
                      error={Boolean(errors.name)}
                      helperText={errors.name || " "}
                    />
                  </div>

                  <div style={{ marginBottom: "0.75rem" }}>
                    <label className="field-label" htmlFor="contact-email">
                      Email
                    </label>
                    <TextField
                      fullWidth
                      id="contact-email"
                      name="email"
                      type="email"
                      value={values.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      required
                      error={Boolean(errors.email)}
                      helperText={errors.email || " "}
                    />
                  </div>

                  <div style={{ marginBottom: "0.75rem" }}>
                    <label className="field-label" htmlFor="contact-phone">
                      Phone Number (Optional)
                    </label>
                    <TextField
                      fullWidth
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      value={values.phone}
                      onChange={handleChange}
                      placeholder="9876543210"
                      error={Boolean(errors.phone)}
                      helperText={errors.phone || " "}
                    />
                  </div>

                  <div style={{ marginBottom: "0.75rem" }}>
                    <label className="field-label" htmlFor="contact-message">
                      Message
                    </label>
                    <TextField
                      fullWidth
                      multiline
                      rows={5}
                      id="contact-message"
                      name="message"
                      value={values.message}
                      onChange={handleChange}
                      placeholder="Tell us about the classes or programs you are interested in..."
                      required
                      error={Boolean(errors.message)}
                      helperText={errors.message || " "}
                    />
                  </div>

                  <div className="btn-group-tandora">
                    <Button
                      type="submit"
                      variant="contained"
                      color="primary"
                      className="btn-shimmer"
                    >
                      Submit
                    </Button>
                  </div>
                </form>
              </div>
            </Grid>
          </Grid>
        </div>
      </section>
    </PageLoader>
  );
}

export default Contact;
