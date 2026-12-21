import React from "react";
import { Link } from "react-router-dom";
import PageLoader from "../components/PageLoader";
import "../Assets/Css/policies.css";

function Terms() {
  return (
    <PageLoader title="Tandora | Terms and Conditions">
      <section className="section">
        <div className="tandora-container prose-stack">
          <div className="section-header">
            <span className="eyebrow">Studio Agreement</span>
            <h1>Terms and Conditions</h1>
            <p>
              <strong>Effective &amp; Last Updated:</strong> January 1, 2026
            </p>
            <p className="lead">
              These Terms and Conditions govern your enrollment, studio
              attendance, class bookings, and participation in programs offered
              by <strong>Tandora Dance Studio</strong>.
            </p>
          </div>

          <section className="prose-card">
            <h2>1. Enrollment &amp; Eligibility</h2>
            <ul>
              <li>
                All students must complete registration prior to attending their
                first class or trial session.
              </li>
              <li>
                Students under 18 years of age require a parent or legal
                guardian's consent and emergency contact details.
              </li>
              <li>
                Any relevant medical conditions, allergies, or physical injuries
                must be disclosed before participation.
              </li>
              <li>
                Instructors may recommend class level adjustments to support
                safe technical progression.
              </li>
            </ul>
          </section>

          <section className="prose-card">
            <h2>2. Studio Etiquette &amp; Attendance</h2>
            <ul>
              <li>
                Please arrive 10 to 15 minutes before class starts to check in,
                change footwear, and warm up safely.
              </li>
              <li>
                Only clean studio-designated footwear or barefoot practice
                (depending on discipline) is permitted on sprung floors.
              </li>
              <li>
                Respectful conduct toward instructors, staff, and fellow dancers
                is required across all studio spaces.
              </li>
              <li>
                Missed group classes due to illness or emergency may be eligible
                for one make-up session within the same term, subject to
                availability.
              </li>
            </ul>
          </section>

          <section className="prose-card">
            <h2>3. Tuition, Payments &amp; Cancellations</h2>
            <ul>
              <li>
                Tuition fees are due prior to the start of each monthly billing
                cycle or term.
              </li>
              <li>
                Private appointments require at least 24 hours' notice for a
                complimentary reschedule or studio credit.
              </li>
              <li>
                Special workshops and seasonal camps require 7 days' notice for
                an 80% refund or 100% studio credit.
              </li>
              <li>
                If Tandora cancels a session, students receive a full refund or
                an automatic make-up class.
              </li>
            </ul>
          </section>

          <section className="prose-card">
            <h2>4. Health, Safety &amp; Personal Property</h2>
            <p>
              Dance is a physical discipline that carries an inherent risk of
              minor injury. While Tandora maintains professional sprung floors
              and qualified supervision, students participate at their own risk.
              Tandora is not responsible for lost, stolen, or unattended
              personal items left in lobbies or changing rooms.
            </p>
          </section>

          <section className="prose-card">
            <h2>5. Questions &amp; Privacy</h2>
            <p>
              For details on how we handle personal data, please review our{" "}
              <Link to="/policies#privacy">Privacy Policy</Link>. If you have
              questions about these Terms and Conditions, please{" "}
              <Link to="/contact">contact our studio team</Link>.
            </p>
          </section>
        </div>
      </section>
    </PageLoader>
  );
}

export default Terms;
