import React from "react";
import { Link } from "react-router-dom";
import {
  Grid,
  Card,
  CardContent,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";
import PageLoader from "../components/PageLoader";
import "../Assets/Css/home.css";

const FEATURED_CLASSES = [
  {
    title: "Classical Ballet",
    description:
      "Build poise, core strength, balance, and musicality through traditional barre and center work. Suitable for children, teens, and adults.",
    to: "/classes#ballet",
    cta: "Learn more about Ballet",
  },
  {
    title: "Hip-Hop",
    description:
      "High-energy urban choreography focusing on grooves, isolations, footwork, and freestyle confidence.",
    to: "/classes#hip-hop",
    cta: "Learn more about Hip-Hop",
  },
  {
    title: "Contemporary",
    description:
      "Fluid movement blending classical technique with floor work, breath control, and emotional storytelling.",
    to: "/classes#contemporary",
    cta: "Learn more about Contemporary",
  },
  {
    title: "Bharatanatyam",
    description:
      "Explore one of India's oldest classical dance traditions through rhythmic footwork, mudras, and expressive storytelling.",
    to: "/classes#bharatanatyam",
    cta: "Learn more about Bharatanatyam",
  },
];

const WEEKLY_HIGHLIGHTS = [
  {
    program: "Young Movers Foundation",
    ageGroup: "5 - 8 Years",
    level: "Beginner",
    length: "45 Minutes",
  },
  {
    program: "Youth & Teen Technique",
    ageGroup: "9 - 17 Years",
    level: "Beginner to Intermediate",
    length: "60 Minutes",
  },
  {
    program: "Adult Open Studio",
    ageGroup: "18+ Years",
    level: "All Levels",
    length: "60 Minutes",
  },
  {
    program: "Tandora Performance Ensemble",
    ageGroup: "14+ Years",
    level: "Advanced (By Audition)",
    length: "90 Minutes",
  },
];

function Home() {
  return (
    <PageLoader title="Tandora | Home - Dance School & Performing Arts Studio">
      <section id="welcome" className="hero-section">
        <div className="hero-decor" aria-hidden="true">
          <span className="hero-orb hero-orb-1" />
          <span className="hero-orb hero-orb-2" />
          <span className="hero-orb hero-orb-3" />
        </div>
        <div className="tandora-container">
          <Grid container spacing={{ xs: 4, lg: 5 }} alignItems="center">
            <Grid size={{ xs: 12, lg: 6 }} className="hero-content">
              <span className="eyebrow">Move &middot; Create &middot; Inspire</span>
              <h1>Where Passion Moves, Magic Happens.</h1>
              <p className="lead">
                Welcome to <strong>Tandora</strong>, a premier dance school
                dedicated to nurturing artistic expression, technical excellence,
                and a lifelong love of movement. Whether you are stepping onto
                the studio floor for the very first time or refining your stage
                presence for professional auditions, Tandora offers a supportive
                and inspiring environment for dancers of all ages and
                backgrounds.
              </p>
              <div className="btn-group-tandora">
                <Button
                  component={Link}
                  to="/classes"
                  variant="contained"
                  color="primary"
                  className="btn-shimmer"
                >
                  Explore All Classes
                </Button>
                <Button
                  component={Link}
                  to="/appointment"
                  variant="outlined"
                  color="secondary"
                >
                  Book a Trial Class
                </Button>
              </div>
            </Grid>
            <Grid size={{ xs: 12, lg: 6 }}>
              <div className="hero-media">
                <img
                  src="https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b5/783_3_%28%2B_3%29_dancers_performing_on_stage_V-P.jpg/1280px-783_3_%28%2B_3%29_dancers_performing_on_stage_V-P.jpg"
                  alt="Ensemble of dancers performing synchronized choreography together on stage at Tandora Dance Studio"
                  width="540"
                  height="360"
                />
              </div>
            </Grid>
          </Grid>
        </div>
      </section>

      <section id="introduction" className="section">
        <div className="tandora-container">
          <div className="feature-banner">
            <span className="eyebrow">Studio Craft</span>
            <h2>Introduction to Tandora</h2>
            <p>
              Founded on the belief that dance is a universal language, Tandora
              brings together classical discipline and contemporary energy
              under one roof. Our purpose-built studios feature sprung hardwood
              floors, full-length mirrors, and acoustic sound systems designed
              to support safe training and creative exploration.
            </p>
            <ul className="checklist">
              <li>
                Certified instructors with national and international stage
                experience
              </li>
              <li>
                Structured progression from beginner foundations to
                pre-professional ensembles
              </li>
              <li>
                Small class sizes ensuring personalized feedback and posture
                correction
              </li>
              <li>
                Annual recitals, seasonal workshops, and community cultural
                showcases
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section id="featured-classes" className="section">
        <div className="tandora-container">
          <div className="section-header">
            <span className="eyebrow">Curriculum</span>
            <h2>Featured Dance Classes</h2>
            <p>Discover our most popular styles taught weekly at Tandora:</p>
          </div>

          <Grid container spacing={3}>
            {FEATURED_CLASSES.map((item) => (
              <Grid key={item.title} size={{ xs: 12, md: 6, lg: 3 }}>
                <Card className="tandora-card" component="article">
                  <CardContent>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                    <div className="card-actions">
                      <Button
                        component={Link}
                        to={item.to}
                        variant="outlined"
                        color="secondary"
                        size="small"
                      >
                        {item.cta}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </div>
      </section>

      <section id="weekly-highlights" className="section">
        <div className="tandora-container">
          <div className="section-header">
            <span className="eyebrow">Programs</span>
            <h2>Studio Highlights &amp; Schedule Overview</h2>
          </div>

          <TableContainer>
            <div className="table-caption-bar">
              Tandora Weekly Studio Overview
            </div>
            <Table
              aria-label="Tandora Weekly Studio Overview"
              sx={{ minWidth: 560 }}
            >
              <TableHead>
                <TableRow>
                  <TableCell scope="col">Program</TableCell>
                  <TableCell scope="col">Age Group</TableCell>
                  <TableCell scope="col">Skill Level</TableCell>
                  <TableCell scope="col">Session Length</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {WEEKLY_HIGHLIGHTS.map((row) => (
                  <TableRow key={row.program} hover>
                    <TableCell>{row.program}</TableCell>
                    <TableCell>{row.ageGroup}</TableCell>
                    <TableCell>{row.level}</TableCell>
                    <TableCell>{row.length}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </div>
      </section>
    </PageLoader>
  );
}

export default Home;
