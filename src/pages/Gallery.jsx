import React from "react";
import { Grid, Card, CardContent } from "@mui/material";
import PageLoader from "../components/PageLoader";
import "../Assets/Css/gallery.css";

const GALLERY_SECTIONS = [
  {
    id: "performances",
    eyebrow: "On Stage",
    title: "Dance Performances",
    items: [
      {
        image:
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8b/Bend_and_Snap%2C_contemporary_dance_performance_at_Nazareth_College_Arts_Center%2C_Rochester%2C_New_York_-_20090925.jpg/1280px-Bend_and_Snap%2C_contemporary_dance_performance_at_Nazareth_College_Arts_Center%2C_Rochester%2C_New_York_-_20090925.jpg",
        alt: "Dancers performing in the Annual Winter Gala classical and contemporary stage showcase",
        caption: "Annual Winter Gala \u2014 Classical & Contemporary Showcase",
        description:
          "Over 80 Tandora students performed original choreography in Ballet, Contemporary, and Bharatanatyam at the Civic Arts Theater before a full-house audience of families and local arts patrons.",
      },
      {
        image:
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d2/Bharatanatyam_dance_performance_by_Guru_Saroja_Vaidyanathan%27_disciples_at_Youth_Festival_2012_IMG_3165_01.jpg/1280px-Bharatanatyam_dance_performance_by_Guru_Saroja_Vaidyanathan%27_disciples_at_Youth_Festival_2012_IMG_3165_01.jpg",
        alt: "Bharatanatyam ensemble performing classical Indian repertoire on stage",
        caption: "Rhythms of India \u2014 Bharatanatyam Ensemble",
        description:
          "Senior Bharatanatyam students presented a traditional Margam repertoire accompanied by live percussion and vocalists, celebrating classical storytelling and intricate footwork.",
      },
      {
        image:
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0e/Dance_hip_hop.jpg/1280px-Dance_hip_hop.jpg",
        alt: "Hip-hop and jazz performers on stage during Urban Pulse Night",
        caption: "Urban Pulse Night \u2014 Hip-Hop & Jazz Showcase",
        description:
          "Tandora's Youth Crew and Adult Jazz performers lit up the stage with synchronized formations, high-energy street grooves, and dynamic theatrical routines.",
      },
    ],
  },
  {
    id: "classes-gallery",
    eyebrow: "Daily Training",
    title: "Classes",
    items: [
      {
        image:
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4a/Barre_exercises_3.jpg/1280px-Barre_exercises_3.jpg",
        alt: "Ballet students practicing morning barre alignment exercises in the studio",
        caption: "Morning Ballet Barre & Alignment",
        description:
          "Students practicing classical port de bras, tendus, and balance combinations in Studio A under the guidance of Elena Rostova.",
      },
      {
        image:
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c0/Clase_de_salsa_en_Iberoconf_2023_11.jpg/1280px-Clase_de_salsa_en_Iberoconf_2023_11.jpg",
        alt: "Adult learners practicing Salsa partnerwork and turns during an evening session",
        caption: "Evening Salsa Partnerwork Session",
        description:
          "Adult learners mastering cross-body leads, turns, and musical timing during our Wednesday night social Salsa class.",
      },
      {
        image:
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f4/Kibbutz_Contemporary_Dance_Company.JPG/1280px-Kibbutz_Contemporary_Dance_Company.JPG",
        alt: "Contemporary dancers practicing fluid floor work and group movement",
        caption: "Contemporary Floor Work & Improvisation",
        description:
          "Dancers exploring fluid transitions, breath-driven movement, and creative partner lifts in a supportive small-group setting.",
      },
    ],
  },
  {
    id: "workshops",
    eyebrow: "Masterclasses",
    title: "Workshops",
    items: [
      {
        image:
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/74/Bboying_dance_movments.jpg/1280px-Bboying_dance_movments.jpg",
        alt: "Dancers practicing dynamic breakdancing and street moves during a Hip-Hop intensive",
        caption: "Guest Choreographer Hip-Hop Intensive",
        description:
          "A two-day weekend intensive focused on musicality, texture, and audition preparation for intermediate and advanced urban dancers.",
      },
      {
        image:
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3a/Bharatnatym_Mudra_%2831%29.jpg/1280px-Bharatnatym_Mudra_%2831%29.jpg",
        alt: "Close-up of classical Bharatanatyam hand mudras and expressive storytelling",
        caption: "Abhinaya & Expression Masterclass",
        description:
          "An interactive Bharatanatyam workshop exploring facial expression, eye movement, and narrative nuance in classical Indian dance.",
      },
      {
        image:
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cd/Barre_exercises_4.jpg/1280px-Barre_exercises_4.jpg",
        alt: "Dancers performing stretching and conditioning exercises at the studio barre",
        caption: "Flexibility, Conditioning & Injury Prevention",
        description:
          "A specialized seminar for dancers of all styles covering ankle stability, core engagement, and safe warm-up routines.",
      },
    ],
  },
  {
    id: "events",
    eyebrow: "Community",
    title: "Events",
    items: [
      {
        image:
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/86/Latin_Pulse_Dance_Academy_rehearsal_at_California_Dance_Festival_2025_01.jpg/1280px-Latin_Pulse_Dance_Academy_rehearsal_at_California_Dance_Festival_2025_01.jpg",
        alt: "Group of dancers rehearsing together during a studio open house event",
        caption: "Tandora Open House & Free Trial Day",
        description:
          "New students and families toured our studios, met instructors, and sampled 30-minute mini-classes across all six dance styles.",
      },
      {
        image:
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/92/New_Zealand_-_Dance_class_-_9533.jpg/1280px-New_Zealand_-_Dance_class_-_9533.jpg",
        alt: "Young dancers participating in a group dance camp finale activity",
        caption: "Summer Dance Camp Finale",
        description:
          "Young dancers aged 6 to 14 concluded a week-long creative camp with costume crafts, rhythm games, and an informal studio performance for parents.",
      },
      {
        image:
          "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c4/Salsa_band_and_salsa_dancing_-_Fatacil_Agriculture_and_Tourism_Fair_-_Lagoa_-_The_Algarve%2C_Portugal_%281469449571%29.jpg/1280px-Salsa_band_and_salsa_dancing_-_Fatacil_Agriculture_and_Tourism_Fair_-_Lagoa_-_The_Algarve%2C_Portugal_%281469449571%29.jpg",
        alt: "Dancers and live musicians performing together at a community heritage festival",
        caption: "Community Heritage Festival",
        description:
          "Tandora collaborated with local musicians and cultural organizations for an outdoor afternoon of Salsa socials, Bharatanatyam demonstrations, and family dance circles.",
      },
    ],
  },
];

function Gallery() {
  const scrollToSection = (id) => (event) => {
    event.preventDefault();
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <PageLoader title="Tandora | Gallery - Performances, Classes & Events">
      <section id="gallery-intro" className="section">
        <div className="tandora-container">
          <div className="section-header">
            <span className="eyebrow">Moments in Motion</span>
            <h1>Tandora Studio Gallery</h1>
            <p className="lead">
              Explore highlights from life at <strong>Tandora</strong> across
              our stage productions, daily studio training, guest workshops, and
              community celebrations.
            </p>
          </div>

          <nav className="filter-bar" aria-label="Gallery Categories">
            <a
              className="filter-btn"
              href="#performances"
              onClick={scrollToSection("performances")}
            >
              Dance Performances
            </a>
            <a
              className="filter-btn"
              href="#classes-gallery"
              onClick={scrollToSection("classes-gallery")}
            >
              Classes
            </a>
            <a
              className="filter-btn"
              href="#workshops"
              onClick={scrollToSection("workshops")}
            >
              Workshops
            </a>
            <a
              className="filter-btn"
              href="#events"
              onClick={scrollToSection("events")}
            >
              Events
            </a>
          </nav>
        </div>
      </section>

      {GALLERY_SECTIONS.map((sec, secIdx) => (
        <section
          key={sec.id}
          id={sec.id}
          className="section gallery-section"
        >
          <div className="tandora-container">
            <div className="section-header">
              <span className="eyebrow">{sec.eyebrow}</span>
              <h2>{sec.title}</h2>
            </div>
            <Grid container spacing={3}>
              {sec.items.map((item, idx) => (
                <Grid key={item.caption} size={{ xs: 12, md: 6, lg: 4 }}>
                  <Card
                    className="tandora-card gallery-item"
                    component="article"
                  >
                    <CardContent>
                      <figure>
                        <div className="card-media">
                          <img
                            src={item.image}
                            alt={item.alt}
                            width="320"
                            height="213"
                            loading={secIdx === 0 && idx === 0 ? "eager" : "lazy"}
                          />
                        </div>
                        <figcaption>{item.caption}</figcaption>
                        <p>{item.description}</p>
                      </figure>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </div>
        </section>
      ))}
    </PageLoader>
  );
}

export default Gallery;
