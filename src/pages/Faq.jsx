import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Button,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import PageLoader from "../components/PageLoader";
import "../Assets/Css/faq.css";

const FAQ_ITEMS = [
  {
    id: "faq-1",
    question: "Do I need prior dance experience to join a class?",
    answer: (
      <p style={{ margin: 0 }}>
        Not at all! All six disciplines at Tandora (Ballet, Hip-Hop,
        Contemporary, Salsa, Jazz, and Bharatanatyam) offer dedicated Beginner
        or Foundation sessions designed for first-time movers.
      </p>
    ),
  },
  {
    id: "faq-2",
    question: "How do I book a trial class or private appointment?",
    answer: (
      <p style={{ margin: 0 }}>
        Visit our <Link to="/appointment">Appointment page</Link>, select your
        preferred dance style, date, and time, and submit the form. Our studio
        coordinator will confirm your slot via email or phone.
      </p>
    ),
  },
  {
    id: "faq-3",
    question: "What should I wear to my first class?",
    answer: (
      <p style={{ margin: 0 }}>
        Wear comfortable, breathable movement attire and bring a reusable water
        bottle. Specific footwear recommendations (such as ballet slippers,
        clean studio sneakers, or barefoot practice) are listed for each style on
        the <Link to="/classes">Types of Classes</Link> page.
      </p>
    ),
  },
  {
    id: "faq-4",
    question: "Do I need a partner for Salsa classes?",
    answer: (
      <p style={{ margin: 0 }}>
        No partner is required. Students rotate partners throughout class so
        everyone builds strong lead-and-follow connection and musical timing in
        a welcoming social setting.
      </p>
    ),
  },
  {
    id: "faq-5",
    question: "What age groups do you teach?",
    answer: (
      <p style={{ margin: 0 }}>
        We welcome dancers starting from age 5 in our{" "}
        <em>Young Movers Foundation</em> program, through{" "}
        <em>Youth &amp; Teen Technique</em> (ages 9&ndash;17),{" "}
        <em>Adult Open Studio</em> (18+), and our audition-based{" "}
        <em>Tandora Performance Ensemble</em> (14+).
      </p>
    ),
  },
  {
    id: "faq-6",
    question: "What is your cancellation and make-up class policy?",
    answer: (
      <p style={{ margin: 0 }}>
        Private appointments require 24 hours' notice for a free reschedule or
        studio credit, and group memberships allow one make-up class within the
        same term for missed sessions. Full details are in our{" "}
        <Link to="/policies#cancellation">Terms &amp; Privacy</Link> page.
      </p>
    ),
  },
];

function Faq() {
  const [expanded, setExpanded] = useState("faq-1");

  const handleChange = (panelId) => (_event, isExpanded) => {
    setExpanded(isExpanded ? panelId : false);
  };

  return (
    <PageLoader title="Tandora | Frequently Asked Questions">
      <section className="section faq-section">
        <div className="tandora-container">
          <div className="section-header">
            <span className="eyebrow">Help &amp; Answers</span>
            <h1>Frequently Asked Questions</h1>
            <p className="lead">
              Everything you need to know about trial sessions, class levels,
              studio attire, and memberships at <strong>Tandora</strong>.
            </p>
          </div>

          <div className="faq-list">
            {FAQ_ITEMS.map((item) => {
              const isOpen = expanded === item.id;
              return (
                <Accordion
                  key={item.id}
                  expanded={isOpen}
                  onChange={handleChange(item.id)}
                >
                  <AccordionSummary
                    expandIcon={
                      isOpen ? (
                        <RemoveIcon sx={{ color: "#b18a43" }} />
                      ) : (
                        <AddIcon sx={{ color: "#b18a43" }} />
                      )
                    }
                    aria-controls={`${item.id}-content`}
                    id={`${item.id}-header`}
                  >
                    {item.question}
                  </AccordionSummary>
                  <AccordionDetails>{item.answer}</AccordionDetails>
                </Accordion>
              );
            })}
          </div>

          <div className="btn-group-tandora faq-actions">
            <Button
              component={Link}
              to="/appointment"
              variant="contained"
              color="primary"
              className="btn-shimmer"
            >
              Book a Trial Class
            </Button>
            <Button
              component={Link}
              to="/contact"
              variant="outlined"
              color="secondary"
            >
              Ask Another Question
            </Button>
          </div>
        </div>
      </section>
    </PageLoader>
  );
}

export default Faq;
