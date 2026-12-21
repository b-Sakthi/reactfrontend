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
import "../Assets/Css/classes.css";

const DANCE_CLASSES = [
  {
    id: "ballet",
    title: "1. Ballet",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/1/13/Ballet_dancer_performing_grand_jet%C3%A9_on_stage.jpg",
    alt: "Classical ballet dancer performing a grand jete leap on stage",
    description:
      "Our Classical Ballet curriculum develops posture, flexibility, turnout, and graceful coordination. Sessions begin at the barre for strength and alignment before progressing to center combinations and across-the-floor leaps.",
    levels: "Beginner, Intermediate, Pre-Pointe & Pointe",
    attire: "Fitted dancewear and soft ballet slippers",
    cta: "Book Ballet",
    styleParam: "ballet",
  },
  {
    id: "hip-hop",
    title: "2. Hip-Hop",
    image:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/38/Hip_hop_dance.jpg/1280px-Hip_hop_dance.jpg",
    alt: "Hip-hop dancers performing dynamic street choreography",
    description:
      "Rooted in street dance culture, Tandora's Hip-Hop classes cover foundational grooves, popping, locking, isolations, and sharp choreography set to upbeat contemporary tracks.",
    levels: "Youth Beginner, Teen Crew, Adult Open",
    attire: "Comfortable athletic wear and clean studio sneakers",
    cta: "Book Hip-Hop",
    styleParam: "hip-hop",
  },
  {
    id: "contemporary",
    title: "3. Contemporary",
    image:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/09/A_contemporary_dance_performance%2C_Rage_Box_Contemporary_Dance_Center.jpg/1280px-A_contemporary_dance_performance%2C_Rage_Box_Contemporary_Dance_Center.jpg",
    alt: "Contemporary dancers performing expressive movement and floor work on stage",
    description:
      "Contemporary dance at Tandora merges the precision of ballet with the grounded release of modern dance. Students explore momentum, floor work, improvisation, and expressive choreography.",
    levels: "Beginner, Intermediate, Advanced",
    attire: "Form-fitting movement attire; barefoot or dance socks",
    cta: "Book Contemporary",
    styleParam: "contemporary",
  },
  {
    id: "salsa",
    title: "4. Salsa",
    image:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/86/Clase_de_salsa_en_Iberoconf_2023.jpg/1280px-Clase_de_salsa_en_Iberoconf_2023.jpg",
    alt: "Salsa dancers practicing energetic partnerwork and turns in class",
    description:
      "Learn vibrant Latin rhythms, footwork shines, turns, and partner connection in a lively social atmosphere. No partner is required to enroll, as students rotate throughout class.",
    levels: "Absolute Beginner, Improver, Intermediate Partnerwork",
    attire: "Casual comfortable clothing and smooth-soled shoes",
    cta: "Book Salsa",
    styleParam: "salsa",
  },
  {
    id: "jazz",
    title: "5. Jazz",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/3/33/Inaside_Chicago_Dance.jpg",
    alt: "Jazz dance ensemble performing a theatrical, high-energy stage routine",
    description:
      "High-energy, theatrical, and rhythmic, Jazz classes focus on crisp isolations, turns, kicks, and dynamic performance quality inspired by classic stage and commercial styles.",
    levels: "Junior Jazz, Teen Performance, Adult Jazz",
    attire: "Fitted athletic wear and jazz shoes",
    cta: "Book Jazz",
    styleParam: "jazz",
  },
  {
    id: "bharatanatyam",
    title: "6. Bharatanatyam",
    image:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/35/Bharatanatyam_is_a_major_form_of_Indian_classical_dance_that_originated_in_the_state_of_Tamil_Nadu.jpg/1280px-Bharatanatyam_is_a_major_form_of_Indian_classical_dance_that_originated_in_the_state_of_Tamil_Nadu.jpg",
    alt: "Classical Bharatanatyam dancer demonstrating traditional posture, mudras, and attire",
    description:
      "Grounded in classical South Indian tradition, our Bharatanatyam program teaches adavus (rhythmic steps), hastamudras (hand gestures), abhinaya (facial expression), and traditional repertoire pieces.",
    levels: "Foundation, Intermediate, Arangetram Preparation",
    attire:
      "Traditional practice saree or salwar kameez; barefoot with salangai (ankle bells) for senior levels",
    cta: "Book Bharatanatyam",
    styleParam: "bharatanatyam",
  },
];

const TIMETABLE = [
  {
    style: "Ballet",
    days: "Monday, Wednesday, Saturday",
    time: "5:00 PM \u2013 6:00 PM",
    instructor: "Elena Rostova",
  },
  {
    style: "Hip-Hop",
    days: "Tuesday, Thursday, Saturday",
    time: "6:15 PM \u2013 7:15 PM",
    instructor: "Marcus Vance",
  },
  {
    style: "Contemporary",
    days: "Monday, Thursday",
    time: "6:30 PM \u2013 7:30 PM",
    instructor: "Ananya Deshmukh",
  },
  {
    style: "Salsa",
    days: "Wednesday, Friday",
    time: "7:30 PM \u2013 8:30 PM",
    instructor: "Mateo Morales",
  },
  {
    style: "Jazz",
    days: "Tuesday, Friday",
    time: "5:00 PM \u2013 6:00 PM",
    instructor: "Elena Rostova",
  },
  {
    style: "Bharatanatyam",
    days: "Wednesday, Sunday",
    time: "10:00 AM \u2013 11:30 AM",
    instructor: "Ananya Deshmukh",
  },
];

function Classes() {
  return (
    <PageLoader title="Tandora | Types of Classes - Dance Styles & Curriculum">
      <section id="classes-intro" className="section">
        <div className="tandora-container">
          <div className="section-header">
            <span className="eyebrow">Disciplines</span>
            <h1>Types of Classes at Tandora</h1>
            <p className="lead">
              Tandora offers six core dance disciplines structured by age and
              experience level. Each class focuses on sound technique,
              musicality, and joyful performance.
            </p>
          </div>

          <Grid container spacing={3}>
            {DANCE_CLASSES.map((item) => (
              <Grid key={item.id} size={{ xs: 12, md: 6, lg: 4 }}>
                <Card
                  id={item.id}
                  className="tandora-card class-card-target"
                  component="article"
                >
                  <CardContent>
                    <div className="card-media">
                      <img
                        src={item.image}
                        alt={item.alt}
                        width="360"
                        height="240"
                        loading={item.id === "ballet" ? "eager" : "lazy"}
                      />
                    </div>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                    <ul>
                      <li>
                        <strong>Levels:</strong> {item.levels}
                      </li>
                      <li>
                        <strong>Attire:</strong> {item.attire}
                      </li>
                    </ul>
                    <div className="card-actions">
                      <Button
                        component={Link}
                        to={`/appointment?style=${item.styleParam}`}
                        variant="outlined"
                        color="secondary"
                        size="small"
                        className="btn-shimmer"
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

      <section id="class-schedule" className="section">
        <div className="tandora-container">
          <div className="section-header">
            <span className="eyebrow">Timetable</span>
            <h2>Weekly Class Schedule Summary</h2>
          </div>
          <TableContainer>
            <div className="table-caption-bar">
              Tandora Weekly Class Timetable
            </div>
            <Table
              aria-label="Tandora Weekly Class Timetable"
              sx={{ minWidth: 560 }}
            >
              <TableHead>
                <TableRow>
                  <TableCell scope="col">Dance Style</TableCell>
                  <TableCell scope="col">Days</TableCell>
                  <TableCell scope="col">Time</TableCell>
                  <TableCell scope="col">Instructor</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {TIMETABLE.map((row) => (
                  <TableRow key={row.style} hover>
                    <TableCell>{row.style}</TableCell>
                    <TableCell>{row.days}</TableCell>
                    <TableCell>{row.time}</TableCell>
                    <TableCell>{row.instructor}</TableCell>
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

export default Classes;
