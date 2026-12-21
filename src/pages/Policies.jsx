import React from "react";
import { Link } from "react-router-dom";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";
import PageLoader from "../components/PageLoader";
import "../Assets/Css/policies.css";

const CANCELLATION_ROWS = [
  {
    service: "Monthly Group Membership",
    notice: "14 days before next billing date",
    policy: "No partial-month refunds; cancellation stops next cycle",
  },
  {
    service: "Private Lesson / Appointment",
    notice: "24 hours prior to session",
    policy:
      "Full studio credit or free reschedule; forfeited if under 24 hours",
  },
  {
    service: "Special Workshops & Camps",
    notice: "7 days prior to event",
    policy: "80% refund or 100% studio credit toward future classes",
  },
  {
    service: "Studio-Initiated Cancellation",
    notice: "Immediate notice",
    policy: "100% refund or automatic make-up session",
  },
];

function Policies() {
  const scrollToSection = (id) => (event) => {
    event.preventDefault();
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <PageLoader title="Tandora | Terms, Conditions & Privacy Policy">
      <section id="policies-intro" className="section">
        <div className="tandora-container page-intro-grid">
          <div>
            <span className="eyebrow">Studio Governance</span>
            <h1>Terms, Conditions &amp; Privacy Policy</h1>
            <p>
              <strong>Effective &amp; Last Updated:</strong> January 1, 2026
            </p>
            <p className="lead">
              Welcome to <strong>Tandora</strong>. Below you will find our
              enrollment terms, studio conduct, cancellation rules, and how we
              protect the personal information of our students and families.
            </p>
            <nav className="filter-bar" aria-label="Policy Sections">
              <a
                className="filter-btn"
                href="#terms"
                onClick={scrollToSection("terms")}
              >
                Terms &amp; Conditions
              </a>
              <a
                className="filter-btn"
                href="#cancellation"
                onClick={scrollToSection("cancellation")}
              >
                Cancellation &amp; Refunds
              </a>
              <a
                className="filter-btn"
                href="#privacy"
                onClick={scrollToSection("privacy")}
              >
                Privacy Policy
              </a>
            </nav>
          </div>
          <div className="page-intro-media">
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/5/5a/Dance_Studio_at_The_Grove.jpg"
              alt="Tandora dance studio rehearsal room"
              width="240"
              height="150"
            />
          </div>
        </div>
      </section>

      <section id="terms" className="section">
        <div className="tandora-container prose-stack">
          <div className="section-header">
            <span className="eyebrow">Part I</span>
            <h2>Terms &amp; Conditions</h2>
          </div>

          <section id="registration" className="prose-card">
            <h3>1. Student Registration</h3>
            <ul>
              <li>
                All students must complete an official registration form before
                attending their first studio class.
              </li>
              <li>
                Students under 18 years of age require a parent or legal
                guardian's signature and emergency contact details.
              </li>
              <li>
                Students must disclose any relevant medical conditions,
                allergies, or physical injuries prior to participation.
              </li>
              <li>
                Class placement is determined by age, prior experience, and
                instructor assessment to ensure safety and progression.
              </li>
            </ul>
          </section>

          <section id="attendance" className="prose-card">
            <h3>2. Attendance &amp; Studio Conduct</h3>
            <ul>
              <li>
                Students should arrive at least 10 to 15 minutes before class to
                warm up and change into appropriate attire.
              </li>
              <li>
                Consistent attendance is encouraged, especially for ensemble and
                recital preparation classes.
              </li>
              <li>
                If a student misses a class due to illness or emergency, one
                make-up class may be scheduled within the same term, subject to
                availability.
              </li>
              <li>
                Respectful behavior toward instructors, staff, and fellow
                dancers is mandatory at all times on Tandora premises.
              </li>
            </ul>
          </section>

          <section id="payments" className="prose-card">
            <h3>3. Payments &amp; Tuition Fees</h3>
            <ul>
              <li>
                Tuition fees are due prior to the start of each monthly billing
                cycle or term.
              </li>
              <li>
                Accepted payment methods include bank transfer, credit/debit
                card, and approved studio invoicing.
              </li>
              <li>
                Late payments beyond 7 calendar days may incur a standard
                administrative late fee.
              </li>
              <li>
                Costume fees, exam registrations, and special guest workshop
                passes are billed separately from regular tuition.
              </li>
            </ul>
          </section>

          <section id="cancellation">
            <h3>4. Cancellation &amp; Refund Policy</h3>
            <TableContainer>
              <div className="table-caption-bar">
                Tandora Cancellation and Rescheduling Summary
              </div>
              <Table
                aria-label="Tandora Cancellation and Rescheduling Summary"
                sx={{ minWidth: 560 }}
              >
                <TableHead>
                  <TableRow>
                    <TableCell scope="col">Service Type</TableCell>
                    <TableCell scope="col">Notice Required</TableCell>
                    <TableCell scope="col">Refund / Credit Policy</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {CANCELLATION_ROWS.map((row) => (
                    <TableRow key={row.service} hover>
                      <TableCell>{row.service}</TableCell>
                      <TableCell>{row.notice}</TableCell>
                      <TableCell>{row.policy}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </section>

          <section id="liability" className="prose-card">
            <h3>5. Safety &amp; Personal Property</h3>
            <p>
              Dance is a physical activity that carries inherent risk of minor
              injury. While Tandora maintains professional sprung floors and
              qualified supervision, students participate at their own risk.
              Tandora is not responsible for lost, damaged, or unattended
              personal belongings left in studio lobbies or changing rooms.
            </p>
          </section>
        </div>
      </section>

      <section id="privacy" className="section">
        <div className="tandora-container prose-stack">
          <div className="section-header">
            <span className="eyebrow">Part II</span>
            <h2>Privacy Policy</h2>
            <p>
              <strong>Tandora</strong> respects your privacy and is committed to
              protecting the personal information of our students, parents,
              guardians, and website visitors.
            </p>
          </div>

          <section id="information-collection" className="prose-card">
            <h3>1. Information We Collect</h3>
            <p>
              We collect personal information directly from you when you
              register, book an appointment, or contact us:
            </p>
            <ul>
              <li>
                <strong>Contact Details:</strong> Full name, email address,
                phone number, and residential address.
              </li>
              <li>
                <strong>Student Profile:</strong> Date of birth, emergency
                contact details, preferred dance styles, and skill level.
              </li>
              <li>
                <strong>Health &amp; Safety Notes:</strong> Voluntary medical or
                injury disclosures needed for safe instruction.
              </li>
              <li>
                <strong>Billing Records:</strong> Transaction history and
                tuition status (payment card details are processed securely and
                not stored in plain text).
              </li>
            </ul>
          </section>

          <section id="data-usage" className="prose-card">
            <h3>2. How We Use Your Information</h3>
            <p>
              Tandora uses the collected information strictly for educational
              and studio operational purposes:
            </p>
            <ol>
              <li>
                To process class registrations, trial appointments, and workshop
                bookings.
              </li>
              <li>
                To communicate schedule updates, recital announcements, and
                studio closures.
              </li>
              <li>
                To ensure student safety and contact guardians promptly in case
                of an emergency.
              </li>
              <li>
                To manage tuition billing, receipts, and attendance records.
              </li>
            </ol>
          </section>

          <section id="privacy-practices" className="prose-card">
            <h3>3. Data Protection &amp; Privacy Practices</h3>
            <ul>
              <li>
                <strong>No Sale of Data:</strong> Tandora never sells, rents, or
                trades student or family contact information to third-party
                marketers.
              </li>
              <li>
                <strong>Limited Access:</strong> Personal records are accessible
                only to authorized Tandora administrative staff and instructors
                on a need-to-know basis.
              </li>
              <li>
                <strong>Media &amp; Photography Consent:</strong> Photos or
                videos from performances and classes are published only with
                prior written consent from the student or parent/guardian.
              </li>
              <li>
                <strong>Data Retention:</strong> Student records are retained
                only as long as necessary for active enrollment and legal
                accounting obligations.
              </li>
            </ul>
          </section>

          <section id="your-rights" className="prose-card">
            <h3>4. Your Rights &amp; Privacy Inquiries</h3>
            <p>
              You may request to review, update, or delete your personal
              information held by Tandora at any time, or withdraw media consent
              for future publications.
            </p>
            <p>
              To submit a privacy request, please email us at{" "}
              <a href="mailto:privacy@tandoradance.com">
                privacy@tandoradance.com
              </a>{" "}
              or visit our <Link to="/contact">Contact page</Link>.
            </p>
          </section>
        </div>
      </section>
    </PageLoader>
  );
}

export default Policies;
