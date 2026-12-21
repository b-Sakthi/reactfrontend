import React, { useState, useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  Grid,
  TextField,
  MenuItem,
  Button,
  FormControl,
  FormHelperText,
  Select,
} from "@mui/material";
import PageLoader from "../components/PageLoader";
import "../Assets/Css/appointment.css";

const NAME_PATTERN = /^[A-Za-z\s]+$/;
const EMAIL_PATTERN = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
const PHONE_PATTERN = /^[6-9]\d{9}$/;

const DANCE_STYLES = [
  { value: "ballet", label: "Ballet" },
  { value: "hip-hop", label: "Hip-Hop" },
  { value: "contemporary", label: "Contemporary" },
  { value: "salsa", label: "Salsa" },
  { value: "jazz", label: "Jazz" },
  { value: "bharatanatyam", label: "Bharatanatyam" },
];

const INITIAL_VALUES = {
  student_name: "",
  student_email: "",
  student_phone: "",
  dance_style: "",
  preferred_date: "",
  preferred_time: "",
  experience_level: "beginner",
  notes: "",
};

function Appointment() {
  const [searchParams] = useSearchParams();
  const [values, setValues] = useState(INITIAL_VALUES);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: "", message: "" });

  useEffect(() => {
    const styleParam = searchParams.get("style");
    if (
      styleParam &&
      DANCE_STYLES.some((option) => option.value === styleParam)
    ) {
      setValues((prev) => ({ ...prev, dance_style: styleParam }));
    }
  }, [searchParams]);

  const validateField = (name, value) => {
    const trimmed = String(value || "").trim();

    if (name === "student_name") {
      if (!trimmed) return "Please enter your full name.";
      if (!NAME_PATTERN.test(trimmed))
        return "Name must contain letters and spaces only.";
      if (trimmed.length < 2) return "Name must be at least 2 characters.";
      return "";
    }

    if (name === "student_email") {
      if (!trimmed) return "Please enter your email address.";
      if (!EMAIL_PATTERN.test(trimmed))
        return "Please enter a valid email address.";
      return "";
    }

    if (name === "student_phone") {
      if (!trimmed) return "Please enter your 10-digit Indian mobile number.";
      if (!PHONE_PATTERN.test(trimmed))
        return "Please enter a valid 10-digit Indian mobile number (starting with 6-9).";
      return "";
    }

    if (name === "dance_style") {
      if (!trimmed) return "Please select an option.";
      return "";
    }

    if (name === "preferred_date") {
      if (!trimmed) return "Please choose a preferred date.";
      return "";
    }

    if (name === "preferred_time") {
      if (!trimmed) return "Please choose a preferred time.";
      return "";
    }

    return "";
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    const nextValues = { ...values, [name]: value };
    setValues(nextValues);
    setStatus({ type: "", message: "" });
    setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const requiredFields = [
      "student_name",
      "student_email",
      "student_phone",
      "dance_style",
      "preferred_date",
      "preferred_time",
    ];
    const nextErrors = {};
    let hasError = false;

    requiredFields.forEach((field) => {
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
  };

  const handleReset = () => {
    const styleParam = searchParams.get("style");
    const preselectedStyle =
      styleParam && DANCE_STYLES.some((o) => o.value === styleParam)
        ? styleParam
        : "";
    setValues({ ...INITIAL_VALUES, dance_style: preselectedStyle });
    setErrors({});
    setStatus({ type: "", message: "" });
  };

  return (
    <PageLoader title="Tandora | Book an Appointment - Trial & Class Registration">
      <section id="booking-intro" className="section">
        <div className="tandora-container">
          <div className="section-header">
            <span className="eyebrow">Reservations</span>
            <h1>Book a Class Appointment</h1>
            <p className="lead">
              Reserve your spot for a trial session, regular class enrollment,
              or private coaching at <strong>Tandora</strong>. Please complete
              the booking form below and our studio coordinator will confirm
              your slot via email or phone.
            </p>
          </div>

          <Grid container spacing={4} alignItems="flex-start">
            <Grid size={{ xs: 12, lg: 7 }} component="section" id="booking-form">
              <div className="form-card">
                <h2>Class Booking Form</h2>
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

                  <fieldset>
                    <legend>Student &amp; Session Details</legend>

                    <Grid container spacing={2.5}>
                      <Grid size={{ xs: 12, md: 6 }}>
                        <label className="field-label" htmlFor="student-name">
                          Student Name
                        </label>
                        <TextField
                          fullWidth
                          id="student-name"
                          name="student_name"
                          value={values.student_name}
                          onChange={handleChange}
                          placeholder="Enter full name"
                          required
                          error={Boolean(errors.student_name)}
                          helperText={errors.student_name || " "}
                        />
                      </Grid>

                      <Grid size={{ xs: 12, md: 6 }}>
                        <label className="field-label" htmlFor="student-email">
                          Email Address
                        </label>
                        <TextField
                          fullWidth
                          id="student-email"
                          name="student_email"
                          type="email"
                          value={values.student_email}
                          onChange={handleChange}
                          placeholder="student@example.com"
                          required
                          error={Boolean(errors.student_email)}
                          helperText={errors.student_email || " "}
                        />
                      </Grid>

                      <Grid size={{ xs: 12, md: 6 }}>
                        <label className="field-label" htmlFor="student-phone">
                          Phone Number
                        </label>
                        <TextField
                          fullWidth
                          id="student-phone"
                          name="student_phone"
                          type="tel"
                          value={values.student_phone}
                          onChange={handleChange}
                          placeholder="9876543210"
                          required
                          error={Boolean(errors.student_phone)}
                          helperText={errors.student_phone || " "}
                        />
                      </Grid>

                      <Grid size={{ xs: 12, md: 6 }}>
                        <label className="field-label" htmlFor="dance-style">
                          Dance Style
                        </label>
                        <FormControl
                          fullWidth
                          error={Boolean(errors.dance_style)}
                        >
                          <Select
                            id="dance-style"
                            name="dance_style"
                            value={values.dance_style}
                            onChange={handleChange}
                            displayEmpty
                            required
                          >
                            <MenuItem value="">
                              -- Select a Dance Style --
                            </MenuItem>
                            {DANCE_STYLES.map((style) => (
                              <MenuItem key={style.value} value={style.value}>
                                {style.label}
                              </MenuItem>
                            ))}
                          </Select>
                          <FormHelperText>
                            {errors.dance_style || " "}
                          </FormHelperText>
                        </FormControl>
                      </Grid>

                      <Grid size={{ xs: 12, md: 6 }}>
                        <label className="field-label" htmlFor="preferred-date">
                          Preferred Date
                        </label>
                        <TextField
                          fullWidth
                          id="preferred-date"
                          name="preferred_date"
                          type="date"
                          value={values.preferred_date}
                          onChange={handleChange}
                          required
                          error={Boolean(errors.preferred_date)}
                          helperText={errors.preferred_date || " "}
                        />
                      </Grid>

                      <Grid size={{ xs: 12, md: 6 }}>
                        <label className="field-label" htmlFor="preferred-time">
                          Preferred Time
                        </label>
                        <TextField
                          fullWidth
                          id="preferred-time"
                          name="preferred_time"
                          type="time"
                          value={values.preferred_time}
                          onChange={handleChange}
                          required
                          error={Boolean(errors.preferred_time)}
                          helperText={errors.preferred_time || " "}
                        />
                      </Grid>

                      <Grid size={{ xs: 12 }}>
                        <label
                          className="field-label"
                          htmlFor="experience-level"
                        >
                          Experience Level (Optional)
                        </label>
                        <FormControl fullWidth>
                          <Select
                            id="experience-level"
                            name="experience_level"
                            value={values.experience_level}
                            onChange={handleChange}
                          >
                            <MenuItem value="beginner">Beginner</MenuItem>
                            <MenuItem value="intermediate">
                              Intermediate
                            </MenuItem>
                            <MenuItem value="advanced">Advanced</MenuItem>
                          </Select>
                        </FormControl>
                      </Grid>

                      <Grid size={{ xs: 12 }}>
                        <label className="field-label" htmlFor="notes">
                          Additional Notes (Optional)
                        </label>
                        <TextField
                          fullWidth
                          multiline
                          rows={4}
                          id="notes"
                          name="notes"
                          value={values.notes}
                          onChange={handleChange}
                          placeholder="Any goals, age group, or questions for the instructor"
                        />
                      </Grid>
                    </Grid>

                    <div className="btn-group-tandora">
                      <Button
                        type="submit"
                        variant="contained"
                        color="primary"
                        className="btn-shimmer"
                      >
                        Request Appointment
                      </Button>
                      <Button
                        type="button"
                        variant="outlined"
                        color="secondary"
                        onClick={handleReset}
                      >
                        Clear Form
                      </Button>
                    </div>
                  </fieldset>
                </form>
              </div>
            </Grid>

            <Grid
              size={{ xs: 12, lg: 5 }}
              component="aside"
              id="booking-notes"
            >
              <div className="booking-notes-card">
                <span className="eyebrow">Studio Guide</span>
                <h2>Before You Arrive</h2>
                <ul>
                  <li>
                    Please arrive 15 minutes before your scheduled appointment
                    for studio check-in.
                  </li>
                  <li>
                    Wear comfortable movement attire and bring a reusable water
                    bottle.
                  </li>
                  <li>
                    Review our{" "}
                    <Link to="/policies#cancellation">
                      Terms &amp; Privacy
                    </Link>{" "}
                    for cancellation and rescheduling rules.
                  </li>
                </ul>
              </div>
            </Grid>
          </Grid>
        </div>
      </section>
    </PageLoader>
  );
}

export default Appointment;
